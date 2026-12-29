// Turns PNG and JPG pictures of src/images into WebP before they are added to the repository:
//   npm run webp -- src/images/<page>/pic.png src/images/<page>/photo.jpg
// It writes pic.webp next to pic.png and removes pic.png. A picture is written with quality 80 or, for a PNG,
// without losses, whichever is smaller; screenshots with few colours are often smaller without losses. A picture
// that WebP does not make smaller stays as it is.
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const QUALITY = 80;

// The WebP file for a source, or null when the source is already smaller
const toWebp = async (source, isPng) => {
  // smartSubsample keeps the colours of small icons and thin coloured lines, which plain WebP makes pale
  const copies = [await sharp(source).rotate().webp({ quality: QUALITY, smartSubsample: true, effort: 6 }).toBuffer()];
  if (isPng) copies.push(await sharp(source).rotate().webp({ lossless: true }).toBuffer());
  const smallest = copies.reduce((a, b) => (b.length < a.length ? b : a));
  return smallest.length < source.length ? smallest : null;
};

module.exports = { toWebp };

if (require.main === module) {
  (async () => {
    const files = process.argv.slice(2);
    if (!files.length) throw new Error("Name the pictures: npm run webp -- src/images/<page>/pic.png");
    for (const file of files) {
      if (!/\.(png|jpe?g)$/i.test(file)) throw new Error(`${file}: not a PNG or JPG file`);
      const target = file.replace(/\.\w+$/, ".webp");
      if (fs.existsSync(target)) throw new Error(`${target} exists already: rename one of the pictures`);
      const source = fs.readFileSync(file);
      const webp = await toWebp(source, path.extname(file).toLowerCase() === ".png");
      const kb = bytes => Math.ceil(bytes / 1024) + " KB";
      if (!webp) {
        console.log(`${file}: stays, WebP is not smaller (${kb(source.length)})`);
        continue;
      }
      fs.writeFileSync(target, webp);
      fs.unlinkSync(file);
      console.log(`${target}: ${kb(source.length)} -> ${kb(webp.length)}`);
    }
  })().catch(error => {
    console.error(error.message);
    process.exit(1);
  });
}
