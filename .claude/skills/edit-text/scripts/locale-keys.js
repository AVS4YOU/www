#!/usr/bin/env node
// Read and change keys of the 12 locale files Client/src/locales/<locale>/common.json
// without reformatting them: only the lines of the changed keys change.
// Plain Node, no dependencies, runs on Node 12 to 24.
//
//   node locale-keys.js show <key> [<key> ...]      value of each key in every locale, and the code that uses it
//   node locale-keys.js find "<text>" [--locale en]  keys whose value contains the text (case-insensitive)
//   node locale-keys.js write <values.json> [--after <key>] [--dry-run]
//
// values.json (UTF-8) maps each key to its value per locale:
//   { "dwn_image_software": { "en": "Image software", "de": "Bildsoftware", ... } }
// `write` replaces the value of a key that exists in a locale file, and inserts a key that is
// missing right after the --after key (the keys of values.json in their order). If the --after
// key is missing in a locale, the key is inserted after the nearest key that precedes it in `en`
// and exists there. A locale not named for a key is left alone.
// Options: --client <path to the Client folder> (default: the repository that holds this script).

"use strict";
const fs = require("fs");
const path = require("path");

const LINE = /^(\s*)("(?:[^"\\]|\\.)*")(\s*:\s*)("(?:[^"\\]|\\.)*")(\s*,?)(\s*)$/;

function fail(message) {
  console.error("ERROR: " + message);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { _: [], dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") args.dryRun = true;
    else if (a === "--after" || a === "--locale" || a === "--client") {
      if (i + 1 >= argv.length) fail(a + " needs a value");
      args[a.slice(2)] = argv[++i];
    } else if (a.indexOf("--") === 0) fail("unknown option " + a);
    else args._.push(a);
  }
  return args;
}

function clientDir(args) {
  const dir = args.client
    ? path.resolve(args.client)
    : path.resolve(__dirname, "..", "..", "..", "..", "Client");
  if (!fs.existsSync(path.join(dir, "src", "locales", "en", "common.json"))) {
    fail("no src/locales/en/common.json under " + dir + " (pass --client <path to Client>)");
  }
  return dir;
}

function localesOf(dir) {
  const root = path.join(dir, "src", "locales");
  const list = fs.readdirSync(root).filter((l) => fs.existsSync(path.join(root, l, "common.json")));
  // en first, the rest in alphabetical order
  return ["en"].concat(list.filter((l) => l !== "en").sort());
}

// A locale file as lines; each key line knows its key and raw parts.
function load(dir, locale) {
  const file = path.join(dir, "src", "locales", locale, "common.json");
  const text = fs.readFileSync(file, "utf8");
  try {
    JSON.parse(text);
  } catch (e) {
    fail(file + " is not valid JSON before the change: " + e.message);
  }
  const eol = text.indexOf("\r\n") >= 0 ? "\r\n" : "\n";
  const lines = text.split(/\r?\n/);
  const keys = {};
  const order = [];
  const duplicates = {};
  lines.forEach((line, i) => {
    const m = LINE.exec(line);
    if (!m) return;
    const key = JSON.parse(m[2]);
    if (keys[key] !== undefined) {
      duplicates[key] = (duplicates[key] || [keys[key] + 1]).concat(i + 1);
      return;
    }
    keys[key] = i;
    order.push(key);
  });
  return { file, text, eol, lines, keys, order, duplicates };
}

// A key written twice in a file: JSON.parse keeps the last value, so editing one line is a trap.
function refuseDuplicate(doc, key) {
  if (doc.duplicates[key]) {
    fail(doc.file + ": key " + JSON.stringify(key) + " occurs more than once (lines " + doc.duplicates[key].join(", ") +
      "); remove the duplicate first (.claude/rules/translations.md)");
  }
}

function valueAt(doc, key) {
  const i = doc.keys[key];
  if (i === undefined) return undefined;
  return JSON.parse(LINE.exec(doc.lines[i])[4]);
}

// Files of src (not images) whose text names the key in quotes.
function usages(dir, keys) {
  const found = {};
  keys.forEach((k) => (found[k] = []));
  const walk = (d) => {
    fs.readdirSync(d).forEach((name) => {
      const p = path.join(d, name);
      if (fs.statSync(p).isDirectory()) {
        if (name !== "images" && name !== "locales") walk(p);
      } else if (/\.(js|jsx)$/.test(name)) {
        const lines = fs.readFileSync(p, "utf8").split(/\r?\n/);
        lines.forEach((line, i) => {
          keys.forEach((k) => {
            if (line.indexOf('"' + k + '"') >= 0 || line.indexOf("'" + k + "'") >= 0 || line.indexOf("`" + k + "`") >= 0) {
              found[k].push(path.relative(dir, p).replace(/\\/g, "/") + ":" + (i + 1));
            }
          });
        });
      }
    });
  };
  walk(path.join(dir, "src"));
  return found;
}

function show(dir, keys) {
  if (!keys.length) fail("show needs at least one key");
  const docs = {};
  localesOf(dir).forEach((l) => (docs[l] = load(dir, l)));
  const used = usages(dir, keys);
  keys.forEach((key) => {
    console.log("== " + JSON.stringify(key));
    Object.keys(docs).forEach((l) => {
      const v = valueAt(docs[l], key);
      const line = docs[l].keys[key];
      console.log("  " + l + (v === undefined ? "  MISSING" : " (line " + (line + 1) + "): " + JSON.stringify(v)));
    });
    console.log("  used in: " + (used[key].length ? used[key].join(", ") : "nothing found in src (it may be built from parts, e.g. `advent26Day${day}Text`)"));
  });
}

function find(dir, text, locale) {
  if (!text) fail('find needs a text: find "Download now"');
  const doc = load(dir, locale || "en");
  const needle = text.toLowerCase();
  const hits = doc.order.filter((k) => {
    const v = valueAt(doc, k);
    return v.toLowerCase().indexOf(needle) >= 0 || k.toLowerCase().indexOf(needle) >= 0;
  });
  if (!hits.length) {
    console.log("No key or " + (locale || "en") + " value contains " + JSON.stringify(text) +
      ". The text may be written in the code itself: grep -rn in Client/src.");
    return;
  }
  const used = usages(dir, hits);
  hits.forEach((k) => {
    console.log(JSON.stringify(k) + ": " + JSON.stringify(valueAt(doc, k)));
    console.log("    used in: " + (used[k].length ? used[k].join(", ") : "nothing found in src"));
  });
}

// <0>...</0>, <br/> and {{name}} of a value, sorted, to compare a translation with en.
function markup(value) {
  const tags = value.match(/<\/?\d+>|<br\s*\/?>|\{\{[^}]+\}\}/g) || [];
  return tags.map((t) => t.replace(/\s+/g, "")).sort().join(" ");
}

