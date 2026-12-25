import React from "react";
import Cookies from "universal-cookie";
import withI18next from "../src/components/withI18next";
import { PageContext } from "../src/context/page-context";
import { availableLocales, defaultLocale } from "../src/locale-list";
import { rootPage } from "../lib/page-context";
import tokens from "../src/styles/tokens";
import { loadTexts } from "./texts";
// The styles in the order of pages/_app.js. site.css is all global styles in one file, made by scripts/build-css.js:
// `npm run storybook` runs it first. The module of a component that is not in base-modules comes with its story.
import "../generated/site.css";
import "../src/styles/base-modules";

document.body.classList.add("avs4you-body");

// What the components keep in the browser: every story starts as a first visit
const COOKIES = ["formSended", "AVSUsersCookieMessages", "bfWheel2026", "SRC"];

const forgetVisitor = () => {
  const cookies = new Cookies();
  COOKIES.forEach(name => cookies.remove(name, { path: "/" }));
  document.cookie = `formSended=; expires=${new Date(0).toUTCString()}`;
  sessionStorage.removeItem("pages");
  document.body.classList.remove("formSended");
  document.body.style.overflow = "";
};

// The provider of the site, which every page has. A story gets what a page gives to its components: `t` and
// `pageContext` are in the second argument of `render`. The content of a page is in <main>, where its font and many
// styles come from; a part of the frame around it says so with `parameters: { outsideMain: true }`.
const Site = withI18next({ ns: "common" })(({ t, pageContext, outsideMain, children }) => {
  const Place = outsideMain ? React.Fragment : "main";
  return <PageContext.Provider value={pageContext}><Place>{children({ t, pageContext })}</Place></PageContext.Provider>;
});

export default {
  parameters: {
    viewport: {
      options: {
        phone: { name: "Phone", styles: { width: "375px", height: "812px" }, type: "mobile" },
        tablet: { name: "Tablet", styles: { width: "768px", height: "1024px" }, type: "tablet" },
        // Here the header has the least room for its menu: one pixel less, and it is the burger menu
        laptop: { name: "Narrowest with the menu", styles: { width: `${parseInt(tokens.bpTablet) + 1}px`, height: "800px" }, type: "desktop" },
      },
    },
    options: {
      storySort: { order: ["Welcome", "Foundations", "Assets", "Base", "Forms", "Navigation", "Page frame", "Product page", "Carousels", "Campaigns", "Templates"] },
    },
  },
  globalTypes: {
    locale: {
      description: "Locale of the texts and links",
      toolbar: { icon: "globe", dynamicTitle: true, items: availableLocales.map(({ value, text }) => ({ value, title: text, right: value })) },
    },
  },
  initialGlobals: { locale: defaultLocale },
  beforeEach: forgetVisitor,
  loaders: [
    async ({ globals: { locale }, parameters: { path = "/" } }) => ({
      pageContext: {
        ...rootPage(path).getStaticProps().props.pageContext,
        locale,
        data: [{ ns: "common", content: await loadTexts(locale) }],
      },
    }),
  ],
  decorators: [
    (Story, { loaded: { pageContext }, parameters: { outsideMain } }) => (
      <Site key={pageContext.locale} pageContext={pageContext} outsideMain={outsideMain}>{site => Story(site)}</Site>
    ),
  ],
};
