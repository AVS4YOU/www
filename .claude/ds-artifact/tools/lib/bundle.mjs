// components/bundle.js and components/bundle.css: the components of the site and their stories, compiled by the Vite of the
// site with the plugins and stand-ins of its Storybook.
import fs from "node:fs";
import path from "node:path";
import commonJsSources from "../../../../Client/.storybook/commonjs-sources.mjs";
import siteData from "../../../../Client/.storybook/site-data.mjs";
import standIns from "../../../../Client/.storybook/stand-ins.mjs";
import { CLIENT, HERE, importOfSite, posix, requireOfSite } from "./paths.mjs";
import { imageGqlFile, imageGqlPictures, toDataUri } from "./pictures.mjs";

const { build } = await importOfSite("vite");
const postcss = requireOfSite("postcss");

export const NAMESPACE = "AVS4YOU";
const PICTURES = "/__pictures/";
// The pictures would make bundle.js larger than the 6 MB a script may have. They are "libraries": scripts of at most
// 2 MB, which the page loads before bundle.js
export const PICTURES_GLOBAL = "AVS4YOU_PICTURES";
const LIBRARY_LIMIT = 1.9e6;
const IMAGE_GQL_ADDRESS = "const [src, width, height] = picture;";

// A preview runs in a frame that may have no cookies and no storage: reading them there is an error. Each preview gets
// its own, in memory; so two stories also cannot leave anything to each other or to the browser.
const MEMORY = `(function(){var jar={};Object.defineProperty(document,"cookie",{configurable:true,get:function(){return Object.keys(jar).map(function(k){return k+"="+jar[k]}).join("; ")},set:function(line){var parts=String(line).split(";"),at=parts[0].indexOf("="),name=parts[0].slice(0,at).trim(),gone=parts.slice(1).some(function(p){var m=/^\\s*(expires|max-age)=(.*)$/i.exec(p);return m&&(m[1].toLowerCase()==="max-age"?Number(m[2])<=0:new Date(m[2])<=new Date())});if(gone)delete jar[name];else jar[name]=parts[0].slice(at+1).trim()}});["localStorage","sessionStorage"].forEach(function(which){var kept={};Object.defineProperty(window,which,{configurable:true,value:{getItem:function(k){return k in kept?kept[k]:null},setItem:function(k,v){kept[k]=String(v)},removeItem:function(k){delete kept[k]},clear:function(){kept={}},key:function(i){return Object.keys(kept)[i]||null},get length(){return Object.keys(kept).length}}})})})();`;

const I18N = "i18n.init(options);\n\n  return i18n;";
const BODY_CLASS = `document.body.classList.add("avs4you-body");`;

const site = file => posix(path.join(HERE, "site", file));
const own = file => posix(file).startsWith(posix(CLIENT) + "/") || posix(file).startsWith(posix(HERE) + "/");

const localesOf = () => {
  // The locales that stories name: { globals: { locale: "fr" } }
  const folder = path.join(CLIENT, "stories");
  const named = fs.readdirSync(folder).flatMap(name => [...fs.readFileSync(path.join(folder, name), "utf8").matchAll(/\blocale: "(\w+)"/g)].map(found => found[1]));
  return [...new Set(["en", ...named])];
};

