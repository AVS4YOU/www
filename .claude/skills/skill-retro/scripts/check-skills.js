#!/usr/bin/env node
// Checks the skills in .claude/skills after an edit: the frontmatter parses and is in the limits,
// the files and sections a SKILL.md refers to exist, the scripts parse. Changes nothing.
// Plain Node, no dependencies, runs on Node 12 to 24.
//
//   node .claude/skills/skill-retro/scripts/check-skills.js [<skill> ...]
//   Options: --skills <folder> (repeatable; default .claude/skills of the repository)
//            --repo <path>     the repository the paths are resolved in (default: the current folder)
//
// Errors (exit 1): no or broken frontmatter, name not equal to the folder, description missing or
// over 1024 characters, a plain value with ": " or " #" (YAML would cut or reject it), a referenced
// file that does not exist, "`<skill>` section N" or "<rule>.md" or CLAUDE.md ("<heading>") that
// does not exist, a script that does not parse. Warnings: SKILL.md over 500 lines.

"use strict";
const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const args = { skills: [], repo: process.cwd(), names: [] };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
  if (argv[i] === "--skills" || argv[i] === "--repo") {
    if (i + 1 >= argv.length) {
      console.error(argv[i] + " needs a value");
      process.exit(2);
    }
    if (argv[i] === "--skills") args.skills.push(path.resolve(argv[++i]));
    else args.repo = path.resolve(argv[++i]);
  } else if (argv[i].indexOf("--") === 0) {
    console.error("unknown option " + argv[i]);
    process.exit(2);
  } else args.names.push(argv[i]);
}
if (!args.skills.length) args.skills.push(path.join(args.repo, ".claude", "skills"));

const errors = [];
const warnings = [];
const err = (skill, m) => errors.push(skill + ": " + m);
const warn = (skill, m) => warnings.push(skill + ": " + m);

// every skill folder of every --skills folder; a later folder wins (drafts over installed ones)
const skills = {};
args.skills.forEach((dir) => {
  if (!fs.existsSync(dir)) return;
  fs.readdirSync(dir).forEach((n) => {
    if (fs.existsSync(path.join(dir, n, "SKILL.md"))) skills[n] = path.join(dir, n);
  });
});
const names = args.names.length ? args.names : Object.keys(skills).sort();

