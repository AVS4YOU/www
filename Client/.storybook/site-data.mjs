// Lists that Storybook reads from the sources of the site when it starts, so that nobody keeps them by hand:
//   virtual:design-tokens   the groups of src/styles/tokens.scss with the files that use each token
//   virtual:shared-pictures the icons and logos that more than one file uses
//   virtual:layout-uses     which pages give which properties to Layout
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import designTokens from "../scripts/design-tokens.js";

const { ROOT, readTokens, sourceFiles, tokensUsedIn } = designTokens;
const posix = file => file.replaceAll("\\", "/");
const filesOf = folder => fs.readdirSync(path.join(ROOT, folder), { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile()).map(entry => posix(path.relative(ROOT, path.join(entry.parentPath, entry.name)))).sort();

const tokenGroups = () => {
  const groups = readTokens();
  const tokens = groups.flatMap(group => group.tokens);
  const byJsName = new Map(tokens.map(token => [token.jsName, token.name]));
  const uses = new Map(tokens.map(token => [token.name, new Map()]));
  for (const [file, text] of sourceFiles()) {
    const names = file.endsWith(".scss") ? (text.match(/\$[a-z][a-z0-9-]*/g) || []).map(name => name.slice(1)) : tokensUsedIn(text).map(name => byJsName.get(name));
    for (const name of names) if (uses.has(name)) uses.get(name).set(file, (uses.get(name).get(file) || 0) + 1);
  }
  const mostFirst = files => [...files].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return groups.map(group => ({ ...group, tokens: group.tokens.map(token => ({ ...token, uses: mostFirst(uses.get(token.name)) })) }));
};

const PICTURE = /["'(]([^"'()\s]+\.(?:svg|png|jpe?g|webp|gif))["')]/gi;
const isNamedAfterProgram = file => /(audio|video)[-_]?(converter|editor|remaker)/.test(file) && !/header|award/.test(file);
const SMALL = 40 * 1024;

// A picture is in the catalogue when at least two code files name it or its copies and it is small (an icon, a mark, a badge) or
// its file is named after a program (a box or a logo). Backgrounds and screenshots are neither.
const sharedPictures = () => {
  const pictures = filesOf("src/images").filter(file => /\.(svg|png|jpe?g|webp|gif)$/i.test(file));
  const users = new Map(pictures.map(file => [file, new Set()]));
  const byName = Map.groupBy(pictures, file => path.posix.basename(file));
  const icons = {};
  for (const [file, text] of sourceFiles()) {
    for (const [, address] of text.matchAll(PICTURE)) {
      // import "../images/a/b.svg"; url(../images/a/b.svg); a mixin of installed-pages.scss: "a/b.svg"; ImageGQL: "b.svg"
      const inImages = address.split("images/").pop();
      const named = address.includes("/") ? [`src/images/${inImages}`] : byName.get(address) || [];
      named.forEach(picture => users.get(picture)?.add(file));
    }
    for (const [, names] of text.matchAll(/import\s*\{([^}]+)\}\s*from\s*["'][./]+images\/icons(?:\/\w+)?["']/g)) {
      names.split(",").map(name => name.trim()).filter(Boolean).forEach(name => (icons[name] ??= []).push(file));
    }
  }
  const sizeOf = file => fs.statSync(path.join(ROOT, file)).size;
  const contentOf = file => crypto.createHash("sha1").update(fs.readFileSync(path.join(ROOT, file))).digest("hex");
  // The same picture may lie in several folders: it is one picture with the users of all its copies
  const alone = [...Map.groupBy(pictures, sizeOf).values()].flatMap(files => (files.length === 1 ? [files] : [...Map.groupBy(files, contentOf).values()]));
  const shared = alone.map(files => {
    const [file, ...copies] = files.sort((a, b) => users.get(b).size - users.get(a).size || a.localeCompare(b));
    const isProgram = isNamedAfterProgram(path.posix.basename(file));
    return { file, copies, isProgram, users: [...new Set(files.flatMap(copy => [...users.get(copy)]))].sort() };
  }).filter(({ file, isProgram, users: all }) => all.length > 1 && (isProgram || sizeOf(file) <= SMALL)).sort((a, b) => a.file.localeCompare(b.file));
  return { shared, icons };
};

// Properties of Layout that change nothing a visitor sees at once
const WITHOUT_LOOK = ["className", "pageContext", "t", "title", "metaDescription", "metaKeywords", "getDevice", "installerAutoSelectIsDisabled"];

// { "footerIsDisabled headerIsDisabled": ["installed.aspx", ...] }: the names in alphabetical order
const layoutUses = () => {
  const files = sourceFiles().filter(([file]) => /\.jsx?$/.test(file));
  const pages = files.filter(([file]) => file.startsWith("src/pages/"));
  const uses = {};
  for (const [file, text] of files) {
    for (const { index } of text.matchAll(/<Layout\s/g)) {
      const names = [];
      let depth = 0;
      // the names of the properties: words outside braces and quotes, up to the end of the tag
      for (const [part, word, value] of text.slice(index + "<Layout".length).matchAll(/"[^"]*"|[{}>]|(\w+)(\s*=\s*\{\s*false\s*\})?/g)) {
        if (part === "{") depth += 1;
        else if (part === "}") depth -= 1;
        else if (part === ">" && depth === 0) break;
        else if (word && depth === 0 && !value && !WITHOUT_LOOK.includes(word)) names.push(word);
      }
      const folder = path.posix.basename(path.posix.dirname(file));
      const shownBy = file.startsWith("src/pages/") ? [file] : pages.filter(([, page]) => page.includes(`components/${folder}"`)).map(([page]) => page);
      (uses[names.sort().join(" ")] ??= []).push(...shownBy.map(page => path.posix.basename(page, ".js")));
    }
  }
  return Object.fromEntries(Object.entries(uses).map(([names, shown]) => [names, shown.sort()]));
};

const MODULES = {
  "virtual:design-tokens": () => ({ code: `export default ${JSON.stringify(tokenGroups())};`, from: ["src/styles/tokens.scss"] }),
  "virtual:shared-pictures": () => {
    const { shared, icons } = sharedPictures();
    const imports = shared.map(({ file }, i) => `import picture${i} from ${JSON.stringify(posix(path.join(ROOT, file)))};`);
    const list = shared.map((picture, i) => `{ ...${JSON.stringify(picture)}, src: picture${i} }`);
    return { code: `${imports.join("\n")}\nexport const pictures = [${list.join(",\n")}];\nexport const iconUsers = ${JSON.stringify(icons)};`, from: [] };
  },
  "virtual:layout-uses": () => ({ code: `export default ${JSON.stringify(layoutUses())};`, from: [] }),
};

export default () => ({
  name: "site-data",
  resolveId: source => (source in MODULES ? `\0${source}` : null),
  load(id) {
    if (!id.startsWith("\0virtual:") || !(id.slice(1) in MODULES)) return null;
    const { code, from } = MODULES[id.slice(1)]();
    from.forEach(file => this.addWatchFile(path.join(ROOT, file)));
    return { code, map: null };
  },
});
