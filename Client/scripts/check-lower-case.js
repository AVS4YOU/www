// Fails when a file in out/ has a capital letter in its path. The site lowercases the path of a request
// before it looks the file up in S3, where names are case-sensitive, so such a file never opens (403).
// There are no exceptions: give a file a lower-case name.
const fs = require("fs");
const path = require("path");

const out = path.resolve(__dirname, "../out");
const files = fs.readdirSync(out, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => path.relative(out, path.join(entry.parentPath, entry.name)).replace(/\\/g, "/"));
const wrong = files.filter(file => file !== file.toLowerCase());

if (wrong.length) {
  console.error(`output: ${wrong.length} of ${files.length} files have a capital letter in their path and would not open on the site:\n  ` + wrong.join("\n  "));
  process.exit(1);
}
console.log("output: OK,", files.length, "files, no capital letters in their paths");
