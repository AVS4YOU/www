// The texts of a locale (Client/src/locales/<locale>/common.json) are not repeated in every page: each
// locale is one script of its own, which the browser downloads once and keeps. pages/_document.js puts it
// before the scripts of Next, so the texts are there when React takes over the page.

// ./de/common.json -> address of the script that loaders/locale-texts.js makes of it (next.config.js)
const scripts = require.context("../../Client/src/locales", true, /^\.\/\w+\/common\.json$/);

export const textsScript = locale => scripts(`./${locale}/common.json`);

// The texts as a JSON string; in the browser undefined while the script of this locale is not loaded
export const textsOf = locale =>
  typeof window === "undefined" ? require("./texts-on-server").read(locale) : (window.__texts || {})[locale];

// For a click from one locale to another without a reload of the page
export const loadTexts = locale =>
  new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = textsScript(locale);
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
