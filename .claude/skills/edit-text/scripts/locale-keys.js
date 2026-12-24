#!/usr/bin/env node
// Read and change keys of the 12 locale files Client/src/locales/<locale>/common.json
// without reformatting them: only the lines of the changed keys change.
// Plain Node, no dependencies, runs on Node 12 to 24.
//
//   node locale-keys.js show <key> [<key> ...]      value of each key in every locale, and the code that uses it
//   node locale-keys.js find "<text>" [--locale en]  keys whose value contains the text (case-insensitive)
//   node locale-keys.js write <values.json> [--after <key>|auto] [--dry-run]
//   node locale-keys.js gaps --locale <l> [--kind missing,empty|identical|extra] [--section "<words>"] [--all] [--plain skip|list]
//   node locale-keys.js remove <key> [<key> ...] [--list <file>] [--locale <l>[,<l>]] [--force] [--dry-run]
//
// values.json (UTF-8) maps each key to its value per locale; whole lines starting with // are comments:
//   { "dwn_image_software": { "en": "Image software", "de": "Bildsoftware", ... } }
// `write` replaces the value of a key that exists in a locale file, and inserts a key that is
// missing right after the --after key (the keys of values.json in their order). If the --after
// key is missing in a locale, the key is inserted after the nearest key that precedes it in `en`
// and exists there. With --after auto each missing key goes after the nearest preceding `en` key
// that the locale has (or that was just inserted), so one file can fill a section with gaps; a key
// that `en` does not have needs an explicit --after. A locale not named for a key is left alone.
// An empty or blank value is refused, so a `gaps` template cannot be written before it is filled,
// except for a glue key whose en value is blank too (" "): it gets the en value. A key that en
// lacks but that matches an en key except for whitespace (U+00A0) is named: it was retyped.
//
// `gaps` prints a values-file template for one locale, in the order of `en`, grouped by section
// marker, with the English value and an empty locale value; the data come from
// `node scripts/check-i18n.js --strict --json --locale <l>`, run as a child process. Kinds:
// missing and empty (the default), identical (values the same as en and not accepted in
// scripts/i18n-same-as-en.json) and extra (keys en does not have: a list for `remove`). Only keys
// the code uses, unless --all. --section keeps the sections whose marker contains every word.
// Glue keys (en blank) come pre-filled with the en value; an entry whose key has a number that the
// en value lacks ("150+ key formats" = "50+ key formats") is commented out as SKIPPED. With
// --kind identical, --plain skip leaves out values that are plainly not text (a file name, a URL,
// a number with a unit, a name the same in every locale) and --plain list prints only them, as the
// locale's list of scripts/i18n-same-as-en.json with them added (it writes nothing).
//
// `remove` deletes the line of each key (and the comma of the line before it when the key was the
// last one) in the locales named, or in all 12; it refuses section markers and keys the code uses
// (literally or built from parts, like `advent26Day${day}Text`) unless --force. --list reads the
// keys from a file: one key per line in double quotes, or a JSON array; // lines are comments.
//
// Options: --client <path to the Client folder> (default: the repository that holds this script).

