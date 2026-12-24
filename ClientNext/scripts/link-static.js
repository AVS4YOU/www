// public/ is the folder that Next serves at the site root in `dev` and copies to out/ in `build`.
// Client/static has that role in Gatsby, so public/ is a link to it and the files are not copied.
const fs = require("fs");
const path = require("path");

const target = path.resolve(__dirname, "../../Client/static");
const link = path.resolve(__dirname, "../public");
const found = fs.lstatSync(link, { throwIfNoEntry: false });

if (found && !found.isSymbolicLink()) {
  console.error("static: public/ must be a link to Client/static, but it is a real folder. Move its files to Client/static and delete it.");
  process.exit(1);
}
if (!found || path.resolve(path.dirname(link), fs.readlinkSync(link)) !== target) {
  if (found) fs.unlinkSync(link);
  // "junction" needs no administrator rights on Windows; other systems ignore the word
  fs.symlinkSync(target, link, "junction");
}
console.log("static: public/ -> ../Client/static");
