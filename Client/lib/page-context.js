// The page context: what every page knows about its locale and address.
// Runs only while the pages are built (getStaticProps, getStaticPaths), never in the browser.
// The texts of the locale ("data") are added in pages/_app.js, so that they are not in every page.
const { availableLocales, defaultLocale } = require("../src/locale-list");
const { siteUrl } = require("../src/site-url");

const pageProps = (locale, originalPath) => ({
  props: {
    pageContext: {
      availableLocales,
      siteUrl,
      locale,
      routed: true,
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
