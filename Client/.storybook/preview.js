import React from "react";
import withI18next from "../src/components/withI18next";
import { PageContext } from "../src/context/page-context";
import { availableLocales, defaultLocale } from "../src/locale-list";
import { rootPage } from "../lib/page-context";
import { loadTexts } from "./texts";
// All styles of the site in one file, made by scripts/build-css.js: `npm run storybook` runs it first
import "../generated/site.css";

document.body.classList.add("avs4you-body");

// The provider of the site, which every page has. A story gets what a page gives to its components: `t` and
// `pageContext` are in the second argument of `render`.
const Site = withI18next({ ns: "common" })(({ t, pageContext, children }) => (
  <PageContext.Provider value={pageContext}>{children({ t, pageContext })}</PageContext.Provider>
));

export default {
  globalTypes: {
    locale: {
      description: "Locale of the texts and links",
      toolbar: { icon: "globe", dynamicTitle: true, items: availableLocales.map(({ value, text }) => ({ value, title: text, right: value })) },
    },
  },
  initialGlobals: { locale: defaultLocale },
  loaders: [
    async ({ globals: { locale } }) => ({
      pageContext: {
        ...rootPage("/").getStaticProps().props.pageContext,
        locale,
        data: [{ ns: "common", content: await loadTexts(locale) }],
      },
    }),
  ],
  decorators: [
    (Story, { loaded: { pageContext } }) => (
      <Site key={pageContext.locale} pageContext={pageContext}>{site => Story(site)}</Site>
    ),
  ],
};
