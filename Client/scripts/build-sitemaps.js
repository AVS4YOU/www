// Writes the sitemap and robots.txt into out/ after the export. The sitemap is an index (sitemap.xml) of
// two files in the site root:
//  - sitemap-pages.xml, written here from the files of src/pages: every locale of every page, each with its
//    hreflang alternates (the same ones page-head writes into the page). Left out: the 404 pages and the
//    paths that robots.txt disallows (robots-txt.config.js).
//  - sitemap-guides.xml, the addresses of /guides/, which this site does not build: a list kept by hand
//    in static/sitemap-guides.xml. Change GUIDES_SITEMAP_LASTMOD when that list changes.
// The blog (/blog/) is WordPress and has its own sitemap, which robots.txt names.
const GUIDES_SITEMAP_LASTMOD = "2026-12-22";
const fs = require("fs");
const path = require("path");
const { siteUrl } = require("../src/site-url");
const { availableLocales, defaultLocale } = require("../src/locale-list");
const { getPageUrl } = require("../src/page-url");
const { policy, sitemap, host } = require("../robots-txt.config");

const out = path.resolve(__dirname, "../out");
const XML = `<?xml version="1.0" encoding="UTF-8"?>\n`;

const escapeXml = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const originalPaths = fs.readdirSync(path.resolve(__dirname, "../src/pages"))
  .filter(name => /\.jsx?$/.test(name))
  .map(name => name.replace(/\.jsx?$/, ""))
  .filter(page => page !== "404")
  .map(page => (page === "index" ? "/" : "/" + page))
  .sort();

// A rule with "*" is about the end of an address ("/*?"), not about a page
const disallowed = policy[0].disallow.filter(rule => !rule.includes("*"));

const urls = originalPaths.flatMap(originalPath => {
  const alternates = availableLocales.map(({ value, hreflang }) => ({ hreflang, href: getPageUrl(siteUrl, value, originalPath) }));
  alternates.push({ hreflang: "x-default", href: getPageUrl(siteUrl, defaultLocale, originalPath) });
  return availableLocales
    .map(({ value }) => getPageUrl(siteUrl, value, originalPath))
    .filter(loc => !disallowed.some(rule => loc.slice(siteUrl.length).startsWith(rule)))
    .map(loc =>
      `  <url>\n    <loc>${escapeXml(loc)}</loc>\n` +
      alternates.map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}"/>\n`).join("") +
      `  </url>\n`);
});

const sitemapEntry = (file, lastmod) => `  <sitemap>\n    <loc>${escapeXml(siteUrl + "/" + file)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>\n`;

const robotsTxt = () => {
  const names = { userAgent: "User-agent", allow: "Allow", disallow: "Disallow", crawlDelay: "Crawl-delay" };
  const lines = policy.flatMap(rules => Object.entries(rules).flatMap(([rule, values]) => {
    if (!names[rule]) throw new Error(`robots.txt: unknown rule "${rule}" in robots-txt.config.js`);
    return [].concat(values).map(value => `${names[rule]}: ${value}`);
  }));
  return [...lines, ...[].concat(sitemap).map(address => `Sitemap: ${address}`), `Host: ${host}`, ""].join("\n");
};

if (!fs.existsSync(path.join(out, "sitemap-guides.xml"))) throw new Error("static/sitemap-guides.xml is not in out/");

fs.writeFileSync(path.join(out, "sitemap-pages.xml"), XML +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  urls.join("") + `</urlset>\n`);
fs.writeFileSync(path.join(out, "sitemap.xml"), XML +
  `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  sitemapEntry("sitemap-pages.xml", new Date().toISOString().slice(0, 10)) +
  sitemapEntry("sitemap-guides.xml", GUIDES_SITEMAP_LASTMOD) +
  `</sitemapindex>\n`);
fs.writeFileSync(path.join(out, "robots.txt"), robotsTxt());
console.log(`sitemaps: sitemap-pages.xml: ${urls.length} URLs; sitemap.xml: index of 2 files`);