// The cards with their stories, the real components by name, and the texts and pictures that finish() fills in
const virtual = cards => {
  const files = [...new Set(cards.map(card => card.entry.file))];
  // Where two components style one element, the later module wins. On the program pages the wrapper comes before what is in it
  const first = `import ${JSON.stringify(posix(path.join(CLIENT, "src/components/product-pages-wrapper/index.js")))};\n`;
  const modules = first + files.map((file, i) => `import * as stories${i} from ${JSON.stringify(posix(path.join(CLIENT, file)))};`).join("\n");
  const list = cards.map(card => `{ name: ${JSON.stringify(card.name)}, module: stories${files.indexOf(card.entry.file)}, stories: ${JSON.stringify(card.stories.map(({ name, note }) => ({ name, note })))} }`);
  const components = componentsOf(cards);
  return {
    "virtual:cards": `${modules}\nexport default [${list.join(",\n")}];`,
    "virtual:entry": [
      `import * as runtime from ${JSON.stringify(site("runtime.js"))};`,
      ...components.map(({ from, what }, i) => `import ${what === "default" ? `component${i}` : `{ ${what} as component${i} }`} from ${JSON.stringify(posix(path.join(CLIENT, from)))};`),
      `window.${NAMESPACE} = { ...runtime, ${components.map(({ name }, i) => `${name}: component${i}`).join(", ")} };`,
    ].join("\n"),
    "virtual:texts": `const texts = window.__DS_TEXTS__;\nexport const loadTexts = async locale => { if (!texts[locale]) throw new Error("AVS4YOU: no texts of " + locale); return JSON.stringify(texts[locale]); };`,
    "virtual:picture-sizes": `export default window.__DS_PICTURE_SIZES__;`,
  };
};

// The components a consumer can use by name: the one a story file shows, and for a file without `component` every
// component it imports
export const componentsOf = cards => {
  const found = new Map();
  for (const { entry } of cards) {
    if (["Welcome", "Foundations", "Assets", "Templates"].includes(entry.group)) continue;
    for (const { what, from } of entry.imports) {
      if (!from.startsWith("src/components/")) continue;
      const names = what.startsWith("{") ? what.replace(/[{}]/g, "").split(",").map(one => one.trim()).filter(Boolean).map(one => one.split(" as ")) : [[ "default", what ]];
      for (const [original, local = original] of names) {
        if (!/^[A-Z]/.test(local) || (entry.component && local !== entry.component)) continue;
        // `Form` of five story files is five components: they get the name of the card
        const name = entry.component ? entry.name : local;
        if (!found.has(name)) found.set(name, { name, from, what: original, entry });
      }
    }
  }
  return [...found.values()];
};

const plugin = (modules, used) => ({
  name: "design-system",
  enforce: "pre",
  resolveId(source, importer) {
    if (source in modules) return `\0${source}`;
    if (source === "next/link") return site("next-link.js");
    if (source === "next/head") return site("next-head.js");
    if (source.endsWith("/gartner-snippet")) return site("gartner-snippet.js");
    if (source === "./texts" && importer && posix(importer).endsWith("/.storybook/preview.js")) return "\0virtual:texts";
    if (source.endsWith("generated/pictures")) return "\0virtual:picture-sizes";
    // The files of this folder use the libraries of the site
    if (/^(react|react-dom)(\/|$)/.test(source)) return requireOfSite.resolve(source);
    return null;
  },
  load(id) {
    if (id.startsWith("\0") && id.slice(1) in modules) return modules[id.slice(1)];
    const file = id.split("?")[0];
    if (!file.endsWith(".js") || /[\\/]node_modules[\\/]/.test(file) || !own(file) || id.includes("?")) return null;
    used.add(posix(path.relative(CLIENT, file)));
    return { code: fs.readFileSync(file, "utf8"), moduleType: "jsx" };
  },
  transform(code, id) {
    // bundle.js runs in <head>, before there is a body: site/runtime.js adds the class when a preview is drawn
    if (posix(id).endsWith("/.storybook/preview.js")) {
      if (!code.includes(BODY_CLASS)) throw new Error("lib/bundle.mjs: .storybook/preview.js names the class of the body in another way now");
      return { code: code.replace(BODY_CLASS, ""), map: null };
    }
    // The site has one language on a page, a card may have two: each story gets its own i18next
    if (posix(id).endsWith("/Client/src/i18n.js")) {
      if (!code.includes(I18N)) throw new Error("lib/bundle.mjs: src/i18n.js starts i18next in another way now");
      return { code: code.replace(I18N, "const own = i18n.createInstance();\n  own.init(options);\n\n  return own;"), map: null };
    }
    if (!posix(id).endsWith("/src/components/image-gql/index.js")) return null;
    if (!code.includes(IMAGE_GQL_ADDRESS)) throw new Error("lib/bundle.mjs: image-gql makes the address of a picture in another way now");
    return { code: code.replace(IMAGE_GQL_ADDRESS, "const [width, height] = picture;\n  const src = window.AVS4YOU_PICTURES[imageName];"), map: null };
  },
});

