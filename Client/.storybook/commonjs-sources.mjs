// Some files of the site are CommonJS, because Node reads them before the build (src/locale-list.js,
// lib/picture-sizes.js and others). Webpack takes them as they are; the dev server of Vite gives a file to the
// browser as an ES module, where "module" and "require" do not exist. This plugin wraps them.
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);

export default root => ({
  name: "commonjs-sources",
  enforce: "pre",
  transform(code, id) {
    const file = path.resolve(id.split("?")[0]);
    const isOurs = ["src", "lib"].some(folder => file.startsWith(path.join(root, folder) + path.sep));
    if (!isOurs || !file.endsWith(".js") || !/^module\.exports\s*=/m.test(code)) return null;

    // Node runs the file to learn the names it exports
    delete require.cache[file];
    const exported = require(file);
    const names = Object.keys(Array.isArray(exported) ? {} : Object(exported)).filter(name => /^[A-Za-z_$][\w$]*$/.test(name) && name !== "default");
    const needed = [...new Set([...code.matchAll(/\brequire\(\s*["']([^"']+)["']\s*\)/g)].map(found => found[1]))];
    return {
      code: [
        ...needed.map((name, i) => `import needed${i} from ${JSON.stringify(name)};`),
        `const module = { exports: {} };`,
        `(function (module, exports, require) {\n${code}\n})(module, module.exports, name => ({ ${needed.map((name, i) => `${JSON.stringify(name)}: needed${i}`).join(", ")} })[name]);`,
        `export default module.exports;`,
        ...names.map((name, i) => `const exported${i} = module.exports[${JSON.stringify(name)}];\nexport { exported${i} as ${name} };`),
      ].join("\n"),
      map: null,
    };
  },
});
