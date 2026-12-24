const fs = require("fs");
const path = require("path");
// The site address comes from siteMetadata.siteUrl of gatsby-config.js only
const { siteUrl } = require("./gatsby-config").siteMetadata;
const { availableLocales, defaultLocale } = require("./src/locale-list");

// The texts of every locale, as the page context carries them (the i18next namespace is "common")
const localesNSContent = {};
availableLocales.forEach(({ value }) => {
  localesNSContent[value] = [
    {
      content: fs.readFileSync(`src/locales/${value}/common.json`, "utf8"),
      ns: "common"
    }
  ];
});

exports.onCreatePage = async props => {

  const { page, actions: { createPage, deletePage } } = props;

  deletePage(page);

  if (page.path === '/') { 
    
    availableLocales.map(({ value }) => {
      const newPath = defaultLocale === value ? page.path : `${value}`
      createPage({
        ...page,
        path: newPath,
        context: {
          availableLocales,
          siteUrl,
          locale: value,
          routed: true,
          data: localesNSContent[value],
          originalPath: page.path,
          page: page
        }
      });
    })
    
  } else {
    availableLocales.map(({ value }) => {
      const newPath = defaultLocale === value ? page.path : `/${value}${page.path}`

      const localePage = {
        ...page,
        originalPath: page.path,
        path: newPath,
        context: {
          availableLocales,
          siteUrl,
          locale: value,
          routed: true,
          data: localesNSContent[value],
          originalPath: page.path,
          page: page
        },
      }
      createPage(localePage)
    });
  }
};

// Pictures, fonts and media files are always written as files of their own. Gatsby's default puts
// every file under 10,000 bytes into the code as base64, and the whole CSS of the site is inlined into
// every page, so each small background picture was repeated in the HTML of all pages: about 750 KB of
// a 1 MB page. Gatsby 2 uses url-loader 1.1.2, where a limit of 0 means "inline everything", so the
// limit is one byte.
const INLINE_LIMIT_BYTES = 1;

// The site lowercases the path of a request before it looks the file up in S3, where names are
// case-sensitive, so a file with a capital letter in its name is never served. Every file that webpack
// writes into public/static/ therefore gets a lower-case name, whatever the source file is called.
const GATSBY_FILE_NAME = "static/[name]-[hash].[ext]";
const lowerCaseFileName = resourcePath => {
  const { name, ext } = path.parse(resourcePath);
  return `static/${name.toLowerCase()}-[hash]${ext.toLowerCase()}`;
};

exports.onCreateWebpackConfig = ({ getConfig, actions, reporter }) => {
  const config = getConfig();
  let limited = 0;
  let renamed = 0;
  const adjust = use => {
    if (!use || typeof use !== "object" || !use.options) return;
    const loader = use.loader || "";
    if (/url-loader/.test(loader)) {
      use.options.limit = INLINE_LIMIT_BYTES;
      limited++;
    }
    if (/(url|file)-loader/.test(loader) && use.options.name === GATSBY_FILE_NAME) {
      use.options.name = lowerCaseFileName;
      renamed++;
    }
  };
  const visit = rule => {
    if (!rule) return;
    [].concat(rule.oneOf || [], rule.rules || []).forEach(visit);
    [].concat(rule.use || []).forEach(adjust);
    adjust(rule);
  };
  config.module.rules.forEach(visit);
  if (!limited) reporter.warn("gatsby-node.js: no url-loader rule found, small files are inlined again");
  if (!renamed) reporter.warn("gatsby-node.js: no file name rule found, names with capital letters do not open on the site");
  actions.replaceWebpackConfig(config);
};

// The sitemap is an index (sitemap.xml) of two files in the site root:
//  - sitemap-pages.xml, written here from the pages that were built: every locale of every page, each
//    with its hreflang alternates (the same ones layout.js writes into the page head). Left out: the
//    404 pages and the paths that robots.txt disallows (robots-txt.config.js).
//  - sitemap-guides.xml, the addresses of /guides/, which this site does not build: a list kept by hand
//    in static/sitemap-guides.xml. Change GUIDES_SITEMAP_LASTMOD when that list changes.
// The blog (/blog/) is WordPress and has its own sitemap, which robots.txt names.
const GUIDES_SITEMAP_LASTMOD = "2026-12-22";
const { getPageUrl } = require("./src/page-url");
const { policy } = require("./robots-txt.config");

const escapeXml = text => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

exports.onPostBuild = async ({ store, reporter }) => {
  const { pages, program } = store.getState();
  const disallowed = policy[0].disallow.filter(rule => !rule.includes("*"));
  const originalPaths = new Set();
  pages.forEach(({ context }) => {
    if (context && context.originalPath && !/^\/404(\.html)?\/?$/.test(context.originalPath)) {
      originalPaths.add(context.originalPath);
    }
  });

  const urls = [];
  [...originalPaths].sort().forEach(originalPath => {
    const alternates = availableLocales.map(({ value, hreflang }) => ({ hreflang, href: getPageUrl(siteUrl, value, originalPath) }));
    alternates.push({ hreflang: "x-default", href: getPageUrl(siteUrl, defaultLocale, originalPath) });
    availableLocales.forEach(({ value }) => {
      const loc = getPageUrl(siteUrl, value, originalPath);
      if (disallowed.some(rule => loc.slice(siteUrl.length).startsWith(rule))) return;
      urls.push(
        `  <url>\n    <loc>${escapeXml(loc)}</loc>\n` +
        alternates.map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${escapeXml(href)}"/>\n`).join("") +
        `  </url>\n`
      );
    });
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
    urls.join("") + `</urlset>\n`;
  const publicDir = path.join(program.directory, "public");
  fs.writeFileSync(path.join(publicDir, "sitemap-pages.xml"), xml);

  const sitemapEntry = (file, lastmod) => `  <sitemap>\n    <loc>${escapeXml(siteUrl + "/" + file)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>\n`;
  const index = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    sitemapEntry("sitemap-pages.xml", new Date().toISOString().slice(0, 10)) +
    sitemapEntry("sitemap-guides.xml", GUIDES_SITEMAP_LASTMOD) +
    `</sitemapindex>\n`;
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), index);
  reporter.info(`sitemap-pages.xml: ${urls.length} URLs; sitemap.xml: index of 2 files`);
};
