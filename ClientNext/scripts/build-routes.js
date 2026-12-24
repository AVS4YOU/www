// Writes the route files of Next: for every file of Client/src/pages a thin file in pages/ (English, at
// the root) and one in pages/[locale]/ (the other locales). The page component is imported, not copied.
// Runs before every `dev` and `build`, so a page added to Client/src/pages gets its addresses, and a
// deleted one loses them, without a change here.
const fs = require("fs");
const path = require("path");

const source = path.resolve(__dirname, "../../Client/src/pages");
const target = path.resolve(__dirname, "../pages");
const HAND_WRITTEN = ["_app.js", "_document.js"];

const pages = fs.readdirSync(source).filter(name => /\.jsx?$/.test(name)).map(name => name.replace(/\.jsx?$/, "")).sort();

// file in pages/ -> its text
const routes = new Map();
const add = (route, page, originalPath, inLocales) => {
  const lib = (inLocales ? "../" : "") + "../lib/page-context";
  routes.set((inLocales ? "[locale]/" : "") + route + ".js", [
    `// Written by scripts/build-routes.js from Client/src/pages/${page}.js: do not edit`,
    `import Page from "@client/src/pages/${page}";`,
    `import { ${inLocales ? "localePages" : "rootPage"} } from "${lib}";`,
    ``,
    `export default Page;`,
    ...(inLocales ? [`export const getStaticPaths = () => localePages("${originalPath}").getStaticPaths();`] : []),
    `export const getStaticProps = context => ${inLocales ? "localePages" : "rootPage"}("${originalPath}").getStaticProps(context);`,
    ``,
  ].join("\n"));
};

pages.forEach(page => {
  if (page === "404") {
    // Gatsby serves the not-found page at two addresses in every locale: /404 and /404.html (the second
    // is what the hosting shows for an unknown address). In English both come from pages/404.js; the files
    // 404.html get their place in scripts/finish-export.js.
    add("404", page, "/404.html", false);
    add("404", page, "/404", true);
    add("404.html", page, "/404.html", true);
    return;
  }
  const originalPath = page === "index" ? "/" : "/" + page;
  add(page, page, originalPath, false);
  add(page, page, originalPath, true);
});

fs.mkdirSync(path.join(target, "[locale]"), { recursive: true });
["", "[locale]"].forEach(dir => {
  fs.readdirSync(path.join(target, dir), { withFileTypes: true }).forEach(entry => {
    const name = (dir ? dir + "/" : "") + entry.name;
    if (entry.isFile() && !HAND_WRITTEN.includes(name) && !routes.has(name)) fs.unlinkSync(path.join(target, name));
  });
});
// An unchanged file is not written again: a running `dev` would rebuild it
routes.forEach((text, name) => {
  const file = path.join(target, name);
  if (!fs.existsSync(file) || fs.readFileSync(file, "utf8") !== text) fs.writeFileSync(file, text);
});
console.log("routes:", pages.length, "page files ->", routes.size, "route files");
