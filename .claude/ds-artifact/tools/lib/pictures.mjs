// The pictures inside bundle.js and bundle.css. A preview may ask nothing of the network, so a picture is a data URI; and the
// files of the site are megabytes, so a photo goes in as a smaller WebP copy.
import fs from "node:fs";
import path from "node:path";
import { CLIENT, requireOfSite } from "./paths.mjs";

const sharp = requireOfSite("sharp");
const { copyPath, copyWidths } = requireOfSite("./lib/picture-sizes");

// The widest cards are 1280 px, and a picture seldom fills one
const WIDEST = 960;
const AS_IT_IS = 2 * 1024;
const DRAWING = 12 * 1024;
export const LARGEST = 22 * 1024;
const QUALITIES = [70, 55, 40, 28];

const TYPES = { ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp" };
const uri = (type, content) => `data:${type};base64,${content.toString("base64")}`;
const made = new Map();

const smaller = async (content, name) => {
  let width = WIDEST;
  for (;;) {
    for (const quality of QUALITIES) {
      const copy = await sharp(content).resize({ width, withoutEnlargement: true }).webp({ quality, alphaQuality: 70, effort: 5 }).toBuffer();
      if (copy.length <= LARGEST) return copy;
    }
    width = Math.round(width * 0.75);
    if (width < 200) throw new Error(`${name}: does not become smaller than ${LARGEST} bytes`);
  }
};

const inFrame = (address, { width, height }) => uri(TYPES[".svg"], Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><image href="${address}" width="${width}" height="${height}" preserveAspectRatio="none"/></svg>`));

const convert = async (content, name) => {
  const type = TYPES[path.extname(name).toLowerCase()];
  // A sound or a video: nothing plays in a preview
  if (!type) return "data:,";
  if (content.length <= AS_IT_IS) return uri(type, content);
  const copy = await smaller(content, name);
  // A small drawing stays a drawing
  if (type === TYPES[".svg"] && (content.length <= DRAWING || content.length <= copy.length)) return uri(type, content);
  if (copy.length >= content.length) return uri(type, content);
  const was = await sharp(content).metadata();
  const now = await sharp(copy).metadata();
  // An <img> without a size in the styles has the size of its file: a copy of fewer pixels says the size of the original
  return now.width === was.width ? uri(TYPES[".webp"], copy) : inFrame(uri(TYPES[".webp"], copy), was);
};

export const toDataUri = (content, name) => {
  const key = `${name}:${content.length}:${content.subarray(0, 4096).toString("latin1")}`;
  if (!made.has(key)) made.set(key, convert(content, name));
  return made.get(key);
};

// ImageGQL finds a picture by its name in src/images; its copies in .cache/pictures are made by scripts/build-pictures.js
export const imageGqlPictures = () => {
  const table = /export default (\{[\s\S]*\});/.exec(fs.readFileSync(path.join(CLIENT, "generated/pictures.js"), "utf8"))[1];
  return JSON.parse(table.replace(/,\s*\}$/, "}"));
};

export const imageGqlCopy = (name, [hash, width]) => {
  const size = copyWidths(width).filter(one => one <= WIDEST).at(-1) ?? Math.min(...copyWidths(width));
  return fs.readFileSync(path.join(CLIENT, ".cache", copyPath(name, hash, size)));
};