"use strict";
const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const LINE = /^(\s*)("(?:[^"\\]|\\.)*")(\s*:\s*)("(?:[^"\\]|\\.)*")(\s*,?)(\s*)$/;
const MARKER = /^\*{2,}.*\*{2,}$/; // "****COMMON****", as in scripts/check-i18n.js
const KINDS = ["missing", "empty", "identical", "extra"];
const CODE_DIRS = ["src", "static"];
const CODE_EXT = /\.(js|jsx|ts|tsx|mjs|html|htm|json)$/i;
const SKIP_DIRS = ["node_modules", ".cache", "public", ".git"];

function fail(message) {
  console.error("ERROR: " + message);
  process.exit(1);
}

function parseArgs(argv) {
  const args = { _: [], dryRun: false, force: false, all: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") args.dryRun = true;
    else if (a === "--force") args.force = true;
    else if (a === "--all") args.all = true;
    else if (["--after", "--locale", "--client", "--kind", "--section", "--list", "--plain"].indexOf(a) >= 0) {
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

function checkLocales(dir, list) {
  const locales = localesOf(dir);
  list.forEach((l) => {
    if (locales.indexOf(l) < 0) fail("unknown locale " + l + " (locales: " + locales.join(" ") + ")");
  });
  return list;
}

// Key lines of a file: where each key is, in which order, and which keys occur twice.
function indexLines(doc) {
  doc.keys = {};
  doc.order = [];
  doc.duplicates = {};
  doc.lines.forEach((line, i) => {
    const m = LINE.exec(line);
    if (!m) return;
    const key = JSON.parse(m[2]);
    if (doc.keys[key] !== undefined) {
      doc.duplicates[key] = (doc.duplicates[key] || [doc.keys[key] + 1]).concat(i + 1);
      return;
    }
    doc.keys[key] = i;
    doc.order.push(key);
  });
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
  const doc = { file, text, eol, lines: text.split(/\r?\n/) };
  indexLines(doc);
  return doc;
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

function names(list, max) {
  const n = max || 8;
  return list.slice(0, n).join(", ") + (list.length > n ? " ... and " + (list.length - n) + " more" : "");
}

// ------------------------------------------------------------------ the code that uses a key

// Files of src/ and static/ the translation check reads (not src/locales, not src/images).
let codeCache = null;
function codeFiles(dir) {
  if (codeCache) return codeCache;
  const files = [];
  const skip = [path.join(dir, "src", "locales"), path.join(dir, "src", "images")];
  const walk = (d) => {
    let list;
    try {
      list = fs.readdirSync(d);
    } catch (e) {
      return;
    }
    list.forEach((name) => {
      const p = path.join(d, name);
      const st = fs.statSync(p);
      if (st.isDirectory()) {
        if (SKIP_DIRS.indexOf(name) < 0 && skip.indexOf(p) < 0) walk(p);
      } else if (CODE_EXT.test(name)) {
        files.push({ rel: path.relative(dir, p).replace(/\\/g, "/"), text: fs.readFileSync(p, "utf8") });
      }
    });
  };
  CODE_DIRS.forEach((d) => walk(path.join(dir, d)));
  codeCache = files;
  return files;
}

// The key as a quoted literal: "key", 'key' or `key` (as scripts/check-i18n.js looks for it).
function literalForms(key) {
  const esc = key.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t");
  return ['"' + esc.replace(/"/g, '\\"') + '"', "'" + esc.replace(/'/g, "\\'") + "'",
    "`" + esc.replace(/`/g, "\\`").replace(/\$\{/g, "\\${") + "`"];
}

// file:line of each literal use of each key.
function usages(dir, keys) {
  const found = {};
  const forms = {};
  keys.forEach((k) => {
    found[k] = [];
    forms[k] = literalForms(k);
  });
  codeFiles(dir).forEach((f) => {
    const hit = keys.filter((k) => forms[k].some((s) => f.text.indexOf(s) >= 0));
    if (!hit.length) return;
    f.text.split(/\r?\n/).forEach((line, i) => {
      hit.forEach((k) => {
        if (forms[k].some((s) => line.indexOf(s) >= 0)) found[k].push(f.rel + ":" + (i + 1));
      });
    });
  });
  return found;
}

// Template literals that build a key from parts: `advent26Day${day}Text` -> prefix "advent26Day".
let prefixCache = null;
function builtFrom(dir, key) {
  if (!prefixCache) {
    prefixCache = [];
    codeFiles(dir).forEach((f) => {
      f.text.split(/\r?\n/).forEach((line, i) => {
        const re = /`([A-Za-z_][\w.-]{3,})\$\{/g;
        let m;
        while ((m = re.exec(line)) !== null) prefixCache.push({ prefix: m[1], where: f.rel + ":" + (i + 1) });
      });
    });
  }
  return prefixCache
    .filter((p) => key.indexOf(p.prefix) === 0 && key.length > p.prefix.length)
    .map((p) => p.where + " (`" + p.prefix + "${...`)");
}

function usedText(dir, key, literal) {
  if (literal.length) return literal.join(", ");
  const parts = builtFrom(dir, key);
  if (parts.length) return "no literal; may be built from parts in " + parts.join(", ");
  return "";
}

// ------------------------------------------------------------------ show, find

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
    console.log("  used in: " + (usedText(dir, key, used[key]) || "nothing found in src or static"));
  });
}

function find(dir, text, locale) {
  if (!text) fail('find needs a text: find "Download now"');
  checkLocales(dir, [locale || "en"]);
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
    console.log("    used in: " + (usedText(dir, k, used[k]) || "nothing found in src or static"));
  });
}