const quoted = (code, text) => {
  const inside = JSON.stringify(text).slice(1, -1);
  return [`"${inside}"`, `'${text}'`, `\`${text}\``].some(one => code.includes(one));
};

// A page of the site has pictures that no story shows. A rule keeps its picture when the script knows all classes of
// one of its selectors
const isShown = (rule, code) => rule.selectors.some(selector => (selector.match(/\.-?[_a-zA-Z][\w-]*/g) || []).every(name => new RegExp(`(?<![\\w-])${name.slice(1)}(?![\\w-])`).test(code)));

export async function makeBundle(cards) {
  const used = new Set();
  const output = await build({
    root: CLIENT,
    configFile: false,
    publicDir: false,
    logLevel: "error",
    base: PICTURES,
    define: { "process.env.NODE_ENV": '"production"', "process.env": "({})", global: "window" },
    plugins: [plugin(virtual(cards), used), siteData(), standIns(CLIENT), commonJsSources(CLIENT)],
    build: {
      write: false,
      assetsInlineLimit: 0,
      assetsDir: "",
      cssCodeSplit: false,
      // The minifier repairs what a browser skips, such as "max-width: 2560" without px, and the page changes
      cssMinify: false,
      target: "chrome120",
      rolldownOptions: { input: "virtual:entry", output: { format: "iife", assetFileNames: "[hash][extname]" } },
      chunkSizeWarningLimit: 1e6,
    },
  });
  const files = [output].flat().flatMap(one => one.output);
  let code = files.filter(file => file.type === "chunk").map(file => file.code).join("\n");
  let css = files.filter(file => file.fileName.endsWith(".css")).map(file => String(file.source)).join("\n");
  const assets = new Map(files.filter(file => file.type === "asset" && !file.fileName.endsWith(".css")).map(file => [file.fileName, file]));
  const addresses = /\/__pictures\/([\w-]+\.\w+)/g;

  // Pictures of ImageGQL: the names in the code and in the texts whose keys are in the code
  const texts = Object.fromEntries(localesOf().map(locale => [locale, JSON.parse(fs.readFileSync(path.join(CLIENT, `src/locales/${locale}/common.json`), "utf8"))]));
  const sizes = imageGqlPictures();
  const names = new Set(Object.keys(sizes).filter(name => quoted(code, name)));
  for (const locale of Object.values(texts)) {
    for (const [key, value] of Object.entries(locale)) if (value in sizes && !names.has(value) && quoted(code, key)) names.add(value);
  }
  const pictures = Object.fromEntries(await Promise.all([...names].sort().map(async name => [name, await toDataUri(imageGqlFile(sizes[name]), name)])));

  // Pictures of the style sheet, each once
  const sheet = postcss.parse(css);
  const properties = new Map();
  let dropped = 0;
  for (const rule of (() => { const all = []; sheet.walkDecls(one => { if (one.value.includes(PICTURES)) all.push(one); }); return all; })()) {
    const holder = rule.parent;
    // The only font of the styles is the one of slick, the dots under a slider: one of its four files is enough
    if (holder.type === "atrule") {
      const [, name] = /url\(["']?\/__pictures\/([\w-]+\.woff)\b/.exec(rule.value) ?? [];
      if (name) rule.value = `url(data:font/woff;base64,${Buffer.from(assets.get(name).source).toString("base64")}) format("woff")`;
      else rule.remove();
      continue;
    }
    if (!isShown(holder, code)) {
      rule.value = rule.value.replace(/url\([^)]*\/__pictures\/[^)]*\)/g, "none");
      dropped += 1;
      continue;
    }
    for (const [address, name] of [...rule.value.matchAll(addresses)]) {
      if (!properties.has(name)) properties.set(name, `--ds-picture-${properties.size + 1}`);
      rule.value = rule.value.replace(new RegExp(`url\\((["']?)${address.replaceAll(".", "\\.")}[^)]*\\)`), `var(${properties.get(name)})`);
    }
  }
  const defined = new Set();
  sheet.walkDecls(/^--/, one => { defined.add(one.prop); });
  // The page of the artifact has tokens.css, so var(--text-black, #1e272e) of the site would find a value it does not find
  // on the site: such a var() becomes its spare value
  sheet.walkDecls(one => { one.value = one.value.replace(/var\((--[\w-]+)\s*,\s*([^()]+)\)/g, (all, name, spare) => (defined.has(name) || code.includes(name) ? all : spare)); });
  // The stand-in of an <iframe>, see site/gartner-snippet.js
  sheet.walkRules(rule => { if (/iframe/.test(rule.selector)) rule.selector = rule.selector.replace(/(?<![\w.#-])iframe(?![\w-])/g, "gartner-snippet"); });
  // The window of a card is as high as all its stories: 100vh would be thousands of pixels. runtime.css gives the unit
  // the height of a usual screen, the one runtime.js gives to what is fixed to the window
  sheet.walkDecls(one => { one.value = one.value.replace(/(?<![\w-])(-?[\d.]+)vh\b/g, "calc($1 * var(--ds-vh))"); });
  const content = name => { const { source, names: original, originalFileNames } = assets.get(name); return toDataUri(Buffer.from(source), (originalFileNames ?? original)?.[0] ?? name); };
  const values = await Promise.all([...properties].map(async ([name, property]) => `${property}:url(${await content(name)})`));
  css = `:root{${values.join(";")}}\n${sheet.toString()}`;

  // Pictures that the components import
  const inCode = [...new Set([...code.matchAll(addresses)].map(found => found[1]))];
  const uris = Object.fromEntries(await Promise.all(inCode.map(async name => [name, await content(name)])));
  code = code.replace(/(["'`])\/__pictures\/([\w-]+\.\w+)\1/g, (all, quote, name) => `window.${PICTURES_GLOBAL}[${JSON.stringify(name)}]`);
  if (code.includes(PICTURES)) throw new Error("lib/bundle.mjs: an address of a picture is inside another string");

  const known = Object.fromEntries([...names].map(name => [name, [sizes[name].width, sizes[name].height]]));
  const start = `${MEMORY}\nwindow.__DS_TEXTS__=${JSON.stringify(texts)};window.__DS_PICTURE_SIZES__=${JSON.stringify(known)};`;
  const safe = `${start}\n${code}`.replace(/<\/script/gi, "<\\/script").replaceAll("<!--", "<\\!--");
  const libraries = [""];
  for (const [name, uri] of Object.entries({ ...pictures, ...uris })) {
    const line = `P[${JSON.stringify(name)}]=${JSON.stringify(uri)};\n`;
    if (libraries.at(-1).length + line.length > LIBRARY_LIMIT) libraries.push("");
    libraries[libraries.length - 1] += line;
  }
  const weight = object => Math.round(JSON.stringify(object).length / 1024);
  return {
    js: safe,
    libraries: libraries.map(lines => `(function(P){\n${lines}})(window.${PICTURES_GLOBAL}=window.${PICTURES_GLOBAL}||{});\n`),
    css,
    used,
    numbers: { picturesOfImageGql: names.size, picturesInScript: inCode.length, picturesInStyles: properties.size, droppedPictureRules: dropped, kb: { texts: weight(texts), imageGql: weight(pictures), script: weight(uris), styles: weight(values) } },
  };
}
