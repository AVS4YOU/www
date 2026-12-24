// Fails when a file in out/ has a capital letter in its path. The site lowercases the path of a request
// before it looks the file up in S3, where names are case-sensitive, so such a file never opens (403).
const fs = require("fs");
const path = require("path");

const out = path.resolve(__dirname, "../out");
// Files of Client/static that have capital letters today. They do not open on the site either; give a
// new file a lower-case name instead of adding it here.
const ALLOWED = ["pads/en/Paths.docx", "pads/icons/Thumbs.db", "pads/screenshots/Thumbs.db"];

const files = fs.readdirSync(out, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => path.relative(out, path.join(entry.parentPath, entry.name)).replace(/\\/g, "/"));
const wrong = files.filter(file => file !== file.toLowerCase() && !ALLOWED.includes(file));

if (wrong.length) {
  console.error(`output: ${wrong.length} of ${files.length} files have a capital letter in their path and would not open on the site:\n  ` + wrong.join("\n  "));
  process.exit(1);
}
console.log("output: OK,", files.length, "files, no capital letters in their paths");