// ------------------------------------------------------------------ write

// <0>...</0>, <br/> and {{name}} of a value, sorted, to compare a translation with en.
function markup(value) {
  const tags = value.match(/<\/?\d+>|<br\s*\/?>|\{\{[^}]+\}\}/g) || [];
  return tags.map((t) => t.replace(/\s+/g, "")).sort().join(" ");
}

// Inserts one key line after line `at`, moving the comma when `at` was the last key.
function insertAfter(doc, at, key, value) {
  const m = LINE.exec(doc.lines[at]);
  const isLast = !/,/.test(m[5]);
  if (isLast) doc.lines[at] = m[1] + m[2] + m[3] + m[4] + "," + m[6];
  doc.lines.splice(at + 1, 0, m[1] + JSON.stringify(key) + m[3] + JSON.stringify(value) + (isLast ? "" : ","));
  indexLines(doc);
}

// The en key that equals `key` when every run of whitespace (U+00A0 included) counts as one space.
function whitespaceTwin(en, key) {
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  if (!en.loose) {
    en.loose = {};
    en.order.forEach((k) => (en.loose[norm(k)] = k));
  }
  const twin = en.loose[norm(key)];
  if (twin === undefined || twin === key) return null;
  let i = 0;
  while (i < key.length && i < twin.length && key[i] === twin[i]) i++;
  const code = (c) => (c === undefined ? "end" : "U+" + ("000" + c.charCodeAt(0).toString(16).toUpperCase()).slice(-4));
  return { key: twin, diff: "character " + (i + 1) + ": en has " + code(twin[i]) + ", the values file " + code(key[i]) };
}

