#!/usr/bin/env node
/*
 * Writes the design-system page: one static HTML file with every token of src/styles/tokens.scss and the
 * files that use it most. The values are read from the code at each run, so the page cannot drift from it.
 *
 * Plain Node.js, no dependencies, CommonJS; works on Node 12 and later. Not part of the site build.
 * Run `node scripts/design-system-page.js --help` for the options, see README.md, "Design tokens".
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { readTokens, sourceFiles, tokensUsedIn } = require('./design-tokens');

const DEFAULT_OUT = 'design-system.html';
const FILES_SHOWN = 3;

const HELP = `Usage: node scripts/design-system-page.js [file]

Writes the design-system page of the site to [file] (default: ${DEFAULT_OUT} in the current folder).
The file is generated: do not commit it and do not put it into static/ or public/.`;

const KIND_NOTES = {
  colour: 'Choose by role: the same value may exist as a background and as a text colour.',
  'font-family': 'Every page is set in Open Sans; Montserrat belongs to the landing and offer pages.',
  'font-size': 'The size props of Text and Button are numbers and are not counted here.',
  'font-weight': '',
  breakpoint: 'Used in media queries, mostly as (max-width: ...).',
  container: '',
  radius: '',
  shadow: '',
  spacing: 'For new blocks. The paddings and margins of the old pages are literals and are not counted here.',
};

const escapeHtml = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// token name -> { total, files: [[file, uses], ...] sorted by uses }
function countUses(groups) {
  const uses = new Map();
  groups.forEach(({ tokens }) => tokens.forEach(token => uses.set(token.name, new Map())));
  const byJsName = new Map();
  groups.forEach(({ tokens }) => tokens.forEach(token => byJsName.set(token.jsName, token.name)));
  sourceFiles().forEach(([file, text]) => {
    const names = file.endsWith('.scss')
      ? (text.match(/\$[a-z][a-z0-9-]*/g) || []).map(name => name.slice(1))
      : tokensUsedIn(text).map(name => byJsName.get(name));
    names.filter(name => uses.has(name)).forEach(name => {
      const files = uses.get(name);
      files.set(file, (files.get(file) || 0) + 1);
    });
  });
  const result = {};
  uses.forEach((files, name) => {
    const list = [...files].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
    result[name] = { total: list.reduce((sum, [, count]) => sum + count, 0), files: list };
  });
  return result;
}

// What stands for the token in the first column. Every value is one of ours, read from tokens.scss.
function sample({ kind, value }) {
  const v = escapeHtml(value);
  switch (kind) {
    case 'colour': return `<span class="swatch"><span style="background:${v}"></span></span>`;
    case 'font-family': return `<span style="font-family:${v};font-size:22px">AVS4YOU Aa 123</span>`;
    case 'font-size': return `<span style="font-size:${v};line-height:1.2">Aa</span>`;
    case 'font-weight': return `<span style="font-weight:${v};font-size:22px">AVS4YOU</span>`;
    case 'radius': return `<span class="box" style="border-radius:${v}"></span>`;
    case 'shadow': return `<span class="box plain" style="box-shadow:${v}"></span>`;
    default: return `<span class="bar"><span style="width:${Math.max(0.5, parseFloat(value) / 16)}%"></span></span>`;
  }
}

function row(token, { total, files }) {
  const top = files.slice(0, FILES_SHOWN).map(([file, count]) => `<code>${escapeHtml(file.replace(/^src\//, ''))}</code> ${count}`).join(', ');
  const more = files.length > FILES_SHOWN ? ` and ${files.length - FILES_SHOWN} more` : '';
  return `<tr>
<td class="sample">${sample(token)}</td>
<td><code class="name">$${token.name}</code><code>tokens.${token.jsName}</code></td>
<td><code>${escapeHtml(token.value)}</code></td>
<td>${escapeHtml(token.usage)}</td>
<td>${total ? `<b>${total}</b> in ${files.length} ${files.length === 1 ? 'file' : 'files'}: ${top}${more}` : '<span class="none">not used in the code yet</span>'}</td>
</tr>`;
}