function write(dir, valuesFile, after, dryRun) {
  if (!valuesFile) fail("write needs a values file: write values.json --after <key>");
  let values;
  try {
    values = JSON.parse(fs.readFileSync(path.resolve(valuesFile), "utf8").replace(/^\uFEFF/, ""));
  } catch (e) {
    fail("cannot read " + valuesFile + ": " + e.message);
  }
  const keys = Object.keys(values);
  if (!keys.length) fail(valuesFile + " has no keys");
  const locales = localesOf(dir);
  keys.forEach((k) => {
    const per = values[k];
    if (!per || typeof per !== "object") fail(k + ": expected { \"en\": \"...\", ... }");
    Object.keys(per).forEach((l) => {
      if (locales.indexOf(l) < 0) fail(k + ": unknown locale " + l + " (locales: " + locales.join(" ") + ")");
      if (typeof per[l] !== "string") fail(k + "." + l + ": the value must be a string");
      if (!per[l].trim()) fail(k + "." + l + ": empty value; an empty value shows nothing on the page");
    });
  });

  const en = load(dir, "en");
  const warnings = [];
  const report = [];
  const changed = [];

  locales.forEach((l) => {
    const doc = l === "en" ? en : load(dir, l);
    const toInsert = [];
    let edits = 0;
    keys.forEach((k) => {
      if (values[k][l] === undefined) return;
      refuseDuplicate(doc, k);
      const enValue = values[k].en !== undefined ? values[k].en : valueAt(en, k);
      if (l !== "en" && enValue !== undefined && markup(enValue) !== markup(values[k][l])) {
        warnings.push(l + " " + k + ": tags or placeholders differ from en (" + (markup(enValue) || "none") + " / " + (markup(values[k][l]) || "none") + ")");
      }
      const i = doc.keys[k];
      if (i !== undefined) {
        const m = LINE.exec(doc.lines[i]);
        const old = JSON.parse(m[4]);
        if (old === values[k][l]) {
          report.push(l + "  " + k + ": unchanged");
          return;
        }
        doc.lines[i] = m[1] + m[2] + m[3] + JSON.stringify(values[k][l]) + m[5] + m[6];
        report.push(l + "  " + k + ": changed (line " + (i + 1) + ")");
        edits++;
      } else {
        toInsert.push(k);
      }
    });

    if (toInsert.length) {
      if (!after) fail(l + ": " + toInsert.join(", ") + " missing; pass --after <key> to say where new keys go");
      let anchor = after;
      if (doc.keys[anchor] === undefined) {
        const pos = en.order.indexOf(after);
        if (pos < 0) fail("--after key " + JSON.stringify(after) + " is not in en");
        anchor = undefined;
        for (let p = pos - 1; p >= 0; p--) {
          if (doc.keys[en.order[p]] !== undefined) {
            anchor = en.order[p];
            break;
          }
        }
        if (anchor === undefined) fail(l + ": no key before " + after + " exists in this file");
        warnings.push(l + ": " + after + " is missing here, inserted after " + anchor + " instead");
      }
      const at = doc.keys[anchor];
      const m = LINE.exec(doc.lines[at]);
      const isLast = !/,/.test(m[5]);
      if (isLast) doc.lines[at] = m[1] + m[2] + m[3] + m[4] + "," + m[6];
      const newLines = toInsert.map((k, n) => {
        const comma = isLast && n === toInsert.length - 1 ? "" : ",";
        return m[1] + JSON.stringify(k) + m[3] + JSON.stringify(values[k][l]) + comma;
      });
      doc.lines.splice.apply(doc.lines, [at + 1, 0].concat(newLines));
      toInsert.forEach((k, n) => report.push(l + "  " + k + ": added (line " + (at + 2 + n) + ", after " + anchor + ")"));
      edits += toInsert.length;
    }

    if (!edits) return;
    const text = doc.lines.join(doc.eol);
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      fail(doc.file + " would not be valid JSON after the change: " + e.message + "; nothing written");
    }
    keys.forEach((k) => {
      if (values[k][l] !== undefined && parsed[k] !== values[k][l]) fail(doc.file + ": " + k + " did not get its value; nothing written");
    });
    changed.push({ file: doc.file, text });
  });

  report.forEach((r) => console.log(r));
  warnings.forEach((w) => console.log("WARNING: " + w));
  const missing = [];
  keys.forEach((k) => locales.forEach((l) => {
    if (values[k][l] === undefined) missing.push(k + " " + l);
  }));
  if (missing.length) console.log("Not in the values file (left as they are): " + missing.join(", "));
  if (dryRun) {
    console.log("Dry run: " + changed.length + " file(s) would change, nothing written.");
    return;
  }
  changed.forEach((c) => fs.writeFileSync(c.file, c.text, "utf8"));
  console.log(changed.length + " file(s) written. Next: node scripts/check-i18n.js in Client/, then restart yarn develop.");
}

const args = parseArgs(process.argv.slice(2));
const command = args._[0];
const dir = clientDir(args);
if (command === "show") show(dir, args._.slice(1));
else if (command === "find") find(dir, args._[1], args.locale);
else if (command === "write") write(dir, args._[1], args.after, args.dryRun);
else {
  console.log("Usage:\n  node locale-keys.js show <key> [<key> ...]\n  node locale-keys.js find \"<text>\" [--locale en]\n" +
    "  node locale-keys.js write <values.json> [--after <key>] [--dry-run]\nOptions: --client <path to Client>");
  process.exit(command ? 1 : 0);
}
