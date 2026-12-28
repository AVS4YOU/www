#!/usr/bin/env node
/*
 * Checks the translation files src/locales/<locale>/common.json against English.
 *
 * Plain Node.js, no dependencies, CommonJS; works on Node 12 and later.
 * Run `node scripts/check-i18n.js --help` for the options, see README.md for the rules.
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..'); // the Client folder
const LOCALES_DIR = path.join(ROOT, 'src', 'locales');
const LOCALE_FILE = 'common.json';
const REFERENCE = 'en';
const BASELINE_FILE = path.join(__dirname, 'i18n-baseline.json');
const BASELINE_NAME = 'scripts/i18n-baseline.json';
const SAME_FILE = path.join(__dirname, 'i18n-same-as-en.json');
const SAME_NAME = 'scripts/i18n-same-as-en.json';
const CODE_DIRS = ['src', 'static'];
const CODE_EXT = new Set(['.js', '.jsx', '.ts', '.tsx', '.mjs', '.html', '.htm', '.json']);
const SKIP_DIRS = new Set(['node_modules', '.cache', 'public', '.git']);
const WARN_LIMIT = 20; // lines per warning list unless --verbose

// Problems that fail the check (unless baselined). The order is the order of the report.
const ERROR_TYPES = ['missing', 'extra', 'empty', 'placeholders', 'tags'];
const ERROR_TITLES = {
  missing: 'missing (key is in en, not in this locale)',
  extra: 'extra (key is not in en)',
  empty: 'empty value',
  placeholders: 'placeholders {{...}} differ from en',
  tags: 'HTML tags differ from en',
};

const HELP = `Usage: node scripts/check-i18n.js [options]

Checks src/locales/<locale>/common.json of every locale against ${REFERENCE}.

Options:
  --locale <list>    check only these locales (comma-separated or repeated), e.g. --locale de,fr
  --strict           ignore the baseline: every problem fails the check
  --update-baseline  rewrite ${BASELINE_NAME} from the current problems
  --json             machine-readable report on stdout
  --list-identical   with one --locale: print the keys the code uses whose value is identical to en and
                     not yet in ${SAME_NAME}, in the order of en, for review (nothing is written)
  --verbose          also list baselined problems and every warning (default: the first ${WARN_LIMIT})
  --help             this text

Exit code: 0 = no new errors, 1 = errors (structural errors always; others unless
baselined), 2 = bad usage or the script itself failed.`;

// ---------------------------------------------------------------- command line

function parseArgs(argv) {
  const opts = { locales: null, strict: false, update: false, json: false, verbose: false, help: false, listIdentical: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--strict') opts.strict = true;
    else if (a === '--update-baseline') opts.update = true;
    else if (a === '--json') opts.json = true;
    else if (a === '--verbose') opts.verbose = true;
    else if (a === '--list-identical') opts.listIdentical = true;
    else if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--locale' || a.indexOf('--locale=') === 0) {
      let v = a === '--locale' ? argv[++i] : a.slice('--locale='.length);
      if (!v) throw new Error('--locale needs a value, e.g. --locale de');
      opts.locales = (opts.locales || []).concat(v.split(',').map((s) => s.trim()).filter(Boolean));
    } else throw new Error('unknown option: ' + a);
  }
  if (opts.strict && opts.update) throw new Error('--strict and --update-baseline cannot be combined');
  if (opts.listIdentical && (opts.update || !opts.locales || opts.locales.length !== 1 || opts.locales[0] === REFERENCE)) {
    throw new Error('--list-identical needs exactly one locale other than ' + REFERENCE + ', e.g. --list-identical --locale zh (and cannot be combined with --update-baseline)');
  }
  return opts;
}

// ------------------------------------------------------------------ reading files

function lineOf(text, index) {
  let line = 1;
  for (let i = text.indexOf('\n'); i !== -1 && i < index; i = text.indexOf('\n', i + 1)) line++;
  return line;
}

// Finds keys that occur twice in the top-level object. JSON.parse keeps the last one silently,
// so this walks the tokens of the text.
function findDuplicateKeys(text) {
  const re = /"(?:[^"\\]|\\.)*"|[{}[\]:,]|[^\s"{}[\]:,]+|\n/g;
  const seen = new Map(); // key -> [{ line, value }]
  let depth = 0;
  let line = 1;
  let prev = null; // previous significant token
  let pendingKey = null; // string token at depth 1 that may be a key
  let awaitValue = null; // occurrence whose value is the next token
  let m;
  while ((m = re.exec(text)) !== null) {
    const tok = m[0];
    if (tok === '\n') {
      line++;
      continue;
    }
    if (awaitValue) {
      awaitValue.value = tok[0] === '"' ? JSON.parse(tok) : tok;
      awaitValue = null;
    }
    if (tok === '{' || tok === '[') depth++;
    else if (tok === '}' || tok === ']') depth--;
    else if (tok === ':' && depth === 1 && pendingKey !== null) {
      if (!seen.has(pendingKey.key)) seen.set(pendingKey.key, []);
      awaitValue = { line: pendingKey.line, value: null };
      seen.get(pendingKey.key).push(awaitValue);
    }
    pendingKey = null;
    if (tok[0] === '"' && depth === 1 && (prev === '{' || prev === ',')) {
      pendingKey = { key: JSON.parse(tok), line: line };
    }
    prev = tok;
  }
  const dups = [];
  seen.forEach((occurrences, key) => {
    if (occurrences.length < 2) return;
    const same = occurrences.every((o) => o.value === occurrences[0].value);
    dups.push({ key: key, lines: occurrences.map((o) => o.line), sameValue: same });
  });
  return dups;
}

// Reads one locale file. Returns { locale, file, structural: [...], entries: Map|null }.
// entries is null when the content cannot be compared (not UTF-8, not JSON, not a flat object of strings).
function readLocale(locale) {
  const file = path.join(LOCALES_DIR, locale, LOCALE_FILE);
  const rel = 'src/locales/' + locale + '/' + LOCALE_FILE;
  const res = { locale: locale, file: rel, structural: [], entries: null };
  const fail = (type, message, extra) => res.structural.push(Object.assign({ locale: locale, file: rel, type: type, message: message }, extra || {}));

  let buf;
  try {
    buf = fs.readFileSync(file);
  } catch (e) {
    fail('read', 'cannot read ' + rel + ': ' + e.message);
    return res;
  }
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(buf);
  } catch (e) {
    fail('encoding', 'not valid UTF-8');
    return res;
  }
  if (text.charCodeAt(0) === 0xfeff) {
    fail('bom', 'starts with a UTF-8 byte order mark (BOM), JSON.parse rejects it');
    return res;
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    const pos = /position (\d+)/.exec(e.message);
    fail('json', 'invalid JSON: ' + e.message, pos ? { line: lineOf(text, Number(pos[1])) } : {});
    return res;
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    fail('shape', 'the top level is not an object');
    return res;
  }
  let flat = true;
  Object.keys(data).forEach((key) => {
    if (typeof data[key] !== 'string') {
      flat = false;
      const kind = data[key] === null ? 'null' : Array.isArray(data[key]) ? 'array' : typeof data[key];
      fail('shape', 'value of ' + JSON.stringify(key) + ' is ' + kind + ', not a string', { key: key });
    }
  });
  if (!flat) return res;
  findDuplicateKeys(text).forEach((d) => {
    fail(
      'duplicate',
      'duplicate key ' + JSON.stringify(d.key) + ' on lines ' + d.lines.join(', ') + (d.sameValue ? ' (same value)' : ' (DIFFERENT values, the last one is used)'),
      { key: d.key, lines: d.lines, sameValue: d.sameValue }
    );
  });
  res.entries = new Map(Object.keys(data).map((k) => [k, data[k]]));
  return res;
}

function discoverLocales() {
  let names;
  try {
    names = fs.readdirSync(LOCALES_DIR, { withFileTypes: true });
  } catch (e) {
    throw new Error('cannot read ' + LOCALES_DIR + ': ' + e.message);
  }
  return names.filter((d) => d.isDirectory()).map((d) => d.name).sort();
}

// ------------------------------------------------------------------ rules

// "****COMMON****": a section heading made of asterisks, used as a comment in the files.
function isMarker(key) {
  return /^\*{2,}.*\*{2,}$/.test(key);
}

// {{name}}, {{- name}}, {{name, format}} -> "name"
function placeholdersOf(value) {
  const set = new Set();
  const re = /\{\{\s*-?\s*([^{},]+?)\s*(?:,[^{}]*)?\}\}/g;
  let m;
  while ((m = re.exec(value)) !== null) set.add(m[1]);
  return set;
}

// Tags of a text as a set: "b" for <b>, "/b" for </b>, "br" for <br> and <br/>; also the numbered tags <0>...</0> of <Trans>.
// Attributes are ignored, and so is how many times a tag occurs; what must match is which opening and closing tags are there.
function tagsOf(value) {
  const set = new Set();
  const re = /<(\/?)([A-Za-z][\w-]*|\d+)(?=[\s/>])/g;
  let m;
  while ((m = re.exec(value)) !== null) set.add(m[1] + m[2].toLowerCase());
  return set;
}

function sameSet(a, b) {
  if (a.size !== b.size) return false;
  let same = true;
  a.forEach((x) => {
    if (!b.has(x)) same = false;
  });
  return same;
}

function setText(set) {
  const arr = Array.from(set).sort();
  return arr.length ? arr.join(', ') : '(none)';
}

// Words that are the same in every language. Compared case-insensitively.
const KEEP_WORDS = new Set(
  ('avs4you avs onlyoffice ascensio avangate impact radius yandex metrica yahoo japan google facebook twitter instagram youtube ' +
    'pinterest linkedin tiktok vimeo whatsapp telegram windows macos mac ios android apple iphone ipad ipod itunes dolby ' +
    'directx dvd cd blu ray hd uhd mp3 mp4 m4a wav wma flac aac ogg mov avi mkv wmv mpeg mpg flv gif jpeg jpg png bmp tiff ' +
    'pdf doc docx txt html iso usb pc vhs ai eula faq ram cpu gpu seo url api sia blog vista xp xbox sony xperia samsung galaxy ' +
    'microsoft huawei nokia htc lg playstation psp nintendo blackberry').split(' ')
);
// "AVS Video Editor", "AVS Audio Converter 97", "AVS4YOU Multimedia Suite": product names stay in English.
const PRODUCT_WORDS =
  'Video|Audio|Editor|Converter|ReMaker|Media|Player|Disc|Creator|Document|Image|Cutter|Slideshow|Maker|Photo|Registry|' +
  'Cleaner|Driver|Updater|Screen|Capture|Multimedia|Suite|Plugins|Marketplace|Zone|Recorder|Ripper|Splitter|Joiner|' +
  'Mixer|Studio|Library|Lite|Pro|Unlimited|Subscription|Pack|Fusion|Copy|Burner|Compressor|3D|iMovie';
// Companies and the like.
const BRAND_RE = /Ascensio System SIA|Impact Radius|Yahoo Japan|Yandex\.Metrica|Windows Media Player/gi;
const PRODUCT_RE = new RegExp('\\bAVS(?:4YOU)?\\b(?:\\s+(?:' + PRODUCT_WORDS + '|v?\\d[\\w.]*))*', 'gi');

// Does an English text contain words that a translator would have to translate?
// Values without such words (numbers, URLs, tags, product and brand names, format names, symbols)
// may legitimately stay identical in every locale and are not reported.
function isTranslatable(en) {
  const s = en
    .replace(/<[^>]*>/g, ' ')
    .replace(/\{\{[^}]*\}\}/g, ' ')
    .replace(/(?:https?:\/\/|www\.)\S+|\S+@\S+\.\S+/gi, ' ')
    .replace(/&(?:[a-z]+|#\d+);/gi, ' ')
    .replace(BRAND_RE, ' ')
    .replace(PRODUCT_RE, ' ');
  const words = s.match(/[\p{L}\p{N}][\p{L}\p{N}'’+.-]*/gu) || [];
  return words.some((w) => {
    w = w.replace(/[.'’+-]+$/, '');
    if (/\p{N}/u.test(w)) return false; // 4K, MP3, 100%, 2024
    if (w.length < 2) return false;
    return !KEEP_WORDS.has(w.toLowerCase());
  });
}

// ------------------------------------------------------------------ code scan

function walk(dir, files) {
  let list;
  try {
    list = fs.readdirSync(dir, { withFileTypes: true });
  } catch (e) {
    return;
  }
  list.forEach((d) => {
    const full = path.join(dir, d.name);
    if (d.isDirectory()) {
      if (!SKIP_DIRS.has(d.name) && full !== LOCALES_DIR) walk(full, files);
    } else if (d.isFile() && CODE_EXT.has(path.extname(d.name).toLowerCase())) files.push(full);
  });
}

const SIMPLE_ESCAPES = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f', v: '\v', 0: '\0' };

// Value of the text between the quotes of a JS string literal.
function unescapeLiteral(s) {
  return s.replace(/\\(u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|[\s\S])/g, (all, c) => {
    if (c.length > 1) return String.fromCharCode(parseInt(c.slice(1), 16));
    return SIMPLE_ESCAPES[c] !== undefined ? SIMPLE_ESCAPES[c] : c;
  });
}

// Reads src/ and static/ (not src/locales). Returns the whole text for literal lookups and the
// keys used in t("...") calls with the files that use them.
function scanCode() {
  const files = [];
  CODE_DIRS.forEach((d) => walk(path.join(ROOT, d), files));
  const chunks = [];
  const used = new Map(); // key -> Set(files)
  const re = /\bt\(\s*(?:"((?:[^"\\\n]|\\.)*)"|'((?:[^'\\\n]|\\.)*)'|`((?:[^`\\$]|\\[\s\S]|\$(?!\{))*)`)\s*[,)]|\bi18nKey=(?:"([^"]*)"|'([^']*)')/g;
  files.forEach((file) => {
    const text = fs.readFileSync(file, 'utf8');
    chunks.push(text);
    const rel = path.relative(ROOT, file).split(path.sep).join('/');
    let m;
    re.lastIndex = 0;
    while ((m = re.exec(text)) !== null) {
      const raw = [m[1], m[2], m[3], m[4], m[5]].find((x) => x !== undefined);
      const key = unescapeLiteral(raw);
      if (!key) continue;
      if (!used.has(key)) used.set(key, new Set());
      used.get(key).add(rel);
    }
  });
  return { fileCount: files.length, text: chunks.join('\n\u0000\n'), used: used };
}

