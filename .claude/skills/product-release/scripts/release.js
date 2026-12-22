#!/usr/bin/env node
// Writes a product release into Client/static/products-info.js and the pads files
// Client/static/pads/{en,de}/*.xml: version, release date and installer sizes, without
// reformatting the files. Sizes are the byte sizes of the installers on the download server
// (HTTP HEAD, Content-Length), or from a JSON file. Plain Node, no dependencies, Node 12 to 24.
//
//   node release.js --version 26.1.2.8 --date 21.12.2026 [--dry-run]
//   node release.js ... --xp-version 26.0.3.6 --xp-date 03.11.2026   also the Windows XP / Vista installers
//   node release.js ... --products VideoEditor,AudioEditor             only these products (default: all)
//   node release.js ... --sizes sizes.json      {"AVSVideoEditor_x64.exe": 240625992, ...} instead of the server
//   node release.js ... --client <path to Client>  (default: the repository that holds this script)

"use strict";
const fs = require("fs");
const path = require("path");
const https = require("https");
const http = require("http");

// products-info.js object -> installer name on the download server. InstallPack has no version.
const PRODUCTS = {
  VideoEditor: "AVSVideoEditor",
  VideoReMaker: "AVSVideoReMaker",
  VideoConverter: "AVSVideoConverter",
  MediaPlayer: "AVSMediaPlayer",
  AudioEditor: "AVSAudioEditor",
  AudioConverter: "AVSAudioConverter",
  AVSImageConverter: "AVSImageConverter",
  InstallPack: "AVSInstallPack",
};

function fail(message) {
  console.error("ERROR: " + message);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { dryRun: false };
  const valued = ["--version", "--date", "--xp-version", "--xp-date", "--products", "--sizes", "--client"];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") args.dryRun = true;
    else if (valued.indexOf(a) >= 0) {
      if (i + 1 >= argv.length) fail(a + " needs a value");
      args[a.slice(2).replace(/-(\w)/g, (m, c) => c.toUpperCase())] = argv[++i];
    } else fail("unknown argument " + a + " (see the header of this script)");
  }
  return args;
}

function parseDate(text, name) {
  const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(text || "");
  if (!m) fail(name + " must be DD.MM.YYYY, e.g. 21.12.2026");
  const dd = ("0" + m[1]).slice(-2);
  const mm = ("0" + m[2]).slice(-2);
  if (+dd < 1 || +dd > 31 || +mm < 1 || +mm > 12) fail(name + " " + text + " is not a date");
  return { dd, mm, yyyy: m[3] };
}

const mb = (bytes) => (bytes / 1048576).toFixed(2);
const kb = (bytes) => String(Math.round(bytes / 1024));

// HEAD request, following redirects; resolves { bytes, modified } or rejects.
function head(url, hops) {
  return new Promise((resolve, reject) => {
    const lib = url.indexOf("https:") === 0 ? https : http;
    const req = lib.request(url, { method: "HEAD", timeout: 30000 }, (res) => {
      res.resume();
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && (hops || 0) < 5) {
        resolve(head(new URL(res.headers.location, url).toString(), (hops || 0) + 1));
      } else if (res.statusCode !== 200) {
        reject(new Error(url + " answered " + res.statusCode));
      } else if (!res.headers["content-length"]) {
        reject(new Error(url + " sent no Content-Length"));
      } else {
        resolve({ bytes: +res.headers["content-length"], modified: res.headers["last-modified"] || "" });
      }
    });
    req.on("timeout", () => req.destroy(new Error(url + " timed out")));
    req.on("error", reject);
    req.end();
  });
}

// Replaces `field: "..."` inside the `let Name = {...};` block of products-info.js.
function setField(text, name, field, value) {
  const block = new RegExp("(let " + name + " = \\{)([\\s\\S]*?)(\\n\\};)").exec(text);
  if (!block) fail("products-info.js has no `let " + name + " = {` block");
  const re = new RegExp("(\\n\\s*" + field + ': ")([^"]*)(")');
  const inner = block[2];
  if (!re.test(inner)) fail("products-info.js: " + name + " has no field " + field);
  const old = re.exec(inner)[2];
  const updated = inner.replace(re, "$1" + value + "$3");
  return { text: text.slice(0, block.index) + block[1] + updated + block[3] + text.slice(block.index + block[0].length), old };
}

