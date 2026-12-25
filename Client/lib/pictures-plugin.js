// Puts the copies made by scripts/build-pictures.js next to the files of webpack, in static/pictures/:
// `next dev` serves that folder and `next build` copies it to out/_next/static/.
const fs = require("fs");
const path = require("path");

class PicturesPlugin {
  constructor(root) {
    this.root = root;
  }

  apply(compiler) {
    let done = false;
    compiler.hooks.afterEmit.tap("PicturesPlugin", () => {
      if (done) return;
      done = true;
      const target = path.join(compiler.outputPath, "static");
      JSON.parse(fs.readFileSync(path.join(this.root, "generated/pictures.json"), "utf8")).forEach(file => {
        const to = path.join(target, file);
        if (fs.existsSync(to)) return;
        fs.mkdirSync(path.dirname(to), { recursive: true });
        fs.copyFileSync(path.join(this.root, ".cache", file), to);
      });
    });
  }
}

module.exports = PicturesPlugin;
