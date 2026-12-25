// The list of addresses: every page file of Client/src/pages in every locale of locale-list.js.
const fs = require("fs");
const path = require("path");

const client = path.resolve(__dirname, "../../../Client");
const { availableLocales, defaultLocale } = require(path.join(client, "src/locale-list.js"));
// The site address is in src/site-url.js; before the move to Next it was in gatsby-config.js
const siteUrlFile = path.join(client, "src/site-url.js");
const { siteUrl } = fs.existsSync(siteUrlFile) ? require(siteUrlFile) : require(path.join(client, "gatsby-config.js")).siteMetadata;

const allLocales = availableLocales.map(({ value }) => value);
// "downloads.aspx.js" -> "downloads", "index.js" -> "index", "404.js" -> "404"
const allPages = fs
  .readdirSync(path.join(client, "src/pages"))
  .filter(file => file.endsWith(".js"))
  .map(file => file.replace(/(\.aspx)?\.js$/, ""))
  .sort();

// An address nobody has: shows how the site answers a wrong link (the not-found page and its status)
const UNKNOWN = "unknown-address";

const addressOf = (page, locale) => {
  const prefix = locale === defaultLocale ? "/" : `/${locale}/`;
  if (page === "index") return prefix;
  // The not-found page has no .aspx address: the server answers with 404.html
  if (page === "404") return `${prefix}404.html`;
  return `${prefix}${page}.aspx`;
};

const pick = (wanted, all, what) => {
  if (!wanted || wanted === "all") return all;
  const names = wanted.split(",").map(name => name.trim().replace(/^\//, "").replace(/\.aspx(\.js)?$/, "")).filter(Boolean);
  const wrong = names.filter(name => !all.includes(name));
  if (wrong.length || !names.length) throw new Error(`no such ${what}: ${wrong.join(", ") || "(empty list)"}. Known: ${all.join(", ")}`);
  return all.filter(name => names.includes(name));
};

const buildAddresses = ({ pages, locales }) => {
  const list = [];
  if (pages === "none") return list;
  const chosenPages = pick(pages, allPages, "page");
  for (const page of chosenPages) {
    for (const locale of pick(locales, allLocales, "locale")) list.push({ page, locale, address: addressOf(page, locale) });
  }
  if (chosenPages.includes("404")) {
    list.push({ page: UNKNOWN, locale: defaultLocale, address: "/site-compare-no-such-page.aspx", expectMissing: true });
  }
  return list;
};

module.exports = { client, buildAddresses, siteUrl, allLocales, defaultLocale };