function write(dir, valuesFile, after, dryRun) {
  if (!valuesFile) fail("write needs a values file: write values.json --after <key>");
  let values;
  try {
    const raw = fs.readFileSync(path.resolve(valuesFile), "utf8").replace(/^\uFEFF/, "");
    values = JSON.parse(raw.replace(/^[ \t]*\/\/.*$/gm, ""));
  } catch (e) {
    fail("cannot read " + valuesFile + ": " + e.message);
  }
  if (!values || typeof values !== "object" || Array.isArray(values)) fail(valuesFile + ": expected { \"<key>\": { \"en\": \"...\" } }");
  const keys = Object.keys(values);
  if (!keys.length) fail(valuesFile + " has no keys");
  const locales = localesOf(dir);
  const en = load(dir, "en");
  const empty = [];
  const glue = [];
  keys.forEach((k) => {
    const per = values[k];
    if (!per || typeof per !== "object") fail(k + ": expected { \"en\": \"...\", ... }");
    const enNow = valueAt(en, k);
    Object.keys(per).forEach((l) => {
      if (locales.indexOf(l) < 0) fail(k + ": unknown locale " + l + " (locales: " + locales.join(" ") + ")");
      if (typeof per[l] !== "string") fail(k + "." + l + ": the value must be a string");
      if (per[l].trim()) return;
      // Glue keys: en is " " or "" on purpose; an empty or blank value then gets the en value.
      if (enNow !== undefined && !enNow.trim()) {
        per[l] = enNow;
        if (l !== "en") glue.push(l + " " + JSON.stringify(k));
      } else empty.push(l + " " + JSON.stringify(k));
    });
  });
  if (empty.length) {
    fail(empty.length + " empty value(s): " + names(empty) + ". An empty value shows nothing on the page: " +
      "fill it, or delete the key's line from the values file; nothing written");
  }
  const auto = after === "auto";

  const warnings = [];
  const glueNote = glue.length ? glue.length + " blank value(s) take the blank en value (glue keys): " + names(glue) : "";
  // A key that en lacks but that equals an en key once whitespace is compared loosely: retyped.
  keys.forEach((k) => {
    if (en.keys[k] !== undefined) return;
    const twin = whitespaceTwin(en, k);
    if (!twin) return;
    const hint = JSON.stringify(k) + " is not in en, but " + JSON.stringify(twin.key) + " is: they differ only in whitespace (" +
      twin.diff + "). Build the values file from the gaps template instead of retyping keys";
    if (auto) fail(hint + "; nothing written");
    warnings.push(hint);
  });
  const report = [];
  const unchanged = [];
  const changed = [];

  locales.forEach((l) => {
    const doc = l === "en" ? en : load(dir, l);
    const toInsert = [];
    const same = [];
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
          same.push(k);
          return;
        }
        doc.lines[i] = m[1] + m[2] + m[3] + JSON.stringify(values[k][l]) + m[5] + m[6];
        report.push(l + "  " + k + ": changed (line " + (i + 1) + ")");
        edits++;
      } else {
        toInsert.push(k);
      }
    });
    if (same.length) unchanged.push(l + "  unchanged (" + same.length + "): " + names(same, 5));

    if (toInsert.length && auto) {
      // In the order of en, each after the nearest preceding en key the file has by then.
      const pos = {};
      toInsert.forEach((k) => {
        pos[k] = en.order.indexOf(k);
        if (pos[k] < 0) fail(l + ": " + k + " is not in en, so --after auto cannot place it; pass --after <key>");
      });
      toInsert.sort((a, b) => pos[a] - pos[b]);
      const anchors = {};
      toInsert.forEach((k) => {
        let anchor;
        for (let p = pos[k] - 1; p >= 0; p--) {
          if (doc.keys[en.order[p]] !== undefined) {
            anchor = en.order[p];
            break;
          }
        }
        if (anchor === undefined) fail(l + ": no key before " + k + " in en exists in this file; pass --after <key>");
        anchors[k] = anchor;
        insertAfter(doc, doc.keys[anchor], k, values[k][l]);
      });
      toInsert.forEach((k) => report.push(l + "  " + k + ": added (line " + (doc.keys[k] + 1) + ", after " + anchors[k] + ")"));
      edits += toInsert.length;
    } else if (toInsert.length) {
      if (!after) fail(l + ": " + toInsert.join(", ") + " missing; pass --after <key> (or --after auto) to say where new keys go");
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
  if (glueNote) console.log(glueNote);
  unchanged.forEach((u) => console.log(u));
  warnings.forEach((w) => console.log("WARNING: " + w));
  // One line for the locales the file leaves out entirely, one line per locale it leaves out in part.
  const none = [];
  const part = [];
  locales.forEach((l) => {
    const left = keys.filter((k) => values[k][l] === undefined);
    if (left.length === keys.length) none.push(l);
    else if (left.length) part.push("  " + l + ": " + left.length + " of " + keys.length + " key(s): " + names(left));
  });
  if (none.length || part.length) {
    console.log("Not in the values file (left as they are):");
    if (none.length) console.log("  " + none.join(" ") + ": all " + keys.length + " key(s)");
    part.forEach((p) => console.log(p));
  }
  if (dryRun) {
    console.log("Dry run: " + changed.length + " file(s) would change, nothing written.");
    return;
  }
  changed.forEach((c) => fs.writeFileSync(c.file, c.text, "utf8"));
  console.log(changed.length + " file(s) written. Next: node scripts/check-i18n.js in Client/, then open the page in npm run dev.");
}

// ------------------------------------------------------------------ gaps