// Is `key` written as a quoted literal ('...', "..." or `...`) anywhere in the code text?
function appearsAsLiteral(text, key) {
  const esc = key.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/\t/g, '\\t');
  return (
    text.indexOf('"' + esc.replace(/"/g, '\\"') + '"') !== -1 ||
    text.indexOf("'" + esc.replace(/'/g, "\\'") + "'") !== -1 ||
    text.indexOf('`' + esc.replace(/`/g, '\\`').replace(/\$\{/g, '\\${') + '`') !== -1
  );
}

// ------------------------------------------------------------------ comparison

// Problems of one locale. `ref` is the Map of the reference locale.
// `isUsed(key)` tells whether the code uses the key (needed for blank values of the reference locale).
function compare(locale, entries, ref, isUsed) {
  const p = { missing: [], extra: [], empty: [], placeholders: [], tags: [], identical: [] };
  const detail = { placeholders: {}, tags: {} };
  ref.forEach((enValue, key) => {
    if (isMarker(key)) return;
    if (locale !== REFERENCE && !entries.has(key)) p.missing.push(key);
  });
  entries.forEach((value, key) => {
    if (isMarker(key)) return;
    if (locale !== REFERENCE && !ref.has(key)) {
      p.extra.push(key);
      return;
    }
    if (value.trim() === '') {
      // A blank English value is glue between the parts of a sentence ("Just", "japanTextVideoeditor"): the
      // locales keep it blank too. In en a blank value is an error only for a key that no code uses.
      const glue = locale === REFERENCE ? isUsed(key) : ref.get(key).trim() === '';
      if (!glue) p.empty.push(key);
      return;
    }
    if (locale === REFERENCE) return;
    const en = ref.get(key);
    if (en.trim() === '') return;
    const ph = placeholdersOf(value);
    const phEn = placeholdersOf(en);
    if (!sameSet(ph, phEn)) {
      p.placeholders.push(key);
      detail.placeholders[key] = 'en: ' + setText(phEn) + '; ' + locale + ': ' + setText(ph);
    }
    const tg = tagsOf(value);
    const tgEn = tagsOf(en);
    if (!sameSet(tg, tgEn)) {
      p.tags.push(key);
      detail.tags[key] = 'en: ' + setText(tgEn) + '; ' + locale + ': ' + setText(tg);
    }
    if (value.trim() === en.trim() && isTranslatable(en)) p.identical.push(key);
  });
  p.detail = detail;
  return p;
}

// ------------------------------------------------------------------ reviewed "same as English" list

// scripts/i18n-same-as-en.json: { "<locale>": ["key", ...], ... }, each list sorted. The keys are values
// that were reviewed and are meant to stay identical to English. Edited by people, never written by this script.
function loadSameAsEn(locales) {
  const res = { exists: false, lists: {}, structural: [] };
  const fail = (message, line) => res.structural.push({ locale: null, file: SAME_NAME, type: 'same-as-en', message: message, line: line });
  if (!fs.existsSync(SAME_FILE)) return res;
  res.exists = true;
  let text;
  try {
    text = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(fs.readFileSync(SAME_FILE));
  } catch (e) {
    fail('not valid UTF-8');
    return res;
  }
  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    fail('invalid JSON: ' + e.message);
    return res;
  }
  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    fail('must be an object {"<locale>": ["key", ...]}');
    return res;
  }
  findDuplicateKeys(text).forEach((d) => fail('locale ' + JSON.stringify(d.key) + ' is listed twice (lines ' + d.lines.join(', ') + ')'));
  Object.keys(data).forEach((locale) => {
    const list = data[locale];
    if (locale === REFERENCE) return fail('"' + REFERENCE + '" is the reference and cannot have a list');
    if (locales.indexOf(locale) === -1) return fail('unknown locale ' + JSON.stringify(locale) + ' (folders in src/locales: ' + locales.join(', ') + ')');
    if (!Array.isArray(list) || list.some((k) => typeof k !== 'string')) return fail(locale + ': must be an array of strings');
    const seen = new Set();
    list.forEach((k, i) => {
      if (seen.has(k)) fail(locale + ': key listed twice: ' + JSON.stringify(k));
      seen.add(k);
      if (i > 0 && !(list[i - 1] < k) && list[i - 1] !== k) fail(locale + ': list is not sorted at ' + JSON.stringify(k) + ' (after ' + JSON.stringify(list[i - 1]) + ')');
    });
    res.lists[locale] = list;
  });
  return res;
}

// ------------------------------------------------------------------ baseline

function loadBaseline() {
  if (!fs.existsSync(BASELINE_FILE)) return { exists: false, locales: {} };
  let data;
  try {
    data = JSON.parse(fs.readFileSync(BASELINE_FILE, 'utf8'));
  } catch (e) {
    throw new Error(BASELINE_NAME + ' is not valid JSON: ' + e.message);
  }
  if (!data || typeof data.locales !== 'object' || data.locales === null) {
    throw new Error(BASELINE_NAME + ' has no "locales" object');
  }
  return { exists: true, locales: data.locales };
}

function baselineSet(baseline, locale, type) {
  const l = baseline.locales[locale];
  return new Set(l && Array.isArray(l[type]) ? l[type] : []);
}

// Rewrites the baseline. Locales that were not checked (not selected with --locale, or their file
// cannot be read) keep their old entries.
function writeBaseline(report, previous) {
  const locales = {};
  Object.keys(previous.locales).forEach((l) => (locales[l] = previous.locales[l]));
  report.locales.forEach((r) => {
    if (!r.checked) return;
    delete locales[r.locale];
    const entry = {};
    ERROR_TYPES.forEach((t) => {
      if (r.problems[t].length) entry[t] = r.problems[t].slice().sort();
    });
    if (Object.keys(entry).length) locales[r.locale] = entry;
  });
  const sorted = {};
  Object.keys(locales).sort().forEach((l) => (sorted[l] = locales[l]));
  const out = {
    description:
      'Known translation problems that scripts/check-i18n.js tolerates. Generated: run "node scripts/check-i18n.js --update-baseline". ' +
      'Fix problems and regenerate to make the baseline smaller; do not add entries by hand. Structural errors (invalid JSON, duplicate keys) are never listed here.',
    locales: sorted,
  };
  fs.writeFileSync(BASELINE_FILE, JSON.stringify(out, null, 2) + '\n');
}

// ------------------------------------------------------------------ report

function buildReport(opts, locales, baseline, same) {
  const files = locales.map(readLocale);
  const byLocale = new Map(files.map((f) => [f.locale, f]));
  const refFile = byLocale.get(REFERENCE);
  const selected = opts.locales || locales;
  const structural = [];
  files.forEach((f) => {
    if (selected.indexOf(f.locale) !== -1 || f.locale === REFERENCE) f.structural.forEach((s) => structural.push(s));
  });

  const useBaseline = !opts.strict;
  const code = scanCode();
  const ref = refFile && refFile.entries;
  same.structural.forEach((s) => structural.push(s));
  const report = { locales: [], structural: structural, warnings: {}, code: { files: code.fileCount }, ok: true };

  selected.forEach((locale) => {
    const f = byLocale.get(locale);
    const r = { locale: locale, file: f.file, checked: false, keys: f.entries ? f.entries.size : 0, structural: f.structural.length, problems: {}, baselined: {}, stale: {}, newCount: 0, baselinedCount: 0, identical: [], accepted: [], staleAccepted: [], detail: {} };
    ERROR_TYPES.forEach((t) => {
      r.problems[t] = [];
      r.baselined[t] = [];
      r.stale[t] = [];
    });
    if (f.entries && ref) {
      r.checked = true;
      const p = compare(locale, f.entries, ref, (key) => appearsAsLiteral(code.text, key));
      ERROR_TYPES.forEach((t) => {
        const known = useBaseline ? baselineSet(baseline, locale, t) : new Set();
        r.problems[t] = p[t];
        r.baselined[t] = p[t].filter((k) => known.has(k));
        const now = new Set(p[t]);
        r.stale[t] = Array.from(known).filter((k) => !now.has(k));
        r.newCount += p[t].length - r.baselined[t].length;
        r.baselinedCount += r.baselined[t].length;
      });
      const listed = new Set(same.lists[locale] || []);
      r.identical = p.identical.filter((k) => !listed.has(k));
      r.accepted = p.identical.filter((k) => listed.has(k));
      (same.lists[locale] || []).forEach((k) => {
        let reason = null;
        if (isMarker(k)) reason = 'section marker, not a translation';
        else if (!ref.has(k)) reason = 'key is not in ' + REFERENCE + ' any more';
        else if (!f.entries.has(k)) reason = 'key is not in ' + locale + ' any more';
        else if (f.entries.get(k).trim() !== ref.get(k).trim()) reason = 'value is no longer identical to ' + REFERENCE;
        if (reason) r.staleAccepted.push({ key: k, reason: reason });
      });
      r.detail = p.detail;
    }
    report.locales.push(r);
  });

  // warnings about the keys and the code
  report.warnings.unreferenced = [];
  report.warnings.missingFromEn = [];
  if (ref) {
    ref.forEach((v, key) => {
      if (!isMarker(key) && !appearsAsLiteral(code.text, key)) report.warnings.unreferenced.push(key);
    });
    code.used.forEach((fileSet, key) => {
      if (isMarker(key) || ref.has(key) || !isTranslatable(key)) return;
      report.warnings.missingFromEn.push({ key: key, files: Array.from(fileSet).sort() });
    });
    report.warnings.missingFromEn.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
  }

  const anyNew = report.locales.some((r) => r.newCount > 0);
  const anyChecked = report.locales.some((r) => r.checked);
  const unchecked = report.locales.some((r) => !r.checked);
  report.ok = !structural.length && !anyNew && !unchecked && !!ref && anyChecked;
  return report;
}

function trunc(s, n) {
  s = String(s).replace(/\r?\n/g, '\\n');
  return s.length > n ? s.slice(0, n - 3) + '...' : s;
}

function table(rows) {
  const widths = rows[0].map((_, c) => Math.max.apply(null, rows.map((r) => String(r[c]).length)));
  return rows
    .map((r, i) => {
      const line = r.map((cell, c) => (c === 0 ? String(cell).padEnd(widths[c]) : String(cell).padStart(widths[c]))).join('  ');
      return i === 0 ? line + '\n' + widths.map((w) => '-'.repeat(w)).join('  ') : line;
    })
    .join('\n');
}

function printHuman(report, opts, baseline) {
  const out = [];
  const strict = opts.strict;
  out.push('i18n check: ' + report.locales.length + ' locale(s) against "' + REFERENCE + '", ' + report.code.files + ' code files scanned');
  out.push('Section markers (keys like "****COMMON****") are comments: ignored by every check except duplicate keys.');
  out.push(
    strict
      ? 'Mode: --strict, the baseline is ignored.'
      : baseline.exists
        ? 'Mode: default, problems listed in ' + BASELINE_NAME + ' are tolerated.'
        : 'Mode: default, but ' + BASELINE_NAME + ' does not exist, so every problem is new (create it with --update-baseline).'
  );
  out.push('');

  if (report.structural.length) {
    out.push('STRUCTURAL ERRORS (never baselined, always fail)');
    report.structural.forEach((s) => out.push('  ' + s.file + (s.line ? ':' + s.line : '') + ': ' + s.message));
    out.push('');
  }

  const rows = [['locale', 'keys', 'struct', 'missing', 'extra', 'empty', 'placeh.', 'tags', 'identical', 'accepted', 'new', 'baselined']];
  report.locales.forEach((r) => {
    if (!r.checked) {
      rows.push([r.locale, '-', r.structural, 'not checked', '', '', '', '', '', '', '', '']);
      return;
    }
    rows.push([r.locale, r.keys, r.structural, r.problems.missing.length, r.problems.extra.length, r.problems.empty.length, r.problems.placeholders.length, r.problems.tags.length, r.identical.length, r.accepted.length, r.newCount, strict ? '-' : r.baselinedCount]);
  });
  out.push(table(rows));
  out.push('');
  out.push('missing/extra/empty/placeh./tags are errors; "identical" (same text as en) is only a warning; "accepted" = identical values listed as intended in ' + SAME_NAME + ' (not counted in "identical"). "new" = errors not in the baseline.');
  out.push('');

  report.locales.forEach((r) => {
    if (!r.checked) return;
    const lines = [];
    ERROR_TYPES.forEach((t) => {
      const known = new Set(r.baselined[t]);
      const shown = r.problems[t].filter((k) => opts.verbose || !known.has(k));
      if (!shown.length) return;
      lines.push('  ' + ERROR_TITLES[t] + ': ' + shown.length + (opts.verbose && known.size ? ' (' + known.size + ' baselined)' : ''));
      shown.forEach((k) => {
        const note = r.detail[t] && r.detail[t][k] ? '  [' + r.detail[t][k] + ']' : '';
        lines.push('    ' + (known.has(k) ? '(baselined) ' : '') + JSON.stringify(trunc(k, 100)) + note);
      });
    });
    if (lines.length) {
      out.push('== ' + r.locale + ' (' + r.file + '): ' + (opts.verbose || strict ? 'errors' : 'new errors') + ' ==');
      lines.forEach((l) => out.push(l));
      out.push('');
    }
  });

  // baseline entries that are not problems any more
  const staleLines = [];
  report.locales.forEach((r) => {
    const n = ERROR_TYPES.reduce((s, t) => s + r.stale[t].length, 0);
    if (n) staleLines.push('  ' + r.locale + ': ' + n);
  });
  if (!strict && staleLines.length) {
    out.push('Baseline entries that are fixed now (run --update-baseline to drop them):');
    staleLines.forEach((l) => out.push(l));
    out.push('');
  }

  // warnings
  out.push('WARNINGS (never fail)');
  const list = (title, items, fmt) => {
    out.push('  ' + title + ': ' + items.length);
    const cut = opts.verbose ? items.length : Math.min(items.length, WARN_LIMIT);
    items.slice(0, cut).forEach((x) => out.push('    ' + fmt(x)));
    if (cut < items.length) out.push('    ... and ' + (items.length - cut) + ' more (--verbose lists all, --json has everything)');
  };
  list('English keys that appear nowhere in src/ or static/ as a string literal', report.warnings.unreferenced, (k) => JSON.stringify(trunc(k, 100)));
  list('keys used as t("...") in the code but missing from ' + REFERENCE, report.warnings.missingFromEn, (x) => JSON.stringify(trunc(x.key, 80)) + '  in ' + x.files.slice(0, 3).join(', ') + (x.files.length > 3 ? ' (+' + (x.files.length - 3) + ')' : ''));
  report.locales.forEach((r) => {
    if (r.checked && r.locale !== REFERENCE) list(r.locale + ': values identical to ' + REFERENCE, r.identical, (k) => JSON.stringify(trunc(k, 100)));
  });
  report.locales.forEach((r) => {
    if (r.staleAccepted.length) list(r.locale + ': stale entries in ' + SAME_NAME + ' (remove them)', r.staleAccepted, (x) => JSON.stringify(trunc(x.key, 100)) + '  [' + x.reason + ']');
  });
  out.push('');

  const newTotal = report.locales.reduce((s, r) => s + r.newCount, 0);
  if (report.ok) out.push('OK: no ' + (strict ? '' : 'new ') + 'errors.');
  else if (report.structural.length) out.push('FAILED: ' + report.structural.length + ' structural error(s)' + (newTotal ? ' and ' + newTotal + ' ' + (strict ? '' : 'new ') + 'error(s)' : '') + '.');
  else out.push('FAILED: ' + newTotal + ' ' + (strict ? '' : 'new ') + 'error(s)' + (strict ? '' : ' that are not in the baseline') + '.');
  console.log(out.join('\n'));
}

function jsonReport(report, opts, baseline, ref, same) {
  const out = {
    reference: REFERENCE,
    strict: opts.strict,
    baselineFile: opts.strict || !baseline.exists ? null : BASELINE_NAME,
    ok: report.ok,
    structuralErrors: report.structural,
    summary: {},
    locales: {},
    warnings: {
      unreferencedKeys: report.warnings.unreferenced,
      keysUsedInCodeMissingFromReference: report.warnings.missingFromEn,
      staleSameAsEn: [],
    },
    sameAsEnFile: same.exists ? SAME_NAME : null,
  };
  report.locales.forEach((r) => {
    const counts = { checked: r.checked, keys: r.keys, structural: r.structural, identical: r.identical.length, accepted: r.accepted.length, new: r.newCount, baselined: r.baselinedCount };
    ERROR_TYPES.forEach((t) => (counts[t] = r.problems[t].length));
    out.summary[r.locale] = counts;
    const loc = { identical: r.identical, acceptedIdentical: r.accepted, staleSameAsEn: r.staleAccepted };
    r.staleAccepted.forEach((x) => out.warnings.staleSameAsEn.push({ locale: r.locale, key: x.key, reason: x.reason }));
    ERROR_TYPES.forEach((t) => {
      const known = new Set(r.baselined[t]);
      loc[t] = r.problems[t].map((k) => {
        const item = { key: k, baselined: known.has(k) };
        if (t === 'missing' && ref) item.en = ref.get(k);
        if (r.detail[t] && r.detail[t][k]) item.detail = r.detail[t][k];
        return item;
      });
    });
    loc.staleBaseline = {};
    ERROR_TYPES.forEach((t) => {
      if (r.stale[t].length) loc.staleBaseline[t] = r.stale[t];
    });
    out.locales[r.locale] = loc;
  });
  console.log(JSON.stringify(out, null, 2));
}

// ------------------------------------------------------------------ main

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (e) {
    console.error('check-i18n: ' + e.message + '\n\n' + HELP);
    return 2;
  }
  if (opts.help) {
    console.log(HELP);
    return 0;
  }
  try {
    const locales = discoverLocales();
    if (locales.indexOf(REFERENCE) === -1) throw new Error('the reference locale folder "' + REFERENCE + '" is not in src/locales');
    if (opts.locales) {
      const unknown = opts.locales.filter((l) => locales.indexOf(l) === -1);
      if (unknown.length) throw new Error('unknown locale: ' + unknown.join(', ') + ' (available: ' + locales.join(', ') + ')');
    }
    const baseline = loadBaseline();
    const same = loadSameAsEn(locales);
    const report = buildReport(opts, locales, baseline, same);
    const refEntries = readLocale(REFERENCE).entries;

    if (opts.update) {
      writeBaseline(report, baseline);
      const log = opts.json ? console.error : console.log;
      const total = report.locales.reduce((n, r) => n + ERROR_TYPES.reduce((m, t) => m + r.problems[t].length, 0), 0);
      log('Wrote ' + BASELINE_NAME + ': ' + total + ' problem(s) from ' + report.locales.filter((r) => r.checked).length + ' locale(s).');
      if (report.structural.length) {
        log('NOT clean: ' + report.structural.length + ' structural error(s) are never baselined and still fail the check:');
        report.structural.slice(0, 10).forEach((s) => log('  ' + s.file + (s.line ? ':' + s.line : '') + ': ' + s.message));
        if (report.structural.length > 10) log('  ... and ' + (report.structural.length - 10) + ' more (run without --update-baseline to list them)');
        return 1;
      }
      return 0;
    }

    if (opts.listIdentical) {
      const r = report.locales[0];
      if (!r.checked || same.structural.length) {
        console.error('check-i18n: cannot list, there are structural errors:');
        report.structural.forEach((x) => console.error('  ' + x.file + (x.line ? ':' + x.line : '') + ': ' + x.message));
        return 1;
      }
      const wanted = new Set(r.identical);
      const unused = new Set(report.warnings.unreferenced);
      const items = [];
      let skipped = 0;
      refEntries.forEach((v, key) => {
        if (!wanted.has(key)) return;
        if (unused.has(key)) skipped++;
        else items.push({ key: key, enValue: v, value: v });
      });
      if (opts.json) console.log(JSON.stringify({ locale: r.locale, file: SAME_NAME, identical: items }, null, 2));
      else {
        items.forEach((x) => console.log('key: ' + JSON.stringify(x.key) + '   en value: ' + JSON.stringify(x.enValue)));
        console.error(items.length + ' value(s) of ' + r.locale + ' are identical to ' + REFERENCE + ' and not in ' + SAME_NAME + ' (shown in the order of ' + REFERENCE + ').');
        if (skipped) console.error(skipped + ' more identical key(s) are not shown because no code uses them.');
        console.error('To accept the ones that should stay English, add their keys to the "' + r.locale + '" list in that file; the list must be sorted.');
      }
      return 0;
    }

    if (opts.json) jsonReport(report, opts, baseline, refEntries, same);
    else printHuman(report, opts, baseline);
    return report.ok ? 0 : 1;
  } catch (e) {
    console.error('check-i18n: ' + e.message);
    return 2;
  }
}

process.exitCode = main();
