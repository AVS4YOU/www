// What gatsby-node.js (onCreatePage) puts into the context of every page, made for Next.
// Runs only while the pages are built (getStaticProps, getStaticPaths), never in the browser.
const fs = require("fs");
const path = require("path");
const { availableLocales, defaultLocale } = require("../../Client/src/locale-list");
const { siteUrl } = require("../../Client/gatsby-config").siteMetadata;

const CLIENT = path.resolve(process.cwd(), "../Client");

const pageProps = (locale, originalPath) => ({
  props: {
    pageContext: {
      availableLocales,
      siteUrl,
      locale,
      routed: true,
      data: [{ content: fs.readFileSync(path.join(CLIENT, "src/locales", locale, "common.json"), "utf8"), ns: "common" }],
      originalPath,
    },
  },
});

// A page of the default locale, at the root of the site
const rootPage = originalPath => ({
  getStaticProps: () => pageProps(defaultLocale, originalPath),
});

// The same page in the other locales, under "/<locale>/"
const localePages = originalPath => ({
  getStaticPaths: () => ({
    paths: availableLocales.filter(({ value }) => value !== defaultLocale).map(({ value }) => ({ params: { locale: value } })),
    fallback: false,
  }),
  getStaticProps: ({ params }) => pageProps(params.locale, originalPath),
});

module.exports = { rootPage, localePages };
