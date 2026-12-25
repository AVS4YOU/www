// The texts of a locale, loaded when a story is shown in it. In a file of its own: the search of the dev server
// for libraries cannot read a file that has both import.meta.glob and JSX.
const files = import.meta.glob("../src/locales/*/common.json", { query: "?raw", import: "default" });

export const loadTexts = locale => files[`../src/locales/${locale}/common.json`]();