// Replaces <Tag>...</Tag>, which must occur exactly once in a pads file.
function setTag(text, file, tag, value) {
  const re = new RegExp("<" + tag + ">[^<]*</" + tag + ">", "g");
  const count = (text.match(re) || []).length;
  if (count !== 1) fail(file + ": <" + tag + "> occurs " + count + " times, expected once");
  return text.replace(re, "<" + tag + ">" + value + "</" + tag + ">");
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!/^\d+\.\d+\.\d+\.\d+$/.test(args.version || "")) fail("--version must look like 26.1.2.8");
  const date = parseDate(args.date, "--date");
  const xp = args.xpVersion || args.xpDate;
  if (xp && !/^\d+\.\d+\.\d+\.\d+$/.test(args.xpVersion || "")) fail("--xp-version must look like 26.0.3.6");
  const xpDate = xp ? parseDate(args.xpDate, "--xp-date") : null;

  const client = args.client ? path.resolve(args.client) : path.resolve(__dirname, "..", "..", "..", "..", "Client");
  const infoFile = path.join(client, "static", "products-info.js");
  const linksFile = path.join(client, "src", "components", "download-links", "index.js");
  if (!fs.existsSync(infoFile)) fail("no " + infoFile + " (pass --client <path to Client>)");
  const distr = /DISTR_URL = "([^"]+)"/.exec(fs.readFileSync(linksFile, "utf8"));
  if (!distr) fail(linksFile + " has no DISTR_URL");
  const DISTR_URL = distr[1];

  let info = fs.readFileSync(infoFile, "utf8");
  const declared = [];
  info.replace(/^let (\w+) = \{/gm, (m, name) => declared.push(name));
  declared.forEach((n) => {
    if (!PRODUCTS[n]) fail("products-info.js has `let " + n + "` that this script does not know: add it to PRODUCTS in " + __filename);
  });
  let names = declared;
  if (args.products) {
    names = args.products.split(",").map((s) => s.trim());
    names.forEach((n) => {
      if (declared.indexOf(n) < 0) fail("--products: " + n + " is not in products-info.js (" + declared.join(", ") + ")");
    });
  }

  // Pads files whose download link is an x64 installer of a product being released.
  const padsDocs = [];
  ["en", "de"].forEach((lang) => {
    const dir = path.join(client, "static", "pads", lang);
    fs.readdirSync(dir).filter((f) => /\.xml$/.test(f)).forEach((f) => {
      const file = path.join(dir, f);
      const text = fs.readFileSync(file, "utf8");
      const m = /<Primary_Download_URL>[^<]*\/(AVS\w+)_x64\.exe<\/Primary_Download_URL>/.exec(text);
      if (!m) return; // a discontinued product with an old link: not part of releases
      const product = Object.keys(PRODUCTS).filter((n) => PRODUCTS[n] === m[1])[0];
      if (!product) fail(file + " links to " + m[1] + "_x64.exe, which is not in products-info.js");
      if (names.indexOf(product) >= 0) padsDocs.push({ file, text, product, rel: lang + "/" + f });
    });
  });

  const files = [];
  names.forEach((n) => {
    files.push(PRODUCTS[n] + "_x64.exe", PRODUCTS[n] + "_x86.exe");
    if (xp) files.push(PRODUCTS[n] + ".exe");
  });

  const given = args.sizes ? JSON.parse(fs.readFileSync(path.resolve(args.sizes), "utf8").replace(/^\uFEFF/, "")) : null;
  const lookups = files.map((f) => {
    if (given) {
      if (typeof given[f] !== "number") return Promise.reject(new Error(args.sizes + " has no byte size for " + f));
      return Promise.resolve({ bytes: given[f], modified: "" });
    }
    return head(DISTR_URL + f);
  });

  return Promise.all(lookups).then((results) => {
    const size = {};
    files.forEach((f, i) => (size[f] = results[i]));
    const warnings = [];
    const rows = [];

    names.forEach((n) => {
      const base = PRODUCTS[n];
      const x64 = size[base + "_x64.exe"].bytes;
      const x86 = size[base + "_x86.exe"].bytes;
      const set = (field, value) => {
        const r = setField(info, n, field, value);
        info = r.text;
        return r.old;
      };
      const oldSize = set("size", mb(x64));
      set("size64", mb(x64));
      set("size32", mb(x86));
      if (oldSize === mb(x64)) warnings.push(n + ": the x64 size did not change (" + oldSize + " MB); is the new installer on the server yet?");
      if (n !== "InstallPack") {
        set("version", args.version);
        set("releaseDD", date.dd);
        set("releaseMM", date.mm);
        set("releaseYYYY", date.yyyy);
      }
      if (xp) {
        set("sizeXP", mb(size[base + ".exe"].bytes));
        set("versionXP", args.xpVersion);
        if (n !== "InstallPack") {
          set("releaseXPDD", xpDate.dd);
          set("releaseXPMM", xpDate.mm);
          set("releaseXPYYYY", xpDate.yyyy);
        }
      }
      const modified = size[base + "_x64.exe"].modified;
      if (modified) {
        const d = new Date(modified);
        const day = ("0" + d.getUTCDate()).slice(-2) + "." + ("0" + (d.getUTCMonth() + 1)).slice(-2) + "." + d.getUTCFullYear();
        if (day !== date.dd + "." + date.mm + "." + date.yyyy) warnings.push(base + "_x64.exe on the server is from " + day + ", the release date is " + args.date);
      }
      rows.push([n, mb(x64), mb(x86), xp ? mb(size[base + ".exe"].bytes) : "-", modified || "-"]);
    });

    // The example in the comment above shortVersion() follows the version of a full release.
    if (names.length === declared.length) info = info.replace(/^(\/\/ ")\d+\.\d+\.\d+\.\d+(" -> ")\d+\.\d+(")/m,
      "$1" + args.version + "$2" + args.version.split(".").slice(0, 2).join(".") + "$3");

    padsDocs.forEach((p) => {
      const x64 = size[PRODUCTS[p.product] + "_x64.exe"].bytes;
      let t = p.text;
      t = setTag(t, p.rel, "File_Size_Bytes", String(x64));
      t = setTag(t, p.rel, "File_Size_K", kb(x64));
      t = setTag(t, p.rel, "File_Size_MB", mb(x64));
      t = setTag(t, p.rel, "Program_Version", args.version);
      t = setTag(t, p.rel, "Program_Release_Month", date.mm);
      t = setTag(t, p.rel, "Program_Release_Day", date.dd);
      t = setTag(t, p.rel, "Program_Release_Year", date.yyyy);
      p.out = t;
    });

    console.log("product            x64 MB    x86 MB    XP MB     x64 file on server");
    rows.forEach((r) => console.log((r[0] + "                  ").slice(0, 18) + " " + (r[1] + "        ").slice(0, 9) + " " + (r[2] + "        ").slice(0, 9) + " " + (r[3] + "        ").slice(0, 9) + " " + r[4]));
    warnings.forEach((w) => console.log("WARNING: " + w));

    const infoChanged = info !== fs.readFileSync(infoFile, "utf8");
    const padsChanged = padsDocs.filter((p) => p.out !== p.text);
    console.log("\nFiles: " + (infoChanged ? "static/products-info.js, " : "") + padsChanged.length + " pads files (" + padsChanged.map((p) => p.rel).join(", ") + ")");
    if (args.dryRun) {
      console.log("Dry run: nothing written.");
    } else {
      if (infoChanged) fs.writeFileSync(infoFile, info, "utf8");
      padsChanged.forEach((p) => fs.writeFileSync(p.file, p.out, "utf8"));
      console.log("Written.");
    }
    const all = names.length === declared.length;
    console.log("\nChangelog lines (Client/Changelog.md, under ### New):");
    console.log("* Changed products info: version " + args.version + ", date " + date.dd + "." + date.mm + "." + date.yyyy +
      " and sizes of the `_x64` / `_x86` installers" + (names.indexOf("InstallPack") >= 0 ? " and the installation package" : "") +
      (all ? "" : " (" + names.filter((n) => n !== "InstallPack").join(", ") + ")"));
    if (xp) console.log("* Windows XP / Vista installers: version " + args.xpVersion + ", date " + xpDate.dd + "." + xpDate.mm + "." + xpDate.yyyy + " and sizes");
    console.log("* Updated pads files (version, date, file size)");
  });
}

Promise.resolve().then(main).catch((e) => fail(e.message));
