#!/usr/bin/env node
/*
 * Reads the design tokens from src/styles/tokens.scss and keeps src/styles/tokens.js in step with them.
 *
 * Plain Node.js, no dependencies, CommonJS; works on Node 12 and later.
 * Run `node scripts/design-tokens.js --help` for the options, see README.md, "Design tokens".
 */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..'); // the Client folder
const SOURCE = path.join(ROOT, 'src', 'styles', 'tokens.scss');
const GENERATED = path.join(ROOT, 'src', 'styles', 'tokens.js');
const KINDS = ['colour', 'font-family', 'font-size', 'font-weight', 'breakpoint', 'container', 'radius', 'shadow', 'spacing'];

const HELP = `Usage: node scripts/design-tokens.js [--check]

Writes src/styles/tokens.js (the tokens for styled-components and inline styles) from
src/styles/tokens.scss, the only place where the values are written.

Options:
  --check   write nothing; fail if tokens.js is stale or the code uses a token that does not exist
  --help    this text

Exit code: 0 = fine, 1 = the check failed, 2 = tokens.scss cannot be read or bad usage.`;

// text-grey-s -> textGreyS, font-size-16 -> fontSize16
const jsName = name => name.replace(/-([a-z0-9])/g, (m, c) => c.toUpperCase());

// Every line of tokens.scss is a comment, a group or a token; anything else stops the script, so that
// a token written in another way cannot be lost silently.
function parseTokens(text) {
  const groups = [];
  const names = new Set();
  text.split(/\r?\n/).forEach((line, index) => {
    const fail = message => {
      throw new Error(`src/styles/tokens.scss:${index + 1}: ${message}`);
    };
    const group = /^\/\/ ## ([a-z-]+): (.+)$/.exec(line);
    if (group) {
      if (!KINDS.includes(group[1])) fail(`unknown kind "${group[1]}", expected one of ${KINDS.join(', ')}`);
      groups.push({ kind: group[1], title: group[2], tokens: [] });
      return;
    }
    if (line.trim() === '' || line.startsWith('//')) return;
    const token = /^\$([a-z][a-z0-9-]*): ([^;$]+); \/\/ (.+)$/.exec(line);
    if (!token) fail('expected "$name: value; // where it is used"');
    const [, name, value, usage] = token;
    if (!groups.length) fail('a token before the first "// ## kind: Title" line');
    if (names.has(jsName(name))) fail(`$${name} is defined twice`);
    const { kind, tokens } = groups[groups.length - 1];
    if (kind === 'colour' && !/^(#[0-9a-f]{6}|#[0-9a-f]{8}|rgba\(\d+, \d+, \d+, [\d.]+\))$/.test(value)) {
      fail(`write the colour as #rrggbb, #rrggbbaa (lower case) or rgba(r, g, b, a), not "${value}"`);
    }
    names.add(jsName(name));
    tokens.push({ name, jsName: jsName(name), value, usage, kind });
  });
  return groups;
}

const readTokens = () => parseTokens(fs.readFileSync(SOURCE, 'utf8'));

const renderJs = groups => `// Generated from tokens.scss by scripts/design-tokens.js. Do not edit: change tokens.scss and run the script.
const tokens = {
${groups.map(({ title, tokens }) => `  // ${title}\n${tokens.map(t => `  ${t.jsName}: ${JSON.stringify(t.value)},\n`).join('')}`).join('\n')}};

export default tokens;
`;

// The code files that may use a token, as [path from Client/, text]
function sourceFiles() {
  const files = [];
  const walk = dir => {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(entry => {
      const file = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== 'locales' && entry.name !== 'images') walk(file);
      } else if (/\.(jsx?|scss)$/.test(entry.name) && file !== SOURCE && file !== GENERATED) {
        files.push([path.relative(ROOT, file).replace(/\\/g, '/'), fs.readFileSync(file, 'utf8')]);
      }
    });
  };
  walk(path.join(ROOT, 'src'));
  return files;
}

// Names used as tokens.<name> in the JS files that import the tokens. An unknown name would print
// "undefined" into the CSS without any error; an unknown $name in SCSS already fails the build.
const tokensUsedIn = text => (/from ["'][./]+styles\/tokens["']/.test(text) ? text.match(/\btokens\.\w+/g) || [] : []).map(use => use.slice('tokens.'.length));

function check(groups) {
  const problems = [];
  const current = fs.existsSync(GENERATED) ? fs.readFileSync(GENERATED, 'utf8').replace(/\r\n/g, '\n') : '';
  if (current !== renderJs(groups)) {
    problems.push('src/styles/tokens.js is not what tokens.scss gives: run node scripts/design-tokens.js');
  }
  const known = new Set();
  groups.forEach(({ tokens }) => tokens.forEach(token => known.add(token.jsName)));
  sourceFiles().filter(([file]) => !file.endsWith('.scss')).forEach(([file, text]) => {
    [...new Set(tokensUsedIn(text))].filter(name => !known.has(name)).forEach(name => {
      problems.push(`${file}: tokens.${name} is not in src/styles/tokens.scss`);
    });
  });
  return problems;
}

function main(args) {
  if (args.includes('--help')) {
    console.log(HELP);
    return 0;
  }
  if (args.some(arg => arg !== '--check')) {
    console.error(HELP);
    return 2;
  }
  const groups = readTokens();
  const count = groups.reduce((sum, { tokens }) => sum + tokens.length, 0);
  if (!args.length) {
    fs.writeFileSync(GENERATED, renderJs(groups));
    console.log(`src/styles/tokens.js: ${count} tokens written`);
  }
  const problems = check(groups);
  problems.forEach(problem => console.error(problem));
  if (!problems.length) console.log(`OK: tokens.js is up to date, ${count} tokens`);
  return problems.length ? 1 : 0;
}

module.exports = { ROOT, readTokens, sourceFiles, tokensUsedIn };

if (require.main === module) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 2;
  }
}
