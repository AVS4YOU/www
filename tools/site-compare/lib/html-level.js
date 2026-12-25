// Level 1: the HTML of an address on both copies, without a browser.
const { getPage, pool, request } = require("./http");
const { extract, cssUrls } = require("./extract");
const { diffLists } = require("./diff");
const { INLINE, stripHash, safeDecode } = require("./normalize");

const sameFile = (a, b) => a === b || a === INLINE || b === INLINE;

const comparePages = (item, a, b, options) => {
  const findings = [];
  const add = (kind, pairA, pairB) => findings.push({ kind, a: pairA, b: pairB });
  if (a.statusText !== b.statusText) { add("status", a.statusText, b.statusText); return { findings }; }
  // The same bad answer twice is no agreement: nothing was compared
  if (a.status !== 200 && !(item.expectMissing && a.status > 0)) { add("not-opened", a.statusText, b.statusText); return { findings }; }

  const from = (side, base) => extract(side.html, { base, siteUrl: options.siteUrl, withAssets: options.assets });
  const left = from(a, options.a), right = from(b, options.b);
  for (const kind of Object.keys(left.page)) {
    diffLists(left.page[kind], right.page[kind], kind === "image-file" ? sameFile : undefined).forEach(pair => add(kind, pair.a, pair.b));
  }
  return { findings, assetsA: left.assets, assetsB: right.assets };
};

const compareHtml = async (items, options, onProgress) => {
  let done = 0;
  return pool(items, options.concurrency, async item => {
    const [a, b] = await Promise.all([getPage(options.a + item.address), getPage(options.b + item.address)]);
    const { findings, assetsA = [], assetsB = [] } = comparePages(item, a, b, options);
    onProgress(++done, items.length);
    const size = ({ status, bytes, gzip }) => ({ status, bytes, gzip });
    return { ...item, a: size(a), b: size(b), findings, assetsA, assetsB };
  });
};

const isCssFile = file => /\.css($|\?)/.test(file);

// Every local file the pages refer to must answer 200 and have no capital letter in its path: the
// site's CloudFront lowercases the path of a request, so such a file answers 403 there.
// "wanted" limits the check to files with these names (style sheets are always read: they name files).
const checkSideAssets = async (base, results, key, concurrency, wanted) => {
  const uses = new Map(); // address of a file -> addresses of the pages that need it
  const collect = (reference, from, pages) => {
    let url;
    try { url = new URL(reference, from); } catch (error) { return; }
    if (url.origin !== new URL(base).origin) return;
    const file = url.pathname + url.search;
    if (!uses.has(file)) uses.set(file, new Set());
    pages.forEach(page => uses.get(file).add(page));
  };
  results.forEach(result => result[key].forEach(reference => collect(reference, base + result.address, [result.address])));

  const problems = [];
  const checked = new Set();
  let requests = 0;
  // A style sheet can name more files: they are checked in the next round
  for (let files = [...uses.keys()]; files.length; files = [...uses.keys()].filter(file => !checked.has(file))) {
    files.forEach(file => checked.add(file));
    const chosen = files.filter(file => !wanted || isCssFile(file) || wanted.has(stripHash(file)));
    requests += chosen.length;
    await pool(chosen, concurrency, async file => {
      const isCss = isCssFile(file);
      const answer = await request(base + file, { method: isCss ? "GET" : "HEAD", read: isCss });
      const pages = [...uses.get(file)];
      const name = stripHash(file);
      if (answer.status !== 200) problems.push({ file, name, problem: answer.status ? `answers ${answer.status}` : `no answer (${answer.error})`, pages });
      if (/\p{Lu}/u.test(safeDecode(file.split("?")[0]))) problems.push({ file, name, problem: "capital letter in the path", pages });
      if (isCss && answer.body) cssUrls(answer.body.toString("utf8")).filter(ref => !/^(data:|#)/.test(ref)).forEach(ref => collect(ref, base + file, pages));
    });
  }
  return { checked: requests, problems };
};

const compareAssets = async (results, options) => {
  const b = await checkSideAssets(options.b, results, "assetsB", options.concurrency);
  // In the reference only the files that are broken in the candidate matter: was it broken before?
  const a = b.problems.length
    ? await checkSideAssets(options.a, results, "assetsA", options.concurrency, new Set(b.problems.map(({ name }) => name)))
    : { checked: 0, problems: [] };
  const key = problem => `${problem.name}|${problem.problem}`;
  const known = new Set(a.problems.map(key));
  const byAddress = new Map(results.map(result => [result.address, result]));
  // Only what is broken in the candidate and not in the reference is a difference
  b.problems.filter(problem => !known.has(key(problem))).forEach(({ file, problem, pages }) =>
    pages.forEach(page => byAddress.get(page).findings.push({ kind: "file", a: null, b: `${file}: ${problem}` })));
  return { a, b };
};

module.exports = { compareHtml, compareAssets };
