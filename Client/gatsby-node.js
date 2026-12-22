const fs = require("fs");
// The site address comes from siteMetadata.siteUrl of gatsby-config.js only
const { siteUrl } = require("./gatsby-config").siteMetadata;
const localesNSContent = {
  en: [
    {
      content: fs.readFileSync(`src/locales/en/common.json`, "utf8"),
      ns: "common"
    }
  ],
  de: [
    {
      content: fs.readFileSync(`src/locales/de/common.json`, "utf8"),
      ns: "common"
    }
  ],
  it: [
    {
      content: fs.readFileSync(`src/locales/it/common.json`, "utf8"),
      ns: "common"
    }
  ],
  es: [
    {
      content: fs.readFileSync(`src/locales/es/common.json`, "utf8"),
      ns: "common"
    }
  ],
  fr: [
    {
      content: fs.readFileSync(`src/locales/fr/common.json`, "utf8"),
      ns: "common"
    }
  ],
  jp: [
    {
      content: fs.readFileSync(`src/locales/jp/common.json`, "utf8"),
      ns: "common"
    }
  ],
  pl: [
    {
      content: fs.readFileSync(`src/locales/pl/common.json`, "utf8"),
      ns: "common"
    }
  ],
ko: [
    {
      content: fs.readFileSync(`src/locales/ko/common.json`, "utf8"),
      ns: "common"
    }
  ],
da: [
    {
      content: fs.readFileSync(`src/locales/da/common.json`, "utf8"),
      ns: "common"
    }
  ],
nl: [
    {
      content: fs.readFileSync(`src/locales/nl/common.json`, "utf8"),
      ns: "common"
    }
  ],
  pt: [
    {
      content: fs.readFileSync(`src/locales/pt/common.json`, "utf8"),
      ns: "common"
    }
  ],
  zh: [
    {
      content: fs.readFileSync(`src/locales/zh/common.json`, "utf8"),
      ns: "common"
    }
  ],
};



const availableLocales = [
  { value: "en", text: "English", hreflang: "en-US" },
  { value: "de", text: "Deutsch", hreflang: "de-DE" },
  { value: "it", text: "Italiano", hreflang: "it-IT" },
  { value: "fr", text: "Français", hreflang: "fr-FR" },
  { value: "es", text: "Español", hreflang: "es-ES" },
  { value: "jp", text: "日本語", hreflang: "ja" },
  { value: "pl", text: "Polski", hreflang: "pl-PL"},
  { value: "ko", text: "한국어", hreflang: "ko-KR"},
  { value: "da", text: "Dansk", hreflang: "da-DK"},
  { value: "nl", text: "Nederland", hreflang: "nl-NL"},
  { value: "pt", text: "Português", hreflang: "pt-BR"},
  { value: "zh", text: "中文", hreflang: "zh"}
];


// default locales don't end up in a specific locale route i.e example.com for english and example.com/fr for franch
const defaultLocales = { value: "en", text: "English" };

exports.onCreatePage = async props => {

  const { page, actions: { createPage, deletePage, createRedirect } } = props;

  deletePage(page);

  if (page.path === '/') { 
    
    availableLocales.map(({ value }) => {
      const newPath = defaultLocales.value === value ? page.path : `${value}`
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
      const newPath = defaultLocales.value === value ? page.path : `/${value}${page.path}`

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

// sitemap.xml in the site root, written from the pages that were built: every locale of every page,
// each with its hreflang alternates (the same ones layout.js writes into the page head). Left out:
// the 404 pages and the paths that robots.txt disallows (robots-txt.config.js).
const path = require("path");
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
    alternates.push({ hreflang: "x-default", href: getPageUrl(siteUrl, defaultLocales.value, originalPath) });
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
  fs.writeFileSync(path.join(program.directory, "public", "sitemap.xml"), xml);
  reporter.info(`sitemap.xml: ${urls.length} URLs`);
};
