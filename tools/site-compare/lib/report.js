// The console summary, report.md and report.json.
const fs = require("fs");
const path = require("path");

const KIND_NAMES = {
  status: "HTTP status", "not-opened": "Not opened on either side", title: "<title>", description: "Meta description", keywords: "Meta keywords",
  meta: "Other meta tags", canonical: "Canonical link", hreflang: "hreflang links", lang: "<html lang>", "body-class": "Class of <body>",
  heading: "Headings h1-h3", text: "Visible text", link: "Links (href and id)", id: "id of other elements", image: "Pictures: number and alt",
  "image-file": "Pictures: file name", field: "Form fields and buttons", script: "Analytics and other scripts", iframe: "iframe (GTM noscript and others)",
  stylesheet: "External style sheets (fonts)", file: "Files the page needs",
};
const FILE_KIND_NAMES = { robots: "robots.txt", sitemap: "Sitemaps", static: "Files of Client/static" };
const CONSOLE_LINES = 25;

// Long values are cut around the first place where they differ
const shorten = (a, b, limit) => {
  let start = 0;
  if (a !== null && b !== null) while (start < a.length && a[start] === b[start]) start++;
  const from = start > limit / 2 ? start - Math.floor(limit / 3) : 0;
  const cut = text => (text === null ? null : (from > 0 ? "…" : "") + text.slice(from, from + limit) + (text.length > from + limit ? "…" : ""));
  return [cut(a), cut(b)];
};

const list = (names, total, what) => (names.length === total && total > 1 ? `all ${total} ${what}` : names.length > 4 ? `${names.length} ${what} (${names.slice(0, 3).join(", ")}, ...)` : names.join(", "));