// The JSON report of the translation check for one locale, run as a child process.
function runCheck(dir, locale) {
  const script = path.join(dir, "scripts", "check-i18n.js");
  if (!fs.existsSync(script)) fail("no scripts/check-i18n.js under " + dir);
  const r = cp.spawnSync(process.execPath, [script, "--strict", "--json", "--locale", locale],
    { cwd: dir, encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
  if (r.error) fail("cannot run " + script + ": " + r.error.message);
  if (r.status !== 0 && r.status !== 1) fail("check-i18n.js failed (exit " + r.status + "): " + String(r.stderr).trim());
  let report;
  try {
    report = JSON.parse(r.stdout);
  } catch (e) {
    fail("check-i18n.js --json printed no JSON: " + e.message);
  }
  if (report.structuralErrors && report.structuralErrors.length) {
    const s = report.structuralErrors[0];
    fail(report.structuralErrors.length + " structural error(s) in the check, e.g. " + s.file + (s.line ? ":" + s.line : "") +
      ": " + s.message + "; fix them first (node scripts/check-i18n.js)");
  }
  if (!report.locales || !report.locales[locale]) fail("check-i18n.js reported nothing for " + locale);
  return report;
}

// Keys grouped by the section marker above them in `doc`; `want` decides which keys are kept.
function bySection(doc, want, sectionWords) {
  const groups = [];
  let current = { marker: "(before the first section marker)", keys: [] };
  groups.push(current);
  doc.order.forEach((k) => {
    if (MARKER.test(k)) {
      current = { marker: k, keys: [] };
      groups.push(current);
    } else if (want(k)) current.keys.push(k);
  });
  const all = groups.filter((g) => g.keys.length);
  if (!sectionWords) return all;
  const words = sectionWords.toLowerCase().split(/\s+/).filter(Boolean);
  const kept = all.filter((g) => words.every((w) => g.marker.toLowerCase().indexOf(w) >= 0));
  if (!kept.length) {
    fail("no section marker with gaps contains " + JSON.stringify(sectionWords) + "; sections with gaps: " +
      names(all.map((g) => g.marker + " (" + g.keys.length + ")"), 40));
  }
  return kept;
}

function gaps(dir, args) {
  const l = args.locale;
  if (!l || l.indexOf(",") >= 0 || l === "en") fail("gaps needs one locale other than en: gaps --locale pt");
  checkLocales(dir, [l]);
  const kinds = (args.kind || "missing,empty").split(",").map((s) => s.trim()).filter(Boolean);
  kinds.forEach((k) => {
    if (KINDS.indexOf(k) < 0) fail("unknown kind " + k + " (kinds: " + KINDS.join(", ") + ")");
  });
  if (kinds.indexOf("extra") >= 0 && kinds.length > 1) fail("--kind extra lists keys to remove; ask for it on its own");
  const check = runCheck(dir, l);
  const loc = check.locales[l];
  const unreferenced = {};
  (check.warnings.unreferencedKeys || []).forEach((k) => (unreferenced[k] = true));
  const script = ".claude/skills/edit-text/scripts/locale-keys.js";

  if (kinds[0] === "extra") {
    const doc = load(dir, l);
    const extra = {};
    loc.extra.forEach((x) => (extra[x.key] = true));
    const groups = bySection(doc, (k) => extra[k], args.section);
    const keys = [].concat.apply([], groups.map((g) => g.keys));
    const used = usages(dir, keys);
    let nUsed = 0;
    const out = [
      "// " + l + ": keys that en does not have, in the order of " + l + " (from check-i18n.js --strict).",
      "// A key the code uses is commented out: en lacks it, ask. Delete the lines of keys to keep.",
      "// Then: node " + script + " remove --list <this file> --locale " + l + " --dry-run",
    ];
    groups.forEach((g) => {
      out.push("// " + g.marker + ": " + g.keys.length);
      g.keys.forEach((k) => {
        const u = usedText(dir, k, used[k]);
        if (u) {
          nUsed++;
          out.push("// used in " + u + ": " + JSON.stringify(k));
        } else out.push(JSON.stringify(k));
      });
    });
    console.log(out.join("\n"));
    console.error(l + ": " + keys.length + " extra key(s) in " + groups.length + " section(s), " + nUsed + " of them used in the code (commented out).");
    return;
  }

  const en = load(dir, "en");
  const pick = {};
  const counts = {};
  const add = (kind, k) => {
    if (pick[k]) return;
    pick[k] = kind;
  };
  if (kinds.indexOf("missing") >= 0) loc.missing.forEach((x) => add("missing", x.key));
  if (kinds.indexOf("empty") >= 0) loc.empty.forEach((x) => add("empty", x.key));
  if (kinds.indexOf("identical") >= 0) loc.identical.forEach((k) => add("identical", k));
  let skipped = 0;
  Object.keys(pick).forEach((k) => {
    if (!args.all && unreferenced[k] && !builtFrom(dir, k).length) {
      delete pick[k];
      skipped++;
    }
  });
  // Empty values that equal a blank en value (glue keys): nothing to write; the check still counts them.
  const doc = load(dir, l);
  let blankLikeEn = 0;
  Object.keys(pick).forEach((k) => {
    const v = valueAt(en, k);
    if (pick[k] === "empty" && v !== undefined && !v.trim() && valueAt(doc, k) === v) {
      delete pick[k];
      blankLikeEn++;
    }
  });
  if (args.plain && (kinds.length !== 1 || kinds[0] !== "identical")) fail("--plain goes with --kind identical");
  if (args.plain && args.plain !== "skip" && args.plain !== "list") fail("--plain skip or --plain list");
  let groups = bySection(en, (k) => pick[k] !== undefined, args.section);

  // Identical values that are plainly not text to translate.
  const plain = {};
  if (args.plain) {
    const others = localesOf(dir).filter((x) => x !== "en").map((x) => (x === l ? doc : load(dir, x)));
    groups.forEach((g) => g.keys.forEach((k) => {
      const why = plainReason(valueAt(en, k), others.map((d) => valueAt(d, k)));
      if (why) plain[k] = why;
    }));
    if (args.plain === "list") return printPlainList(dir, l, plain);
    groups.forEach((g) => (g.keys = g.keys.filter((k) => !plain[k])));
    groups = groups.filter((g) => g.keys.length);
  }

  const entries = [];
  const flagged = [];
  let glue = 0;
  groups.forEach((g) => {
    entries.push({ comment: "  // " + g.marker + ": " + g.keys.length });
    g.keys.forEach((k) => {
      counts[pick[k]] = (counts[pick[k]] || 0) + 1;
      const enValue = valueAt(en, k);
      const parts = unreferenced[k] ? builtFrom(dir, k) : [];
      if (parts.length) entries.push({ comment: "  // built from parts in " + parts[0] });
      const line = "  " + JSON.stringify(k) + ": { \"en\": " + JSON.stringify(enValue) + ", " + JSON.stringify(l) + ": ";
      const differ = numbersDiffer(k, enValue);
      if (!enValue.trim()) {
        glue++;
        entries.push({ comment: "  // glue key: en is " + JSON.stringify(enValue) + " on purpose, written as it is" });
        entries.push({ line: line + JSON.stringify(enValue) + " }" });
      } else if (differ) {
        flagged.push(k);
        entries.push({ comment: "  // SKIPPED, the numbers of the key and of en differ (" + differ + "); list it, do not translate:" });
        entries.push({ comment: "  // " + line.trim() + " \"\" }" });
      } else entries.push({ line: line + "\"\" }" });
    });
  });
  const lines = entries.filter((e) => e.line);
  const last = lines[lines.length - 1];
  const out = [
    "// " + l + ": " + kinds.join(", ") + " values" + (args.all ? "" : " of keys the code uses") + ", in the order of en (from check-i18n.js --strict).",
    "// Each line is  \"<key>\": { \"en\": \"<English value>\", " + JSON.stringify(l) + ": \"\" }  The key is only a name, often an old",
    "// text: translate the en value. Fill every " + JSON.stringify(l) + " value and keep \"en\" as it is; delete the line of a",
    "// key you leave for later. Never retype a key: some contain a non-breaking space.",
  ];
  if (kinds.indexOf("identical") >= 0) out.push("// A value that stays English: delete its line and add the key to scripts/i18n-same-as-en.json.");
  out.push("// Then: node " + script + " write <this file> --after auto --dry-run");
  out.push("{");
  entries.forEach((e) => out.push(e.comment || e.line + (e === last ? "" : ",")));
  out.push("}");
  console.log(out.join("\n"));
  const total = lines.length + flagged.length;
  console.error(l + ": " + total + " key(s) in " + groups.length + " section(s) (" +
    Object.keys(counts).map((k) => k + " " + counts[k]).join(", ") + ")" +
    (glue ? "; " + glue + " glue key(s) pre-filled with the blank en value" : "") +
    (flagged.length ? "; " + flagged.length + " skipped, the numbers of key and en differ: " + names(flagged.map((k) => JSON.stringify(k)), 5) : "") +
    (Object.keys(plain).length ? "; left out " + Object.keys(plain).length + " plainly not text (--plain list prints them)" : "") +
    (blankLikeEn ? "; left out " + blankLikeEn + " blank value(s) equal to the blank en value" : "") +
    (skipped ? "; left out " + skipped + " key(s) the code does not use (--all includes them)" : "") + ".");
  if (!args.section && groups.length > 1) {
    groups.forEach((g) => console.error("  " + g.marker + ": " + g.keys.length));
  }
}

// "150+ key formats" with the en value "50+ key formats": the key is an older text. Only keys
// that are text (with a space) and values without {{placeholders}}; "9.0c" counts as 90.
function numbersDiffer(key, value) {
  if (!/\s/.test(key.trim()) || /\{\{/.test(value)) return "";
  const nums = (s) => s.replace(/(\d)[ .,\u00a0](?=\d)/g, "$1").match(/\d+/g) || [];
  const inValue = nums(value);
  const odd = nums(key).filter((n) => inValue.indexOf(n) < 0);
  return odd.length ? "key: " + odd.join(", ") + "; en: " + (inValue.join(", ") || "none") : "";
}

// Why an English value needs no translation, or "": a file name, a URL, a number with a unit,
// or a name (two to five capitalised words, or one with AVS) that is the same in every locale.
function plainReason(value, others) {
  const v = value.trim();
  if (/^[\w\-.\/]+\.(jpe?g|png|webp|gif|svg|ico|bmp|tiff?|mp4|mp3|avi|mov|wav|exe|msi|zip|pdf|xml|txt|docx?|html?)$/i.test(v)) return "file name";
  if (/^(https?:\/\/|www\.|mailto:)\S+$/i.test(v)) return "URL";
  if (/^[~+\-]?\d[\d\s.,:\u00a0]*\s*(%|x|k|p|px|kb|mb|gb|tb|kbps|mbps|fps|hz|khz|ghz|bit|bits|min|sec|ms)?\+?$/i.test(v)) return "number";
  const words = v.split(/\s+/);
  const name = words.length <= 5 && words.every((w) => /^[A-Z0-9]/.test(w)) && (words.length >= 2 || /AVS/.test(v));
  if (name && others.every((o) => o !== undefined && o.trim() === v)) return "name, the same in every locale";
  return "";
}

// The locale's list of scripts/i18n-same-as-en.json with the plain keys added, sorted as the check wants.
function printPlainList(dir, l, plain) {
  const keys = Object.keys(plain);
  let listed = [];
  const file = path.join(dir, "scripts", "i18n-same-as-en.json");
  if (fs.existsSync(file)) {
    const all = JSON.parse(fs.readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
    listed = all[l] || [];
  }
  const merged = listed.concat(keys.filter((k) => listed.indexOf(k) < 0)).sort();
  const why = {};
  keys.forEach((k) => (why[plain[k]] = (why[plain[k]] || 0) + 1));
  console.log("// " + l + ": " + keys.length + " identical value(s) that are plainly not text (" +
    (Object.keys(why).map((w) => w + " " + why[w]).join(", ") || "none") + "), added to the " + listed.length + " key(s) already listed.");
  console.log("// After a review, replace the \"" + l + "\" list of scripts/i18n-same-as-en.json with these lines:");
  console.log("  " + JSON.stringify(l) + ": [");
  merged.forEach((k, i) => console.log("    " + JSON.stringify(k) + (i < merged.length - 1 ? "," : "")));
  console.log("  ],");
  keys.forEach((k) => console.error("  " + plain[k] + ": " + JSON.stringify(k)));
}

// ------------------------------------------------------------------ remove

function readList(file) {
  let text;
  try {
    text = fs.readFileSync(path.resolve(file), "utf8").replace(/^\uFEFF/, "");
  } catch (e) {
    fail("cannot read " + file + ": " + e.message);
  }
  if (/^\s*\[/.test(text)) {
    let arr;
    try {
      arr = JSON.parse(text);
    } catch (e) {
      fail(file + ": " + e.message);
    }
    if (!Array.isArray(arr) || arr.some((k) => typeof k !== "string")) fail(file + ": expected an array of keys");
    return arr;
  }
  const keys = [];
  text.split(/\r?\n/).forEach((line, i) => {
    const t = line.trim();
    if (!t || t.indexOf("//") === 0) return;
    let k;
    try {
      k = JSON.parse(t);
    } catch (e) {
      k = undefined;
    }
    if (typeof k !== "string") fail(file + ":" + (i + 1) + ": expected one key in double quotes, e.g. \"Only today\"");
    keys.push(k);
  });
  return keys;
}

function remove(dir, args) {
  let keys = args._.slice(1);
  if (args.list) keys = keys.concat(readList(args.list));
  keys = keys.filter((k, i) => keys.indexOf(k) === i);
  if (!keys.length) fail("remove needs keys: remove <key> [<key> ...] or --list <file>");
  const locales = args.locale ? checkLocales(dir, args.locale.split(",").map((s) => s.trim()).filter(Boolean)) : localesOf(dir);

  const markers = keys.filter((k) => MARKER.test(k));
  if (markers.length) fail("section markers are not removed with this script: " + names(markers));
  const literal = usages(dir, keys);
  const used = keys.map((k) => ({ k: k, u: usedText(dir, k, literal[k]) })).filter((x) => x.u);
  if (used.length && !args.force) {
    fail(used.length + " key(s) used in the code, nothing removed: " +
      used.slice(0, 10).map((x) => JSON.stringify(x.k) + " (" + x.u + ")").join("; ") + (used.length > 10 ? " ... and " + (used.length - 10) + " more" : "") +
      ". A used key that en lacks is a bug of en: ask. --force removes them anyway");
  }

  const report = [];
  const absent = [];
  const changed = [];
  locales.forEach((l) => {
    const doc = load(dir, l);
    doc.lines.forEach((line, i) => {
      if (!LINE.test(line) && !/^\s*[{}]?\s*$/.test(line)) {
        fail(doc.file + ":" + (i + 1) + ": not one key per line; edit this file by hand or ask");
      }
    });
    const gone = [];
    const notHere = [];
    keys.forEach((k) => {
      refuseDuplicate(doc, k);
      if (doc.keys[k] === undefined) notHere.push(k);
      else gone.push(k);
    });
    if (notHere.length) absent.push("  " + l + ": " + notHere.length + " of " + keys.length + ": " + names(notHere));
    if (!gone.length) return;
    gone.forEach((k) => report.push(l + "  " + k + ": removed (was line " + (doc.keys[k] + 1) + ")"));
    const drop = {};
    gone.forEach((k) => (drop[doc.keys[k]] = true));
    doc.lines = doc.lines.filter((line, i) => !drop[i]);
    // The last key line before "}" must not end with a comma; only that line changes, if at all.
    for (let i = doc.lines.length - 1; i >= 0; i--) {
      const m = LINE.exec(doc.lines[i]);
      if (!m) continue;
      if (/,/.test(m[5])) doc.lines[i] = m[1] + m[2] + m[3] + m[4] + m[5].replace(/\s*,$/, "") + m[6];
      break;
    }
    const text = doc.lines.join(doc.eol);
    const before = JSON.parse(doc.text);
    let after;
    try {
      after = JSON.parse(text);
    } catch (e) {
      fail(doc.file + " would not be valid JSON after the change: " + e.message + "; nothing written");
    }
    const kept = Object.keys(before).filter((k) => gone.indexOf(k) < 0);
    if (Object.keys(after).length !== kept.length || kept.some((k) => after[k] !== before[k])) {
      fail(doc.file + ": the other keys would change; nothing written");
    }
    changed.push({ file: doc.file, text });
  });

  report.forEach((r) => console.log(r));
  if (args.force && used.length) console.log("WARNING: removed with --force, the code uses: " + names(used.map((x) => x.k)));
  if (absent.length) {
    console.log("Not in the file (nothing to remove):");
    absent.forEach((a) => console.log(a));
  }
  if (args.dryRun) {
    console.log("Dry run: " + changed.length + " file(s) would change, nothing written.");
    return;
  }
  changed.forEach((c) => fs.writeFileSync(c.file, c.text, "utf8"));
  console.log(changed.length + " file(s) written. Next, in Client/: node scripts/check-i18n.js --update-baseline" +
    (args.locale ? " --locale " + locales.join(",") : "") + ", then node scripts/check-i18n.js.");
}

const args = parseArgs(process.argv.slice(2));
const command = args._[0];
const dir = clientDir(args);
if (command === "show") show(dir, args._.slice(1));
else if (command === "find") find(dir, args._[1], args.locale);
else if (command === "write") write(dir, args._[1], args.after, args.dryRun);
else if (command === "gaps") gaps(dir, args);
else if (command === "remove") remove(dir, args);
else {
  console.log("Usage:\n  node locale-keys.js show <key> [<key> ...]\n  node locale-keys.js find \"<text>\" [--locale en]\n" +
    "  node locale-keys.js write <values.json> [--after <key>|auto] [--dry-run]\n" +
    "  node locale-keys.js gaps --locale <l> [--kind missing,empty|identical|extra] [--section \"<words>\"] [--all] [--plain skip|list]\n" +
    "  node locale-keys.js remove <key> [<key> ...] [--list <file>] [--locale <l>[,<l>]] [--force] [--dry-run]\n" +
    "Options: --client <path to Client>");
  process.exit(command ? 1 : 0);
}
