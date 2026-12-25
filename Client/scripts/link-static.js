// public/ is the folder that Next serves at the site root in `dev` and copies to out/ in `build`.
// The files live in static/, so public/ is a link to it and nothing is copied.
const fs = require("fs");
const path = require("path");

const target = path.resolve(__dirname, "../static");
const link = path.resolve(__dirname, "../public");
const found = fs.lstatSync(link, { throwIfNoEntry: false });

if (found && !found.isSymbolicLink()) {
  console.error("static: Client/public must be a link to Client/static, but it is a real folder. Delete it: it is most likely the output of the old Gatsby build. If you have put a file there yourself, move it to static/ first.");
  process.exit(1);
}
if (!found || path.resolve(path.dirname(link), fs.readlinkSync(link)) !== target) {
  if (found) fs.unlinkSync(link);
  // "junction" needs no administrator rights on Windows; other systems ignore the word
  fs.symlinkSync(target, link, "junction");
}
console.log("static: public/ -> static/");
