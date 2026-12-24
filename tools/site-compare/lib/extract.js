// Turns the HTML of a page into the lists that are compared. Reads the HTML as it is sent, without
// running its scripts.
const { parseDocument } = require("htmlparser2");
const { squash, pictureName, makeUrlNormalizer, isFrameworkId, isFrameworkScriptSrc, isFrameworkScriptText } = require("./normalize");

// Tags that do not start a new line of text
const INLINE_TAGS = new Set("a abbr b big bdi bdo cite code em font i label mark q s small span strong sub sup u wbr".split(" "));
const NO_TEXT_TAGS = new Set("script style template noscript svg iframe video audio".split(" "));
const FIELD_TAGS = new Set("input select textarea button form".split(" "));

const splitSrcset = srcset => (srcset || "").trim().split(/\s*,\s+|\s+\d+(?:\.\d+)?[wx]\s*(?:,\s*|$)/).map(part => part.trim().split(/\s+/)[0]).filter(Boolean);
const cssUrls = css => [...(css || "").matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^"')]*))\s*\)/g)].map(match => (match[1] || match[2] || match[3] || "").trim()).filter(Boolean);

const extract = (html, { base, siteUrl, withAssets }) => {
  const url = makeUrlNormalizer(base, siteUrl);
  const assets = new Set();
  // The CSS of the whole site is inside every page: it is cut out before parsing, only its url(...) matter
  const light = html.replace(/(<style\b[^>]*>)([\s\S]*?)<\/style>/gi, (whole, open, css) => {
    if (withAssets) cssUrls(css).forEach(address => assets.add(address));
    return open + "</style>";
  });

  const page = {
    title: [], description: [], keywords: [], meta: [], canonical: [], hreflang: [], lang: [], "body-class": [],
    heading: [], text: [], link: [], id: [], image: [], "image-file": [], field: [], script: [], iframe: [], stylesheet: [],
  };
  const images = [];
  let line = "";
  const endLine = () => { const text = squash(line); if (text) page.text.push(text); line = ""; };

  const textOf = node => {
    if (node.type === "text") return node.data;
    if (node.type === "comment" || NO_TEXT_TAGS.has(node.name)) return "";
    if (node.name === "br") return " ";
    return (node.children || []).map(textOf).join("");
  };

  const readHead = (name, attribs, node) => {
    if (name === "title") page.title.push(squash(textOf(node)));
    if (name === "meta" && (attribs.name || attribs.property)) {
      const key = (attribs.name || attribs.property).toLowerCase();
      const content = squash(attribs.content);
      if (key === "description" || key === "keywords") page[key].push(content);
      else if (key !== "generator" && !key.startsWith("next-")) page.meta.push(`${key} = ${content}`);
    }
    if (name === "link") {
      const rel = (attribs.rel || "").toLowerCase();
      // Compared literally: a copy whose canonical link names another site is a defect
      if (rel === "canonical") page.canonical.push(attribs.href || "");
      if (rel === "alternate" && attribs.hreflang) page.hreflang.push(`${attribs.hreflang} ${attribs.href}`);
      if (rel === "stylesheet" && /^(https?:)?\/\//.test(attribs.href || "")) page.stylesheet.push(url(attribs.href));
    }
  };

  const readScript = (attribs, node) => {
    if (attribs.src) {
      const src = url(attribs.src);
      if (!isFrameworkScriptSrc(src)) page.script.push(`src ${src}`);
      return;
    }
    const code = squash((node.children || []).map(child => child.data || "").join(""));
    if (code && !isFrameworkScriptText(code) && !isFrameworkId(attribs.id || "") && attribs.type !== "application/json") page.script.push(`code ${code}`);
  };

  const collectAssets = (name, attribs) => {
    const add = address => address && assets.add(address);
    if (["img", "source", "script", "video", "audio", "track", "embed"].includes(name) || (name === "input" && attribs.type === "image")) add(attribs.src);
    splitSrcset(attribs.srcset || attribs.imagesrcset).forEach(add);
    add(attribs.poster);
    if (name === "link" && !/canonical|alternate|preconnect|dns-prefetch/.test(attribs.rel || "")) add(attribs.href);
    // A link to a file of the site (a gift, a pads file), not to a page
    if (name === "a" && /\.(?!aspx|html?|php)[a-z0-9]{2,5}$/i.test((attribs.href || "").split(/[?#]/)[0]) && attribs.href.startsWith("/")) add(attribs.href);
    if (attribs.style) cssUrls(attribs.style).forEach(add);
  };

  const visit = (node, state) => {
    if (node.type === "text") { if (state.body && !state.silent) line += node.data; return; }
    if (!node.children && node.type !== "tag") return;
    const { name, attribs = {} } = node;
    if (!name) { (node.children || []).forEach(child => visit(child, state)); return; }

    if (withAssets) collectAssets(name, attribs);
    if (name === "script" || node.type === "script") { readScript(attribs, node); return; }
    if (name === "style") return;
    if (name === "html") page.lang.push(attribs.lang || "(none)");
    if (name === "body") page["body-class"].push((attribs.class || "").split(/\s+/).filter(Boolean).sort().join(" ") || "(none)");
    if (!state.svg) readHead(name, attribs, node);

    const inline = INLINE_TAGS.has(name);
    if (state.body && !inline) endLine();
    if (state.body) {
      if (/^h[1-3]$/.test(name)) page.heading.push(`${name}: ${squash(textOf(node))}`);
      if (name === "a") page.link.push(`${attribs.href === undefined ? "(no href)" : url(attribs.href)}${attribs.id ? ` #${attribs.id}` : ""}`);
      else if (attribs.id && !state.svg && !isFrameworkId(attribs.id)) page.id.push(`${name}#${attribs.id}`);
      if (name === "iframe") page.iframe.push(`${state.noscript ? "noscript " : ""}${url(attribs.src || attribs["data-src"])}`);
      if (name === "img") images.push({ alt: attribs.alt === undefined ? "(no alt)" : squash(attribs.alt), file: pictureName(attribs.src), noscript: state.noscript });
      if (FIELD_TAGS.has(name)) page.field.push([name, ...["type", "name", "placeholder", "value", "action"].filter(key => attribs[key]).map(key => `${key}=${squash(attribs[key])}`)].join(" "));
    }
    const next = {
      body: state.body || name === "body",
      svg: state.svg || name === "svg",
      silent: state.silent || NO_TEXT_TAGS.has(name),
      noscript: state.noscript || (name === "noscript" ? node : null),
    };
    (node.children || []).forEach(child => visit(child, next));
    if (state.body && !inline) endLine();
  };
  parseDocument(light, { decodeEntities: true }).children.forEach(node => visit(node, {}));
  endLine();

  // gatsby-image puts a lazy picture into <noscript>, another build may put it straight into the page:
  // both count. A copy in <noscript> right after the same picture is the same picture.
  images.filter((image, i) => !(image.noscript && images[i - 1] && !images[i - 1].noscript && images[i - 1].file === image.file && images[i - 1].alt === image.alt))
    .forEach(image => { page.image.push(`alt="${image.alt}"`); page["image-file"].push(image.file); });

  // Sets: order and repeats mean nothing there
  ["meta", "hreflang", "stylesheet"].forEach(key => { page[key] = [...new Set(page[key])].sort(); });
  return { page, assets: [...assets].filter(address => !address.startsWith("data:") && !address.startsWith("#")) };
};

module.exports = { extract, cssUrls };
