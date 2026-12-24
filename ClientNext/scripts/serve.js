// Serves out/ the way S3 + CloudFront serve the site: the path of the request is lowercased and then
// must match a file exactly, capitals included (Windows alone would forgive them); "/downloads.aspx" and
// "/downloads.aspx/" both answer with downloads.aspx/index.html; an unknown address answers 404 with 404.html;
// text, code and SVG go compressed, as CloudFront sends them, so that weights can be compared.
const http = require("http");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const root = path.resolve(__dirname, "../out");
const port = Number(process.argv[2]) || 3101;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".ico": "image/x-icon",
  ".mp3": "audio/mpeg", ".wav": "audio/wav", ".mp4": "video/mp4", ".webm": "video/webm",
  ".pdf": "application/pdf", ".zip": "application/zip",
};

// The file with exactly this name, or null
const exact = file => {
  if (file !== root && !file.startsWith(root + path.sep)) return null;
  const stat = fs.statSync(file, { throwIfNoEntry: false });
  return stat && stat.isFile() && fs.realpathSync.native(file).slice(-file.length + root.length) === file.slice(root.length) ? file : null;
};
const find = address => {
  let decoded;
  try { decoded = decodeURIComponent(address).toLowerCase(); } catch (error) { return null; }
  const file = path.join(root, decoded);
  return exact(file) || exact(path.join(file, "index.html"));
};

if (!fs.existsSync(root)) {
  console.error("serve: there is no out/, run `npm run build` first");
  process.exit(1);
}
http
  .createServer((request, response) => {
    const file = find(request.url.split("?")[0]);
    const answer = file || exact(path.join(root, "404.html"));
    if (!answer) { response.writeHead(404); response.end("not found"); return; }
    const { size } = fs.statSync(answer);
    const headers = { "Content-Type": types[path.extname(answer)] || "application/octet-stream", "Accept-Ranges": "bytes" };
    // A browser asks for sound and video in parts
    const range = file && /^bytes=(\d+)-(\d*)$/.exec(request.headers.range || "");
    if (range && Number(range[1]) < size) {
      const start = Number(range[1]);
      const end = Math.min(range[2] ? Number(range[2]) : size - 1, size - 1);
      response.writeHead(206, { ...headers, "Content-Length": end - start + 1, "Content-Range": `bytes ${start}-${end}/${size}` });
      fs.createReadStream(answer, { start, end }).pipe(response);
      return;
    }
    if (/text|json|xml/.test(headers["Content-Type"]) && /gzip/.test(request.headers["accept-encoding"] || "")) {
      response.writeHead(file ? 200 : 404, { "Content-Type": headers["Content-Type"], "Content-Encoding": "gzip", Vary: "Accept-Encoding" });
      if (request.method === "HEAD") { response.end(); return; }
      fs.createReadStream(answer).pipe(zlib.createGzip()).pipe(response);
      return;
    }
    response.writeHead(file ? 200 : 404, { ...headers, "Content-Length": size });
    if (request.method === "HEAD") { response.end(); return; }
    fs.createReadStream(answer).pipe(response);
  })
  .listen(port, () => console.log("out/ is served at http://localhost:" + port));
