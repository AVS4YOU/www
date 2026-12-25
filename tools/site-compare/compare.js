#!/usr/bin/env node
// Compares two running copies of www.avs4you.com address by address: see README.md.
const path = require("path");
const { parseArgs } = require("util");
const { buildAddresses, siteUrl, defaultLocale } = require("./lib/addresses");
const { compareHtml, compareAssets } = require("./lib/html-level");
const { compareFiles } = require("./lib/files-level");
const { groupFindings } = require("./lib/group");
const { buildReport, writeReport, KIND_NAMES, FILE_KIND_NAMES } = require("./lib/report");

const ALL_KINDS = { ...KIND_NAMES, ...FILE_KIND_NAMES };

const HELP = `node compare.js --a <reference URL> --b <candidate URL> [options]

  --pages downloads,index   only these pages (index is the home page, 404 the not-found page);
                            "none" with --files: no pages at all
  --locales en,de,jp        only these locales
  --assets                  also check that every file the pages need opens and has no capital letters
  --files                   also compare robots.txt, the sitemaps and the files of Client/static
  --layout                  also compare the pages in Chrome or Edge; needs --pages, locales default to en
  --widths 1280,375         widths for --layout
  --ignore lang,image-file  kinds of difference not to compare (names: ${Object.keys(ALL_KINDS).join(", ")})
  --concurrency 8           addresses at a time (one request to each copy)
  --browsers 3              pages at a time for --layout
  --out <folder>            where to write report.md and report.json (default: reports/<time>)

Exit code: 0 nothing differs, 1 something differs, 2 the comparison did not run.`;

const readOptions = () => {
  const text = { type: "string" }, flag = { type: "boolean", default: false };
  const { values } = parseArgs({ options: {
    a: text, b: text, pages: text, locales: text, widths: { ...text, default: "1280,375" }, ignore: { ...text, default: "" }, out: text,
    concurrency: { ...text, default: "8" }, browsers: { ...text, default: "3" }, assets: flag, files: flag, layout: flag, help: { ...flag, short: "h" },
  } });
  if (values.help) return null;
  const base = name => {
    if (!values[name]) throw new Error(`--${name} is missing: the address of a copy of the site`);
    const url = new URL(values[name]);
    if (!/^https?:$/.test(url.protocol) || url.pathname !== "/" || url.search) throw new Error(`--${name} must look like http://localhost:3101, without a path`);
    return url.origin;
  };
  const number = (name, value) => {
    if (!/^[1-9]\d*$/.test(value)) throw new Error(`--${name}: "${value}" is not a number`);
    return Number(value);
  };
  const ignore = values.ignore.split(",").map(name => name.trim()).filter(Boolean);
  const wrong = ignore.filter(name => !ALL_KINDS[name]);
  if (wrong.length) throw new Error(`--ignore: no such kind: ${wrong.join(", ")}`);
  if (values.layout && !values.pages) throw new Error('--layout needs --pages (a browser is slow: choose the pages, or write "--pages all")');
  if (values.pages === "none" && (!values.files || values.layout)) throw new Error('"--pages none" is only for --files without --layout');
  return {
    a: base("a"), b: base("b"), siteUrl, ignore, assets: values.assets, files: values.files, layout: values.layout,
    pages: values.pages, locales: values.locales || (values.layout ? defaultLocale : undefined),
    widths: values.widths.split(",").map(width => number("widths", width.trim())),
    concurrency: number("concurrency", values.concurrency), browsers: number("browsers", values.browsers),
    startedAt: new Date().toISOString(), out: values.out,
  };
};

// On stderr, so that the summary on stdout stays clean. "note" describes the item that is done: with it
// every item gets a line; without it there is a counter, or a line for every hundred in a file or a pipe.
const progress = what => (done, total, note) => {
  if (note) process.stderr.write(`${what} ${done} of ${total}: ${note}\n`);
  else if (!process.stderr.isTTY) { if (done % 100 === 0 || done === total) process.stderr.write(`${what}: ${done} of ${total}\n`); }
  else process.stderr.write(`\r${what}: ${done} of ${total}${done === total ? "\n" : ""}`);
};

const main = async () => {
  const options = readOptions();
  if (!options) { console.log(HELP); return 0; }
  const items = buildAddresses(options);
  const started = Date.now();

  const results = await compareHtml(items, options, progress("HTML"));
  const assets = options.assets ? await compareAssets(results, options) : null;
  results.forEach(result => { result.findings = result.findings.filter(({ kind }) => !options.ignore.includes(kind)); });
  const files = options.files ? await compareFiles(options, progress("Files")) : null;
  const layout = options.layout ? await require("./lib/layout-level").compareLayout(items, options, progress("Browser")) : null;

  const seconds = Math.round((Date.now() - started) / 1000);
  const report = buildReport({ options, results, groups: groupFindings(results), assets, files, layout, seconds });
  const folder = options.out ? path.resolve(options.out) : path.join(__dirname, "reports", options.startedAt.slice(0, 19).replace(/[:T]/g, "-"));
  writeReport(folder, report);
  console.log(report.console);
  console.log(`\n${report.ok ? "Nothing differs." : "There are differences."} Report: ${path.join(folder, "report.md")}`);
  return report.ok ? 0 : 1;
};

// An explicit exit: whatever a broken browser has left open must not keep the process alive. Playwright
// kills its browser when the process exits.
const exit = code => process.stdout.write("", () => process.exit(code));

main().then(exit, error => {
  console.error(`Error: ${error.message}\n\nnode compare.js --help shows the options`);
  exit(2);
});