const buildReport = ({ options, results, groups, assets, files, layout, seconds }) => {
  const pages = new Set(results.map(result => result.page)), locales = new Set(results.map(result => result.locale));
  const different = results.filter(result => result.findings.length);
  const where = group => `${list(group.pages, pages.size, "pages")} | ${list(group.locales, locales.size, "locales")}`;
  const kinds = Object.keys(KIND_NAMES).map(kind => {
    const own = groups.filter(group => group.kind === kind);
    const addresses = new Set(own.flatMap(group => group.addresses));
    return { kind, name: KIND_NAMES[kind], distinct: own.length, addresses: addresses.size, pages: new Set(own.flatMap(group => group.pages)).size };
  }).filter(({ distinct }) => distinct);

  const opened = results.filter(({ a, b }) => a.status === 200 && b.status === 200);
  const sum = (side, key) => opened.reduce((total, result) => total + result[side][key], 0);
  const average = (side, key) => (opened.length ? Math.round(sum(side, key) / opened.length / 1024) : 0);
  const size = { addresses: opened.length, averageKb: { a: { html: average("a", "bytes"), gzip: average("a", "gzip") }, b: { html: average("b", "bytes"), gzip: average("b", "gzip") } } };
  const views = layout ? layout.views : [];
  const badViews = views.filter(view => view.problems.length);
  const ok = !different.length && !badViews.length && !(files && files.findings.length);

  const facts = {
    a: options.a, b: options.b, startedAt: options.startedAt, seconds, ignored: options.ignore,
    addresses: results.length, identical: results.length - different.length, different: different.length, ok,
  };
  const sizeLine = `HTML size, average of ${size.addresses} addresses: A ${size.averageKb.a.html} KB (gzip ${size.averageKb.a.gzip}), B ${size.averageKb.b.html} KB (gzip ${size.averageKb.b.gzip})`;
  const knownProblem = new Set(assets ? assets.a.problems.map(({ name, problem }) => name + problem) : []);
  const newProblems = assets ? assets.b.problems.filter(({ name, problem }) => !knownProblem.has(name + problem)) : [];
  const assetsLine = assets && `Files B needs: ${assets.b.checked} checked, ${newProblems.length} problems only in B, ${assets.b.problems.length - newProblems.length} on both sides`;

  const filesLine = files && `Files of Client/static: ${files.static.compared} compared, ${files.static.sameByChecksum} the same by checksum, ${files.static.sameBySize} the same by size only, ${files.static.different} different; ${files.capitals.length} not compared (capital letters)`;
  // "sitemap-pages.xml: addresses only in A: 3"
  const findingTitle = ({ subject, problem, items }) => `${subject}: ${problem}${items.length > 1 ? `: ${items.length}` : ""}`;
  const example = ({ address, a, b }, limit) => { const [x, y] = shorten(a, b, limit); return `${address ? `${address}: ` : ""}${x === null ? "(absent)" : x} -> ${y === null ? "(absent)" : y}`; };

  // ---- console
  const out = [];
  out.push("", `A ${options.a}`, `B ${options.b}`, "");
  out.push(facts.addresses ? `${facts.addresses} addresses: ${facts.identical} identical, ${facts.different} different (${seconds} s)` : `No pages compared (${seconds} s)`);
  if (options.ignore.length) out.push(`Not compared: ${options.ignore.join(", ")}`);
  if (facts.addresses) out.push(sizeLine);
  if (assets) out.push(assetsLine);
  if (kinds.length) {
    out.push("", "By kind of difference:");
    kinds.forEach(({ name, distinct, addresses, pages: count }) => out.push(`  ${name.padEnd(36)} ${String(distinct).padStart(5)} distinct, ${addresses} addresses, ${count} pages`));
    out.push("", "Distinct differences, the most frequent first (a translated text counts once):");
    groups.slice(0, CONSOLE_LINES).forEach(group => {
      const [a, b] = shorten(group.a, group.b, 90);
      out.push(`  [${group.kind}] ${where(group)}`, `      A: ${a === null ? "(absent)" : a}`, `      B: ${b === null ? "(absent)" : b}`);
    });
    if (groups.length > CONSOLE_LINES) out.push(`  ... and ${groups.length - CONSOLE_LINES} more in the report`);
  }
  if (files) {
    out.push("", `robots.txt, sitemaps and files: ${files.findings.length ? `${files.findings.length} kinds of difference` : "the same"}`, `  ${filesLine}`);
    files.findings.forEach(finding => out.push(`  [${finding.kind}] ${findingTitle(finding)}`, `      for example ${example(finding.items[0], 90)}`));
  }
  if (layout) {
    out.push("", `Layout (${layout.browser}): ${views.length} views, ${views.length - badViews.length} the same, ${badViews.length} different`);
    views.forEach(view => {
      const { elements } = view;
      out.push(`  ${view.address} at ${view.width} px: ${elements ? `${elements.a} / ${elements.b} elements, ${elements.exact} exact, ${elements.shifted} within 1 px, ${elements.changed.length} changed, ${elements.moved.length} moved, ${elements.onlyA.length} only in A, ${elements.onlyB.length} only in B` : "not opened"}`);
      view.problems.filter(({ kind }) => kind !== "elements").forEach(({ kind, text }) => out.push(`      ${kind}: ${text.slice(0, 200)}`));
    });
  }

  // ---- report.md
  const md = [];
  const code = text => (text === null ? "*(absent)*" : text === "" ? "*(empty)*" : "`` " + text + " ``");
  md.push("# Site comparison", "", `- A (reference): ${options.a}`, `- B (candidate): ${options.b}`, `- Started ${options.startedAt}, took ${seconds} s`);
  md.push(`- **${facts.addresses} addresses: ${facts.identical} identical, ${facts.different} different**`);
  if (options.ignore.length) md.push(`- Not compared (\`--ignore\`): ${options.ignore.join(", ")}`);
  md.push(`- ${sizeLine}`);
  if (assets) md.push(`- ${assetsLine}`);
  if (kinds.length) {
    md.push("", "## By kind", "", "| Kind | `--ignore` name | Distinct differences | Addresses | Pages |", "|---|---|---|---|---|");
    kinds.forEach(({ kind, name, distinct, addresses, pages: count }) => md.push(`| ${name.replace("<", "&lt;").replace(">", "&gt;")} | \`${kind}\` | ${distinct} | ${addresses} | ${count} |`));
    md.push("", "## Distinct differences", "", "One entry is one difference on all the pages and locales where it is found; for a translated text the", "example is the first locale.");
    kinds.forEach(({ kind, name }) => {
      md.push("", `### ${name.replace("<", "&lt;").replace(">", "&gt;")}`, "");
      groups.filter(group => group.kind === kind).forEach(group => {
        const [a, b] = shorten(group.a, group.b, 300);
        md.push(`- **${where(group)}** (${group.addresses.length} addresses, for example \`${group.addresses[0]}\`)`, `  - A: ${code(a)}`, `  - B: ${code(b)}`);
      });
    });
    md.push("", "## By page", "", "| Page | Different addresses | Kinds |", "|---|---|---|");
    [...pages].forEach(page => {
      const own = different.filter(result => result.page === page);
      if (!own.length) return;
      const count = {};
      own.forEach(({ findings }) => new Set(findings.map(({ kind }) => kind)).forEach(kind => { count[kind] = (count[kind] || 0) + 1; }));
      md.push(`| ${page} | ${own.length} of ${results.filter(result => result.page === page).length} | ${Object.entries(count).map(([kind, n]) => `${kind} ${n}`).join(", ")} |`);
    });
  }
  if (assets) {
    const table = (title, problems) => {
      if (!problems.length) return;
      md.push("", `### ${title}`, "", "| File | Problem | Pages |", "|---|---|---|");
      problems.forEach(({ file, problem, pages: users }) => md.push(`| \`${file.replaceAll("|", "%7C")}\` | ${problem} | ${users.length}, for example \`${users[0]}\` |`));
    };
    if (assets.b.problems.length) md.push("", "## Files with a problem");
    table("Only in B (counted as differences)", newProblems);
    table("On both sides (not counted)", assets.b.problems.filter(problem => !newProblems.includes(problem)));
  }
  if (files) {
    md.push("", "## robots.txt, sitemaps and files", "", `${filesLine}.`, "");
    if (!files.findings.length) md.push("Nothing differs.");
    files.findings.forEach(finding => {
      md.push(`- **${findingTitle(finding)}**`);
      finding.items.slice(0, 10).forEach(item => md.push(`  - ${code(example(item, 200))}`));
      if (finding.items.length > 10) md.push(`  - ... ${finding.items.length - 10} more in report.json`);
    });
    if (files.sizeOnly.length) md.push("", `The same by size only (over 1 MB and no checksum from the server): ${files.sizeOnly.map(file => code("/" + file)).join(", ")}.`);
    if (files.capitals.length) md.push("", "Not counted: the site cannot serve these files, because it lowercases the path of a request:", "", ...files.capitals.map(file => `- ${code("/" + file)}`));
  }
  if (layout) {
    md.push("", `## Layout (${layout.browser})`, "", "| Address | Width | Elements A / B | Exact | Within 1 px | Changed | Moved | Only A / B | Page height A / B |", "|---|---|---|---|---|---|---|---|---|");
    views.forEach(({ address, width, elements: e, pageHeight: h }) => md.push(e ? `| ${address} | ${width} | ${e.a} / ${e.b} | ${e.exact} | ${e.shifted} | ${e.changed.length} | ${e.moved.length} | ${e.onlyA.length} / ${e.onlyB.length} | ${h.a} / ${h.b} |` : `| ${address} | ${width} | not opened | | | | | | |`));
    views.filter(view => view.problems.length || view.notes.length).forEach(view => {
      md.push("", `### ${view.address} at ${view.width} px`, "");
      view.problems.forEach(({ kind, text }) => md.push(`- **${kind}**: ${code(text)}`));
      view.notes.forEach(text => md.push(`- not counted: ${code(text)}`));
      if (!view.elements) return;
      const part = (title, lines) => {
        if (!lines.length) return;
        md.push("", title, "");
        lines.slice(0, 60).forEach(line => md.push(`- ${line}`));
        if (lines.length > 60) md.push(`- ... ${lines.length - 60} more in report.json`);
      };
      const line = ({ element, changes }) => `${code(element)}: ${changes.join("; ")}`;
      part("Look different:", view.elements.changed.map(line));
      part("Only in A:", view.elements.onlyA.map(code));
      part("Only in B:", view.elements.onlyB.map(code));
      part("Moved up or down (usually the result of a difference above):", view.elements.moved.map(line));
    });
    const blocked = [...new Set(views.flatMap(({ blocked: hosts }) => (hosts ? [...hosts.a, ...hosts.b] : [])))].sort();
    if (blocked.length) md.push("", `Requests to these hosts were blocked on both sides: ${blocked.join(", ")}.`);
  }
  md.push("");

  const json = {
    summary: { ...facts, size, kinds }, groups, assets, files, layout,
    addresses: results.map(({ assetsA, assetsB, expectMissing, ...result }) => result),
  };
  return { ok, console: out.join("\n"), markdown: md.join("\n"), json };
};

const writeReport = (folder, report) => {
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, "report.md"), report.markdown);
  fs.writeFileSync(path.join(folder, "report.json"), JSON.stringify(report.json, null, 1));
};

module.exports = { buildReport, writeReport, KIND_NAMES, FILE_KIND_NAMES };
