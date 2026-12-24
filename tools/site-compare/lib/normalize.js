// What legitimately differs between two builds is removed here, so that a report shows real
// differences only: hashes in asset names, the base URL of a copy, framework scripts and elements.

const squash = text => (text || "").replace(/\s+/g, " ").trim();

const INLINE = "(inline picture)";

const HASHED = [
  // Gatsby, resized picture: /static/<32 hex>/<5 hex>/name.jpg
  [/^\/static\/[0-9a-f]{32}\/[0-9a-z]+\/([^/?#]+)/i, "$1"],
  // Gatsby, imported file: /static/name-<32 hex>.svg
  [/^\/static\/([^/?#]+)-[0-9a-f]{20,32}(\.[a-z0-9]+)/i, "$1$2"],
  // Next, imported file: /_next/static/media/name.<hash>.svg
  [/^\/_next\/static\/media\/([^/?#]+)\.[0-9a-z_~-]{8,20}(\.[a-z0-9]+)/i, "$1$2"],
];

// The address of an asset without its hash: "asset:logo.svg". Other addresses are returned as they are.
const stripHash = url => {
  for (const [pattern, name] of HASHED) {
    if (pattern.test(url)) return "asset:" + safeDecode(url.replace(pattern, name)).toLowerCase();
  }
  return url;
};

const safeDecode = text => {
  try { return decodeURIComponent(text); } catch (error) { return text; }
};

// Name of a picture whatever folder and hash a build gives it
const pictureName = url => {
  if (!url) return "(no src)";
  if (url.startsWith("data:")) return INLINE;
  const local = url.replace(/^https?:\/\/[^/]+(?=\/(static|_next)\/)/, "");
  return safeDecode(stripHash(local).replace(/^asset:/, "").split(/[?#]/)[0].split("/").pop()).toLowerCase();
};

// A link to the copy's own address is written as a link to the site ("https://www.avs4you.com/...")
const makeUrlNormalizer = (base, siteUrl) => url => {
  const text = (url || "").trim();
  if (base !== siteUrl && (text === base || text.startsWith(base + "/"))) return stripHash(siteUrl + text.slice(base.length));
  return stripHash(text);
};

const isFrameworkId = id => /^(___gatsby|gatsby-|__next|__NEXT|_R_|next-)/.test(id);

const isFrameworkScriptSrc = src =>
  /^\/_next\//.test(src) || /^\/[^/]+-[0-9a-f]{20}\.js$/.test(src);

const isFrameworkScriptText = text =>
  /window\.(pagePath|___chunkMapping|___webpackCompilationHash)\s*=/.test(text) || /__next_[fs]|__NEXT_DATA__/.test(text) || /^\$R[A-Z]|^requestAnimationFrame\(function\(\)\{\$R/.test(text);

module.exports = { squash, stripHash, pictureName, makeUrlNormalizer, isFrameworkId, isFrameworkScriptSrc, isFrameworkScriptText, INLINE, safeDecode };
