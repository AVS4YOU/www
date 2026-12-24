// --files: what a copy serves besides pages: robots.txt, the sitemaps and every file of Client/static,
// which a build copies to the site root.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { parseDocument } = require("htmlparser2");
const { request, pool } = require("./http");
const { diffLists } = require("./diff");
const { client } = require("./addresses");

const ROBOTS = "robots.txt";
const SITEMAPS = ["sitemap.xml", "sitemap-pages.xml", "sitemap-guides.xml"];
// Files up to this size are downloaded when the server gives no checksum; bigger ones are compared by size
const HASH_LIMIT_BYTES = 1024 * 1024;

const md5 = body => crypto.createHash("md5").update(body).digest("hex");
const statusOf = ({ status, error }) => (status ? String(status) : `no answer (${error})`);
const toUrl = file => "/" + file.split("/").map(encodeURIComponent).join("/");

const staticFiles = () => {
  const root = path.join(client, "static");
  return fs.readdirSync(root, { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
    .sort();
};

// ---- robots.txt and the sitemaps: their content

const siteText = (text, base, siteUrl) => (base === siteUrl ? text : text.replaceAll(base, siteUrl));

const compareRobots = (a, b) => {
  const lines = text => text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const pairs = diffLists(lines(a), lines(b));
  const groups = [
    ["lines changed", pairs.filter(pair => pair.a !== null && pair.b !== null)],
    ["lines only in A", pairs.filter(pair => pair.b === null)],
    ["lines only in B", pairs.filter(pair => pair.a === null)],
  ];
  return groups.filter(([, items]) => items.length).map(([problem, items]) => ({ problem, items }));
};

// The entries of a sitemap: address -> everything said about it except the date
const readSitemap = xml => {
  const root = parseDocument(xml, { xmlMode: true, decodeEntities: true }).children.find(node => node.type === "tag");
  const entries = new Map();
  let repeated = 0;
  const textOf = node => (node.children || []).map(child => child.data || "").join("").trim();
  (root ? root.children : []).filter(node => node.type === "tag").forEach(entry => {
    const fields = entry.children.filter(node => node.type === "tag");
    const loc = fields.find(node => node.name === "loc");
    const data = fields.filter(node => node !== loc && node.name !== "lastmod")
      .map(node => (node.name === "xhtml:link" ? `${node.attribs.hreflang} ${node.attribs.href}` : `${node.name} ${textOf(node)}`)).sort();
    const address = loc ? textOf(loc) : "(no loc)";
    if (entries.has(address)) repeated++;
    entries.set(address, data);
  });
  return { type: root ? root.name : "(not XML)", entries, repeated };
};

const compareSitemaps = (a, b) => {
  const left = readSitemap(a), right = readSitemap(b);
  const found = [];
  const add = (problem, items) => items.length && found.push({ problem, items });
  // A list of pages against a list of sitemaps: their addresses have nothing in common to compare
  if (left.type !== right.type) {
    add("another kind of sitemap", [{ a: `${left.type}, ${left.entries.size} addresses`, b: `${right.type}, ${right.entries.size} addresses` }]);
    return found;
  }
  if (left.repeated !== right.repeated) add("repeated addresses", [{ a: String(left.repeated), b: String(right.repeated) }]);
  add("addresses only in A", [...left.entries.keys()].filter(key => !right.entries.has(key)).map(key => ({ a: key, b: null })));
  add("addresses only in B", [...right.entries.keys()].filter(key => !left.entries.has(key)).map(key => ({ a: null, b: key })));
  add("same address, other hreflang links or data", [...left.entries].filter(([key]) => right.entries.has(key)).flatMap(([key, data]) => {
    const changes = diffLists(data, right.entries.get(key));
    const side = name => changes.map(change => change[name]).filter(text => text !== null).join(", ") || null;
    return changes.length ? [{ address: key, a: side("a"), b: side("b") }] : [];
  }));
  return found;
};

const compareContent = async (file, options) => {
  const [a, b] = await Promise.all([options.a, options.b].map(base => request(`${base}/${file}`, { read: true })));
  if (a.status !== 200 || b.status !== 200) return [{ problem: a.status === b.status ? "does not open on either side" : "another HTTP status", items: [{ a: statusOf(a), b: statusOf(b) }] }];
  const texts = [siteText(a.body.toString("utf8"), options.a, options.siteUrl), siteText(b.body.toString("utf8"), options.b, options.siteUrl)];
  return file === ROBOTS ? compareRobots(...texts) : compareSitemaps(...texts);
};

// ---- the files of Client/static: status, size, checksum

const describeFile = async (url, download) => {
  const answer = await request(url, { method: download ? "GET" : "HEAD", read: download });
  if (answer.status !== 200) return answer;
  if (download) return { status: 200, size: answer.body.length, md5: md5(answer.body) };
  // S3 gives the MD5 of a file as its ETag, except for files uploaded in parts
  const etag = /^"([0-9a-f]{32})"$/.exec(answer.headers.get("etag") || "");
  const length = answer.headers.get("content-encoding") ? null : answer.headers.get("content-length");
  // A server that does not tell the size (a local one, as a rule) has to send the file
  return length === null ? describeFile(url, true) : { status: 200, size: Number(length), md5: etag && etag[1] };
};

const compareFile = async (file, options) => {
  const urls = [options.a, options.b].map(base => base + toUrl(file));
  let [a, b] = await Promise.all(urls.map(url => describeFile(url)));
  if (a.status !== 200 || b.status !== 200) return { file, problem: a.status === b.status ? "does not open on either side" : "another HTTP status", a: statusOf(a), b: statusOf(b) };
  if (a.size !== b.size) return { file, problem: "another size", a: `${a.size} bytes`, b: `${b.size} bytes` };
  if (a.md5 && a.md5 === b.md5) return { file, by: "checksum" };
  if (a.size <= HASH_LIMIT_BYTES) {
    [a, b] = await Promise.all(urls.map(url => describeFile(url, true)));
    if (a.status !== 200 || b.status !== 200) return { file, problem: "another HTTP status", a: statusOf(a), b: statusOf(b) };
  }
  if (!a.md5 || !b.md5) return { file, by: "size" };
  return a.md5 === b.md5 ? { file, by: "checksum" } : { file, problem: "same size, other content", a: `md5 ${a.md5}`, b: `md5 ${b.md5}` };
};

const compareFiles = async (options, onProgress) => {
  const all = staticFiles();
  // The site lowercases the path of a request, so it cannot serve these whatever the build does
  const capitals = all.filter(file => /\p{Lu}/u.test(file));
  const files = all.filter(file => !capitals.includes(file) && file !== ROBOTS && !SITEMAPS.includes(file));
  const content = [ROBOTS, ...SITEMAPS];
  const findings = [];
  let done = 0;
  const step = result => { onProgress(++done, content.length + files.length); return result; };

  const contentFindings = await pool(content, options.concurrency, async file => step(await compareContent(file, options)));
  contentFindings.forEach((found, i) => found.forEach(({ problem, items }) => findings.push({ kind: content[i] === ROBOTS ? "robots" : "sitemap", subject: content[i], problem, items })));

  const results = await pool(files, options.concurrency, async file => step(await compareFile(file, options)));
  const byProblem = Map.groupBy(results.filter(({ problem }) => problem), ({ problem }) => problem);
  byProblem.forEach((items, problem) => findings.push({ kind: "static", subject: "Client/static", problem, items: items.map(({ file, a, b }) => ({ address: "/" + file, a, b })) }));

  const count = by => results.filter(result => result.by === by).length;
  return {
    static: { total: all.length, compared: files.length, sameByChecksum: count("checksum"), sameBySize: count("size"), different: results.filter(({ problem }) => problem).length },
    sizeOnly: results.filter(({ by }) => by === "size").map(({ file }) => file),
    capitals,
    findings: findings.filter(({ kind }) => !options.ignore.includes(kind)),
  };
};

module.exports = { compareFiles };