function render(groups, uses) {
  const count = groups.reduce((sum, { tokens }) => sum + tokens.length, 0);
  const slug = title => title.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');
  const titleOf = ({ title }) => title.replace(/ \(.*\)$/, '');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>AVS4YOU design system</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Open+Sans:400,500,600,700|Montserrat:400,700&display=swap">
<style>
* { box-sizing: border-box; }
body { margin: 0; font: 400 15px/1.5 'Open Sans', Arial, sans-serif; color: #333; background: #fff; }
header { background: #32393e; color: #fff; padding: 40px 24px; }
header > * { max-width: 1210px; margin: 0 auto; }
h1 { font-size: 32px; line-height: 1.3; }
header p { margin-top: 10px; color: #dbdbdb; }
nav { display: flex; flex-wrap: wrap; gap: 8px 20px; margin-top: 20px; }
nav a { color: #fff; }
main { max-width: 1258px; margin: 0 auto; padding: 0 24px 60px; }
h2 { margin: 48px 0 4px; font-size: 24px; }
.note { margin: 0 0 12px; color: #555; }
.scroll { overflow-x: auto; }
table { width: 100%; min-width: 900px; border-collapse: collapse; }
th, td { padding: 10px 12px 10px 0; border-bottom: 1px solid #eceff5; text-align: left; vertical-align: middle; }
th { font-size: 13px; color: #666; }
code { font: 13px/1.5 Consolas, Menlo, monospace; }
.name { display: block; font-weight: 700; }
.sample { width: 190px; }
.swatch { display: block; width: 120px; height: 44px; border: 1px solid #c2c2c2; border-radius: 5px; overflow: hidden; background: repeating-conic-gradient(#ddd 0 25%, #fff 0 50%) 0 0 / 16px 16px; }
.swatch > span { display: block; height: 100%; }
.box { display: block; width: 120px; height: 60px; background: #eef8ff; border: 1px solid #1373e2; }
.box.plain { margin: 12px 0; background: #fff; border: 0; }
.bar { display: block; width: 170px; }
.bar > span { display: block; height: 12px; background: #1373e2; }
.none { color: #666; }
</style>
</head>
<body>
<header>
<h1>AVS4YOU design system</h1>
<p>${count} tokens, generated from <code>Client/src/styles/tokens.scss</code> by <code>scripts/design-system-page.js</code>. Do not edit this file: change the tokens and run the script again.</p>
<nav>${groups.map(group => `<a href="#${slug(titleOf(group))}">${escapeHtml(titleOf(group))}</a>`).join('\n')}</nav>
</header>
<main>
${groups.map(group => `<section id="${slug(titleOf(group))}">
<h2>${escapeHtml(titleOf(group))}</h2>
${KIND_NOTES[group.kind] ? `<p class="note">${escapeHtml(KIND_NOTES[group.kind])}</p>` : ''}
<div class="scroll"><table>
<thead><tr><th>Sample</th><th>Name in SCSS and in JS</th><th>Value</th><th>Where to use it</th><th>Used most in</th></tr></thead>
<tbody>
${group.tokens.map(token => row(token, uses[token.name])).join('\n')}
</tbody>
</table></div>
</section>`).join('\n')}
</main>
</body>
</html>
`;
}

function main(args) {
  if (args.includes('--help')) {
    console.log(HELP);
    return 0;
  }
  if (args.length > 1 || (args[0] || '').startsWith('-')) {
    console.error(HELP);
    return 2;
  }
  const out = path.resolve(args[0] || DEFAULT_OUT);
  const groups = readTokens();
  fs.writeFileSync(out, render(groups, countUses(groups)));
  console.log(`${out}: ${groups.reduce((sum, { tokens }) => sum + tokens.length, 0)} tokens`);
  return 0;
}

try {
  process.exitCode = main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
