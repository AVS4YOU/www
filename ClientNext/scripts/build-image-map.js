// ImageGQL finds a picture by its file name among all of Client/src/images (the first file with
// that name wins, as in Gatsby). Some names are in the code, some come from the texts of a locale
// ("slider video editor jpg" has its own picture per language). This script collects every picture
// name that the code or a locale file mentions and writes generated/image-map.js, which gives the
// address and the size of each, so that the stand-in for ImageGQL can look a picture up by name.
const fs = require("fs");
const path = require("path");
const { imageSize } = require("next/dist/compiled/image-size");

const client = path.resolve(__dirname, "../../Client");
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

const names = [...mentioned].sort();
const out = path.resolve(__dirname, "../generated/image-map.js");
const fileOf = name => byName.get(name)[0];
const imports = names.map((name, index) =>
  `import i${index} from ${JSON.stringify(path.relative(path.dirname(out), fileOf(name)).replace(/\\/g, "/"))};`);
const entries = names.map((name, index) => {
  const { width, height } = imageSize(fs.readFileSync(fileOf(name)));
  return `  ${JSON.stringify(name)}: [i${index}, ${width}, ${height}],`;
});
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `// Written by scripts/build-image-map.js: name: [address, width, height]\n${imports.join("\n")}\n\nexport default {\n${entries.join("\n")}\n};\n`);

const bytes = names.reduce((sum, name) => sum + fs.statSync(fileOf(name)).size, 0);
console.log("images:", names.length, "names for ImageGQL,", Math.round(bytes / 1048576) + " MB");
names.filter(name => {
  const [first, ...others] = byName.get(name).map(file => fs.readFileSync(file));
  return others.some(other => !other.equals(first));
}).forEach(name => console.warn(`images: ${name} is the name of different pictures, the first is used: ` +
  byName.get(name).map(file => path.relative(client, file).replace(/\\/g, "/")).join(", ")));
