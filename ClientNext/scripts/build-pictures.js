// ImageGQL finds a picture by its file name among all of Client/src/images (the first file with
// that name wins, as in Gatsby). Some names are in the code, some come from the texts of a locale
// ("slider video editor jpg" has its own picture per language). This script collects every picture name
// that the code or a locale file mentions and
//  - writes generated/pictures.js, the hash and size of each, where the stand-in for ImageGQL looks it up;
//  - makes the smaller copies of each (lib/picture-sizes.js) in .cache/pictures/. A copy that is there
//    already is not made again: the hash in its path covers the source file and the settings below;
//  - writes generated/pictures.json, the list of the copies, for the plugin that puts them into the build.
const fs = require("fs");
const path = require("path");
const os = require("os");
const { createHash } = require("crypto");
const { spawnSync } = require("child_process");
const sharp = require("sharp");
const { copyWidths, copyPath } = require("../lib/picture-sizes");

// sharp works in the threads of Node, 4 unless a variable says otherwise before Node starts
const threads = Math.min(os.availableParallelism(), 16);
if (!process.env.UV_THREADPOOL_SIZE) {
  process.exit(spawnSync(process.execPath, [__filename], { stdio: "inherit", env: { ...process.env, UV_THREADPOOL_SIZE: threads } }).status ?? 1);
}

const client = path.resolve(__dirname, "../../Client");
const generated = path.resolve(__dirname, "../generated");
const cache = path.resolve(__dirname, "../.cache");

// Change this when the way the copies are made changes: all of them are then made again
const SETTINGS = "1";
const QUALITY = 90;
// PNG: 256 colours take a third of the size. They are used when the picture stays this close to the
// original (PSNR, dB); else it keeps all colours. Gatsby decides the same way, with pngquant.
const MIN_PNG_LIKENESS = 36.5;

const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
  entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);

// name -> all files with that name, in the order of the folders
const byName = new Map();
walk(path.join(client, "src/images"))
  .filter(file => /\.(png|jpe?g|webp)$/i.test(file))
  .sort()
  .forEach(file => byName.set(path.basename(file), [...(byName.get(path.basename(file)) || []), file]));

const mentioned = new Set();
const add = name => { if (byName.has(name)) mentioned.add(name); };
walk(path.join(client, "src"))
  .filter(file => /\.(jsx?|json)$/.test(file) && !file.includes(path.join("src", "images")))
  .forEach(file => {
    const text = fs.readFileSync(file, "utf8");
    // a string that is nothing but a file name, in the code or in the texts of a locale:
    // imageName="support-header.jpg", { nameSlide: "4.webp" }, "slider video editor jpg": "de_slider.jpg"
    (text.match(/(["'`])[\w@. -]+\.(png|jpe?g|webp)\1/gi) || []).forEach(found => add(found.slice(1, -1)));
    // downloads.aspx.js: image: "box-video-editor", shown as `${product.image}.png`
    if (!/\.json$/.test(file)) (text.match(/image:\s*"[\w-]+"/g) || []).forEach(found => add(found.replace(/image:\s*"|"/g, "") + ".png"));
  });

const likeness = (a, b) => {
  let sum = 0;
  for (let i = 0; i < a.length; i += 4) {
    const alphaA = a[i + 3] / 255;
    const alphaB = b[i + 3] / 255;
    for (let channel = 0; channel < 3; channel++) sum += (a[i + channel] * alphaA - b[i + channel] * alphaB) ** 2;
    sum += (a[i + 3] - b[i + 3]) ** 2;
  }
  return 10 * Math.log10(65025 / (sum / a.length + 1e-6));
};

const smallerPng = async resized => {
  const { data, info } = await resized.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const picture = () => sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
  const fewColours = await picture().png({ palette: true, quality: 100, compressionLevel: 9 }).toBuffer();
  const close = likeness(data, await sharp(fewColours).ensureAlpha().raw().toBuffer()) >= MIN_PNG_LIKENESS;
  return close ? fewColours : picture().png({ compressionLevel: 9 }).toBuffer();
};

const makeCopy = async ({ source, sourceWidth, width, target }) => {
  const resized = sharp(source).rotate().resize(width);
  const type = path.extname(target);
  let copy = await (type === ".png" ? smallerPng(resized)
    : type === ".webp" ? resized.webp({ quality: QUALITY }).toBuffer()
    : resized.jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer());
  // The copy in full size must not weigh more than the source itself
  if (width === sourceWidth && copy.length > source.length) copy = source;
  fs.mkdirSync(path.dirname(target), { recursive: true });
  // Written under another name first: a build that is stopped half-way leaves no broken file behind
  fs.writeFileSync(target + ".tmp", copy);
  fs.renameSync(target + ".tmp", target);
};

const run = async (tasks, limit) => {
  let next = 0;
  await Promise.all(Array.from({ length: limit }, async () => { while (next < tasks.length) await tasks[next++](); }));
};

(async () => {
  const started = Date.now();
  const names = [...mentioned].sort();
  const entries = [];
  const copies = [];
  const missing = [];
  await run(names.map(name => async () => {
    const source = fs.readFileSync(byName.get(name)[0]);
    const { width, height } = await sharp(source).metadata();
    const hash = createHash("sha256").update(`${SETTINGS} ${QUALITY} ${MIN_PNG_LIKENESS} ${name}\n`).update(source).digest("hex").slice(0, 10);
    entries.push([name, hash, width, height]);
    copyWidths(width).forEach(copyWidth => {
      const file = copyPath(name, hash, copyWidth);
      const target = path.join(cache, file);
      copies.push(file);
      if (!fs.existsSync(target)) missing.push(() => makeCopy({ source, sourceWidth: width, width: copyWidth, target }));
    });
  }), threads);

  // One picture per thread, a few at a time: the full-size ones take much memory
  sharp.concurrency(1);
  await run(missing, threads);

  fs.mkdirSync(generated, { recursive: true });
  entries.sort((a, b) => (a[0] < b[0] ? -1 : 1));
  fs.writeFileSync(path.join(generated, "pictures.js"), "// Written by scripts/build-pictures.js: name: [hash, width, height] of the source\nexport default {\n" +
    entries.map(([name, ...rest]) => `  ${JSON.stringify(name)}: ${JSON.stringify(rest)},`).join("\n") + "\n};\n");
  fs.writeFileSync(path.join(generated, "pictures.json"), JSON.stringify(copies.sort(), null, 1));

  const bytes = copies.reduce((sum, file) => sum + fs.statSync(path.join(cache, file)).size, 0);
  console.log(`pictures: ${names.length} names for ImageGQL, ${copies.length} copies, ${Math.round(bytes / 1048576)} MB; ` +
    `${missing.length} made now, ${((Date.now() - started) / 1000).toFixed(1)} s`);
  names.filter(name => {
    const [first, ...others] = byName.get(name).map(file => fs.readFileSync(file));
    return others.some(other => !other.equals(first));
  }).forEach(name => console.warn(`pictures: ${name} is the name of different pictures, the first is used: ` +
    byName.get(name).map(file => path.relative(client, file).replace(/\\/g, "/")).join(", ")));
})().catch(error => {
  console.error(error);
  process.exit(1);
});
