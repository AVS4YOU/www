// Writes sitemap.xml, sitemap-pages.xml and robots.txt into out/ after the export. What is in them is
// decided in ../Client, for both builds: the sitemaps are written by onPostBuild of gatsby-node.js, which
// gets here the pages it would get from Gatsby, and robots.txt comes from robots-txt.config.js.
// sitemap-guides.xml is a file of Client/static and is in out/ already.
const fs = require("fs");
const path = require("path");

const client = path.resolve(__dirname, "../../Client");
const out = path.resolve(__dirname, "../out");
const work = path.resolve(__dirname, "../.cache/sitemaps");

// gatsby-node.js reads the texts from the current folder
process.chdir(client);
const { onPostBuild } = require(path.join(client, "gatsby-node.js"));
const { policy, sitemap, host } = require(path.join(client, "robots-txt.config.js"));

const pages = new Map(fs.readdirSync("src/pages").filter(name => /\.jsx?$/.test(name)).map(name => {
  const page = name.replace(/\.jsx?$/, "");
  const originalPath = page === "index" ? "/" : "/" + page;
  return [originalPath, { context: { originalPath } }];
}));

const robotsTxt = () => {
  const names = { userAgent: "User-agent", allow: "Allow", disallow: "Disallow", crawlDelay: "Crawl-delay" };
  const lines = policy.flatMap(rules => Object.entries(rules).flatMap(([rule, values]) => {
    if (!names[rule]) throw new Error(`robots.txt: unknown rule "${rule}" in robots-txt.config.js`);
    return [].concat(values).map(value => `${names[rule]}: ${value}`);
  }));
  return [...lines, ...[].concat(sitemap).map(address => `Sitemap: ${address}`), `Host: ${host}`, ""].join("\n");
};

(async () => {
  // onPostBuild writes into the folder "public" of the project
  fs.mkdirSync(path.join(work, "public"), { recursive: true });
  await onPostBuild({
    store: { getState: () => ({ pages, program: { directory: work } }) },
    reporter: { info: text => console.log("sitemaps:", text) },
  });
  fs.readdirSync(path.join(work, "public")).forEach(name => fs.renameSync(path.join(work, "public", name), path.join(out, name)));
  fs.writeFileSync(path.join(out, "robots.txt"), robotsTxt());
  ["sitemap.xml", "sitemap-pages.xml", "sitemap-guides.xml", "robots.txt"].forEach(name => {
    if (!fs.existsSync(path.join(out, name))) throw new Error(`${name} was not written`);
  });
})().catch(error => {
  console.error(error);
  process.exit(1);
});