function headings(file) {
  if (!fs.existsSync(file)) return null;
  return fs.readFileSync(file, "utf8").split(/\r?\n/).filter((l) => /^#{1,4} /.test(l)).map((l) => l.replace(/^#+\s*/, "").trim());
}
const claudeHeadings = headings(path.join(args.repo, "CLAUDE.md")) || [];

function frontmatter(name, text) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(text);
  if (!m) return err(name, "no frontmatter between --- lines at the top"), {};
  const fm = {};
  m[1].split(/\r?\n/).forEach((line, i) => {
    if (!line.trim()) return;
    const kv = /^([A-Za-z][\w-]*):\s?(.*)$/.exec(line);
    if (!kv) return err(name, "frontmatter line " + (i + 2) + " is not \"key: value\" on one line");
    let v = kv[2];
    if (/^["']/.test(v)) {
      const q = v[0];
      if (v.length < 2 || v[v.length - 1] !== q) return err(name, kv[1] + ": a quoted value must end with the same quote");
      const inner = v.slice(1, -1);
      if (q === '"' && /(^|[^\\])"/.test(inner)) return err(name, kv[1] + ": a double quote inside a double-quoted value");
      v = q === '"' ? JSON.parse(v) : inner.replace(/''/g, "'");
    } else {
      if (/: /.test(v)) err(name, kv[1] + ": \": \" in a plain value; YAML rejects it (reword or quote the value)");
      if (/ #/.test(v)) err(name, kv[1] + ": \" #\" in a plain value starts a YAML comment");
      if (/^[[{>|*&!%@`]/.test(v)) err(name, kv[1] + ": a plain value cannot start with " + v[0]);
    }
    fm[kv[1]] = v;
  });
  return fm;
}

names.forEach((name) => {
  const dir = skills[name];
  if (!dir) return err(name, "no such skill in " + args.skills.join(", "));
  const text = fs.readFileSync(path.join(dir, "SKILL.md"), "utf8");
  const fm = frontmatter(name, text);
  if (fm.name !== undefined && fm.name !== name) err(name, "name \"" + fm.name + "\" is not the folder name");
  if (fm.name === undefined) err(name, "no name");
  if (!fm.description) err(name, "no description");
  else if (fm.description.length > 1024) err(name, "description has " + fm.description.length + " characters (at most 1024)");
  const lines = text.split(/\r?\n/).length;
  if (lines > 500) warn(name, lines + " lines (keep SKILL.md under 500)");

  const body = text.replace(/^---[\s\S]*?\n---\r?\n/, "");
  // files: `scripts/x.js`, `.claude/...`, `Client/...`, `src/...` (Client/src), `scripts/...` of Client
  const seen = {};
  const re = /`((?:\.claude|Client|src|static|scripts|references)\/[^`\s*<>{}$]+)`/g;
  let m;
  while ((m = re.exec(body)) !== null) {
    const p = m[1].replace(/[),.:;]+$/, "").replace(/:\d+$/, "");
    if (seen[p] || /\.\.\.|\[|\]/.test(p)) continue;
    seen[p] = true;
    const candidates = [path.join(dir, p), path.join(args.repo, p), path.join(args.repo, "Client", p)];
    if (/^\.claude\/skills\/([^/]+)\/(.*)$/.test(p)) {
      const mm = /^\.claude\/skills\/([^/]+)\/(.*)$/.exec(p);
      if (skills[mm[1]]) candidates.push(path.join(skills[mm[1]], mm[2]));
    }
    if (!candidates.some((c) => fs.existsSync(c))) err(name, "refers to `" + p + "`, which does not exist");
  }
  // `<skill>` section N
  const sec = /`([a-z][a-z-]+)` sections? (\d+)(?:\s*(?:-|to|and)\s*(\d+))?/g;
  while ((m = sec.exec(body)) !== null) {
    if (!skills[m[1]]) {
      err(name, "refers to skill `" + m[1] + "`, which does not exist");
      continue;
    }
    const hs = headings(path.join(skills[m[1]], "SKILL.md"));
    [m[2], m[3]].filter(Boolean).forEach((n) => {
      if (!hs.some((h) => h.indexOf(n + ".") === 0)) err(name, "refers to `" + m[1] + "` section " + n + ", which has no \"## " + n + ".\" heading");
    });
  }
  // <rule>.md
  const rule = /(?<![\w\/.-])([a-z][a-z-]*\.md)\b/g;
  while ((m = rule.exec(body)) !== null) {
    if (["SKILL.md", "CLAUDE.md", "README.md", "Changelog.md"].indexOf(m[1]) >= 0) continue;
    if (!fs.existsSync(path.join(args.repo, ".claude", "rules", m[1]))) err(name, "refers to rule " + m[1] + ", which is not in .claude/rules");
  }
  // CLAUDE.md ("Heading") or CLAUDE.md, "Heading"
  const ch = /CLAUDE\.md`?,? \(?"([^"]+)"/g;
  while ((m = ch.exec(body)) !== null) {
    const want = m[1].replace(/\s+/g, " ");
    if (!claudeHeadings.some((h) => h === want)) err(name, "refers to CLAUDE.md \"" + want + "\", which is no heading of CLAUDE.md");
  }
  // scripts parse
  const sdir = path.join(dir, "scripts");
  if (fs.existsSync(sdir)) {
    fs.readdirSync(sdir).filter((f) => /\.(js|mjs|cjs)$/.test(f)).forEach((f) => {
      const r = cp.spawnSync(process.execPath, ["--check", path.join(sdir, f)], { encoding: "utf8" });
      if (r.status !== 0) err(name, "scripts/" + f + " does not parse: " + String(r.stderr).trim().split("\n").slice(0, 3).join(" "));
    });
  }
});

warnings.forEach((w) => console.log("WARNING " + w));
errors.forEach((e) => console.log("ERROR " + e));
console.log(names.length + " skill(s) checked: " + errors.length + " error(s), " + warnings.length + " warning(s).");
process.exitCode = errors.length ? 1 : 0;
