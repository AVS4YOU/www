// Address of a page in a locale: used by the canonical and hreflang links of page-head and by the
// sitemap (scripts/build-sitemaps.js), so that all of them agree.
// originalPath is the path of the page file ("/downloads.aspx", "/" for the home page); English
// is at the root, every other locale under "/<locale>/".
const getPageUrl = (siteUrl, locale, originalPath) =>
  siteUrl + "/" + (locale === "en" ? "" : locale + "/") + (originalPath || "").replace(/\//g, "");

module.exports = { getPageUrl };
