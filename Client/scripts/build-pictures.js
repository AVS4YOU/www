// ImageGQL finds a picture by its file name among all of src/images (the first file with
// that name wins). Some names are in the code, some come from the texts of a locale
// ("slider video editor jpg" has its own picture per language). This script collects every picture name
// that the code or a locale file mentions and writes generated/pictures.js: the address, width and height of
// each, where ImageGQL looks it up. The pictures themselves are imported there and go into the build as they are.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const client = path.resolve(__dirname, "..");
const generated = path.resolve(__dirname, "../generated");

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
    // imageName="support-header.webp", { nameSlide: "4.webp" }, "slider video editor jpg": "de_slider.webp"
    (text.match(/(["'`])[\w@. -]+\.(png|jpe?g|webp)\1/gi) || []).forEach(found => add(found.slice(1, -1)));
    // downloads.aspx.js: image: "box-video-editor", shown as `${product.image}.webp`
    if (!/\.json$/.test(file)) (text.match(/image:\s*"[\w-]+"/g) || []).forEach(found => add(found.replace(/image:\s*"|"/g, "") + ".webp"));
  });

(async () => {
  const names = [...mentioned].sort();
  const sizes = await Promise.all(names.map(name => sharp(byName.get(name)[0]).metadata()));
  const address = name => "../" + path.relative(client, byName.get(name)[0]).replace(/\\/g, "/");

  fs.mkdirSync(generated, { recursive: true });
  fs.writeFileSync(path.join(generated, "pictures.js"), "// Written by scripts/build-pictures.js: name: [address, width, height]\n" +
    names.map((name, i) => `import p${i} from ${JSON.stringify(address(name))};`).join("\n") + "\n\nexport default {\n" +
    names.map((name, i) => `  ${JSON.stringify(name)}: [p${i}, ${sizes[i].width}, ${sizes[i].height}],`).join("\n") + "\n};\n");

  console.log(`pictures: ${names.length} names for ImageGQL`);
  names.filter(name => {
    const [first, ...others] = byName.get(name).map(file => fs.readFileSync(file));
    return others.some(other => !other.equals(first));
  }).forEach(name => console.warn(`pictures: ${name} is the name of different pictures, the first is used: ` +
    byName.get(name).map(file => path.relative(client, file).replace(/\\/g, "/")).join(", ")));
})().catch(error => {
  console.error(error);
  process.exit(1);
});
