#!/usr/bin/env node
// Mechanical checks of a branch of the AVS4YOU site before it goes to test.teststatic.
// Plain Node, no dependencies, runs on Node 12 to 24. Reads git objects only: it changes nothing,
// and it can review a ref that is not checked out.
//
//   node .claude/skills/review-branch/scripts/review-branch.js [<base>] [options]
//
//   <base>               what the branch will be merged into (default origin/test.teststatic)
//   --head <ref>         the branch to review (default HEAD; uncommitted changes are not reviewed)
//   --production <ref>   the production branch, for the changelog version (default origin/production.avs4you)
//   --allow <list>       comma-separated paths or path prefixes that are the point of the branch
//                        (e.g. --allow Client/package-lock.json,.jenkins/): their protected-file and
//                        large-file findings become notes
//   --skip <list>        comma-separated checks not to run: commits, changelog (the two that read the
//                        history of the branch; for a branch that only carries commits already
//                        reviewed, such as test.teststatic into production.avs4you). Skipped checks
//                        are listed under NOT CHECKED. The other checks cannot be skipped.
//   --repo <path>        the repository (default: the current folder)
//
// Exit code: 0 = nothing blocks, 1 = something blocks, 2 = bad usage or the script failed.
// The translation checks run Client/scripts/check-i18n.js (the head's copy, or the working tree's
// when the head has none) on temporary copies of the locale files of the merge-base and the head.

"use strict";
const fs = require("fs");
const os = require("os");
const path = require("path");
const cp = require("child_process");

const MB = 1024 * 1024;
const LARGE_BLOCK = 10 * MB; // images-and-static.md: ask before adding anything over 10 MB
const LARGE_NOTE = 1 * MB;
const SITE_PATH = /^Client\/(src|static|lib|loaders)\/|^Client\/pages\/_(app|document)\.js$|^Client\/(next|robots-txt)\.config\.js$|^Client\/scripts\/(build-[\w-]+|finish-export)\.js$/;
const LOCALE_PATH = /^Client\/src\/locales\/([^/]+)\/common\.json$/;
const INVISIBLE_TYPES = ["docs", "build", "chore", "refactor", "test", "style", "ci"];
const SUBJECT = /^(feat|fix|docs|chore|build|refactor): \S/;
const OWN_INSTRUCTIONS = /^\.claude\/|^CLAUDE\.md$/; // they quote the forbidden lines on purpose

const AI_LINES = [
  /co-authored-by:[^\n]*(claude|anthropic|openai|chatgpt|copilot|gemini|cursor|\bai\b)/i,
  /generated (with|by) \[?(claude|chatgpt|copilot|gemini|cursor|an? ai)/i,
  /noreply@anthropic\.com/i,
  /claude\.(ai|com)\/(code|claude-code)/i,
  /\u{1F916}/u,
];
const SECRETS = [
  [/AKIA[0-9A-Z]{16}/, "AWS access key id"],
  [/aws_secret_access_key|aws_access_key_id/i, "AWS credential name"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/\bgh[pousr]_[A-Za-z0-9]{36}\b|\bgithub_pat_[A-Za-z0-9_]{40,}/, "GitHub token"],
  [/\bxox[abprs]-[A-Za-z0-9-]{10,}/, "Slack token"],
  [/\bsk-(ant-)?[A-Za-z0-9_-]{20,}/, "API secret key"],
  [/\b\d{8,10}:AA[A-Za-z0-9_-]{33}\b/, "Telegram bot token"],
  [/AIza[0-9A-Za-z_-]{35}/, "Google API key"],
  [/(password|passwd|pwd|secret|private[-_.]?key)["']?\s*[:=]\s*["'][^"'\s]{6,}["']/i, "password or secret value"],
];
const JUNK = [
  [/^Client\/(out|\.next|generated|storybook-static)\//, "build output"],
  [/^Client\/public(\/|$)/, "Client/public: a link to Client/static that the build makes"],
  [/^Client\/pages\/(?!_(app|document)\.js$)/, "route written by scripts/build-routes.js (the page itself is in Client/src/pages)"],
  [/^Client\/\.cache\//, "picture cache (Client/.cache/)"],
  [/^tools\/site-compare\/reports\//, "report of site-compare"],
  [/(^|\/)yarn\.lock$/, "yarn.lock: package-lock.json is the only lock file;"],
  [/(^|\/)node_modules\//, "node_modules"],
  [/^Server\/(bin|obj)\//, "Server build output"],
  [/(^|\/)\.vs\/|(^|\/)\.idea\/|\.user$|\.suo$|(^|\/)\.DS_Store$|(^|\/)Thumbs\.db$/, "editor or OS file"],
  [/(^|\/)\.env(\.|$)/, "environment file"],
];
const PROTECTED = [
  [/^\.jenkins\//, "deploy pipeline (.jenkins/): deploy-and-server.md"],
  [/^Server\/Web\.config$/, "Server/Web.config: goes to the forms server as it is (deploy-and-server.md)"],
  [/^Server\/AppSettings\.config$/, "Server/AppSettings.config: its values are placeholders and stay placeholders"],
  [/^Client\/package-lock\.json$/, "Client/package-lock.json: changed only on request"],
  [/^Client\/\.nvmrc$/, "Client/.nvmrc: the pinned Node, changed only on request"],
];
const ANALYTICS = /googletagmanager|gtag\(|GTM-|bat\.bing|uetq|avangate|impact|utt\.|dataLayer/i;

// ------------------------------------------------------------------ command line

function usage(message) {
  if (message) console.error("review-branch: " + message);
  console.error("Usage: node review-branch.js [<base>] [--head <ref>] [--production <ref>] [--allow <paths>] [--skip <checks>] [--repo <path>]");
  process.exit(2);
}

const SKIPPABLE = ["commits", "changelog"];

function parseArgs(argv) {
  const o = { base: null, head: "HEAD", production: "origin/production.avs4you", allow: [], skip: [], repo: process.cwd() };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--head" || a === "--production" || a === "--allow" || a === "--skip" || a === "--repo") {
      if (i + 1 >= argv.length) usage(a + " needs a value");
      const v = argv[++i];
      if (a === "--allow") o.allow = o.allow.concat(v.split(",").map((s) => s.trim()).filter(Boolean));
      else if (a === "--skip") {
        v.split(",").map((s) => s.trim()).filter(Boolean).forEach((s) => {
          if (SKIPPABLE.indexOf(s) < 0) usage("--skip takes " + SKIPPABLE.join(" or ") + ", not " + JSON.stringify(s));
          o.skip.push(s);
        });
      } else o[a.slice(2)] = v;
    } else if (a === "--help" || a === "-h") usage();
    else if (a.indexOf("--") === 0) usage("unknown option " + a);
    else if (!o.base) o.base = a;
    else usage("only one base: " + a);
  }
  if (!o.base) o.base = "origin/test.teststatic";
  o.repo = path.resolve(o.repo);
  return o;
}

const opts = parseArgs(process.argv.slice(2));

// ------------------------------------------------------------------ git

function git(args, binary) {
  const r = cp.spawnSync("git", ["-C", opts.repo, "-c", "core.quotepath=false"].concat(args), {
    encoding: binary ? null : "utf8",
    maxBuffer: 1024 * MB,
  });
  if (r.error) throw r.error;
  if (r.status !== 0) {
    const err = new Error("git " + args.join(" ") + ": " + String(r.stderr).trim());
    err.status = r.status;
    throw err;
  }
  return r.stdout;
}

function tryGit(args, binary) {
  try {
    return git(args, binary);
  } catch (e) {
    return null;
  }
}

function sha(ref) {
  const s = tryGit(["rev-parse", "--verify", "--quiet", ref + "^{commit}"]);
  return s ? s.trim() : null;
}

function show(ref, file, binary) {
  return tryGit(["show", ref + ":" + file], binary);
}

function exists(ref, file) {
  return tryGit(["cat-file", "-e", ref + ":" + file]) !== null;
}

// name-status between two commits (or of one commit against its first parent)
function changes(args) {
  const out = git(["diff", "--name-status", "-z", "-M"].concat(args));
  const t = out.split("\0");
  const list = [];
  for (let i = 0; i < t.length - 1; ) {
    const status = t[i++];
    if (!status) continue;
    if (status[0] === "R" || status[0] === "C") {
      list.push({ status: status[0], from: t[i], path: t[i + 1] });
      i += 2;
    } else {
      list.push({ status: status[0], path: t[i] });
      i += 1;
    }
  }
  return list;
}

// added and removed lines of a diff, per file, with the line number in the new file
function hunks(args) {
  const out = git(["diff", "-U0", "--no-color", "--no-ext-diff", "-M"].concat(args));
  const files = {};
  let cur = null;
  let line = 0;
  out.split("\n").forEach((l) => {
    if (l.indexOf("diff --git ") === 0) cur = null;
    else if (l.indexOf("+++ ") === 0) {
      const p = l.slice(4).replace(/^b\//, "");
      cur = p === "/dev/null" ? null : p;
      if (cur && !files[cur]) files[cur] = { added: [], removed: [] };
    } else if (l.indexOf("--- ") === 0) {
      // the old name; a deleted file has +++ /dev/null and is skipped
    } else if (l.indexOf("@@") === 0) {
      const m = /\+(\d+)/.exec(l);
      line = m ? Number(m[1]) : 0;
    } else if (cur && l[0] === "+") files[cur].added.push({ line: line++, text: l.slice(1) });
    else if (cur && l[0] === "-") files[cur].removed.push(l.slice(1));
  });
  return files;
}

// ------------------------------------------------------------------ findings

const blocks = [];
const remarks = [];
const notes = [];
const notChecked = [];
const passed = [];

function allowed(p) {
  return opts.allow.some((a) => p === a || p.indexOf(a.replace(/\/?$/, "/")) === 0 || p.indexOf(a) === 0);
}

function short(s) {
  return s.slice(0, 8);
}

function run(name, fn, id) {
  if (id && opts.skip.indexOf(id) >= 0) {
    notChecked.push("[" + name + "] skipped by --skip " + id);
    return;
  }
  const before = blocks.length + remarks.length + passed.length + notChecked.length;
  try {
    fn();
    if (blocks.length + remarks.length + passed.length + notChecked.length === before) passed.push(name);
  } catch (e) {
    notChecked.push("[" + name + "] the check failed: " + e.message.split("\n")[0]);
  }
}

// ------------------------------------------------------------------ setup

const baseSha = sha(opts.base);
if (!baseSha) usage("no such base " + JSON.stringify(opts.base) + " (run git fetch, or pass a base such as develop)");
const headSha = sha(opts.head);
if (!headSha) usage("no such head " + JSON.stringify(opts.head));
const mbOut = tryGit(["merge-base", baseSha, headSha]);
if (!mbOut) usage(opts.base + " and " + opts.head + " have no common history");
const mb = mbOut.trim();
const prodSha = sha(opts.production);

const diffFiles = changes([mb, headSha]);
const lineDiff = hunks([mb, headSha]);
const commits = git(["rev-list", "--reverse", mb + ".." + headSha]).split("\n").filter(Boolean).map((c) => {
  const parents = git(["show", "-s", "--format=%P", c]).trim().split(" ").filter(Boolean);
  const message = git(["show", "-s", "--format=%B", c]);
  return { sha: c, parents: parents, merge: parents.length > 1, message: message, subject: message.split("\n")[0] };
});
const own = commits.filter((c) => !c.merge);

// ------------------------------------------------------------------ 1. translations

function i18nCheck() {
  const localeChanged = diffFiles.some((f) => LOCALE_PATH.test(f.path) || /^Client\/scripts\/(check-i18n\.js|i18n-baseline\.json)$/.test(f.path));
  const tKeysTouched = Object.keys(lineDiff).some((p) => /^Client\/src\/.*\.jsx?$/.test(p) &&
    lineDiff[p].added.concat(lineDiff[p].removed.map((t) => ({ text: t }))).some((l) => /\bt\(|i18nKey=/.test(l.text)));
  if (!localeChanged && !tKeysTouched) {
    passed.push("translations (no locale file and no t() call changed)");
    return;
  }
  let script = show(headSha, "Client/scripts/check-i18n.js");
  let scriptFrom = "the head";
  if (script === null) {
    const wt = path.join(opts.repo, "Client", "scripts", "check-i18n.js");
    if (!fs.existsSync(wt)) {
      notChecked.push("[translations] no Client/scripts/check-i18n.js in the head or the working tree");
      return;
    }
    script = fs.readFileSync(wt, "utf8");
    scriptFrom = "the working tree";
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "review-branch-"));
  try {
    const check = (ref, side, args) => {
      const client = path.join(tmp, side, "Client");
      if (!fs.existsSync(client)) {
        fs.mkdirSync(path.join(client, "scripts"), { recursive: true });
        fs.writeFileSync(path.join(client, "scripts", "check-i18n.js"), script);
        const baseline = show(ref, "Client/scripts/i18n-baseline.json", true);
        if (baseline) fs.writeFileSync(path.join(client, "scripts", "i18n-baseline.json"), baseline);
        const same = show(ref, "Client/scripts/i18n-same-as-en.json", true);
        if (same) fs.writeFileSync(path.join(client, "scripts", "i18n-same-as-en.json"), same);
        // The check decides by the code which keys are used (a blank English value is an error
        // only when no code uses the key), so the code files of the ref go next to the locales.
        const code = (tryGit(["ls-tree", "-r", "--name-only", ref, "--", "Client/src", "Client/static"]) || "")
          .split("\n").filter((f) => /\.(jsx?|tsx?|mjs|html?)$/i.test(f) && !/^Client\/src\/locales\//.test(f));
        if (code.length) {
          const tar = tryGit(["archive", "--format=tar", ref, "--"].concat(code), true);
          const x = tar ? cp.spawnSync("tar", ["-x", "-f", "-"], { cwd: path.join(tmp, side), input: tar, maxBuffer: 256 * MB }) : null;
          if (!x || x.status !== 0) {
            code.forEach((f) => {
              const buf = show(ref, f, true);
              if (!buf) return;
              fs.mkdirSync(path.dirname(path.join(tmp, side, f)), { recursive: true });
              fs.writeFileSync(path.join(tmp, side, f), buf);
            });
          }
        }
        const list = tryGit(["ls-tree", "--name-only", ref + ":Client/src/locales"]) || "";
        list.split("\n").filter(Boolean).forEach((l) => {
          const buf = show(ref, "Client/src/locales/" + l + "/common.json", true);
          if (!buf) return;
          fs.mkdirSync(path.join(client, "src", "locales", l), { recursive: true });
          fs.writeFileSync(path.join(client, "src", "locales", l, "common.json"), buf);
        });
      }
      const r = cp.spawnSync(process.execPath, [path.join(client, "scripts", "check-i18n.js"), "--json"].concat(args), {
        cwd: client, encoding: "utf8", maxBuffer: 256 * MB,
      });
      if (r.status === 2 || !r.stdout) throw new Error("check-i18n.js on " + side + ": " + String(r.stderr).trim().split("\n")[0]);
      return { json: JSON.parse(r.stdout), hasBaseline: !!show(ref, "Client/scripts/i18n-baseline.json") };
    };

    // a) the check as CLAUDE.md asks for it: the head with its own baseline
    const headDefault = check(headSha, "head", []);
    if (headDefault.hasBaseline) {
      if (!headDefault.json.ok) {
        const parts = Object.keys(headDefault.json.summary).filter((l) => headDefault.json.summary[l].new).map((l) => l + " " + headDefault.json.summary[l].new);
        blocks.push("[translations] node scripts/check-i18n.js fails on the head: " +
          (headDefault.json.structuralErrors.length ? headDefault.json.structuralErrors.length + " structural error(s); " : "") +
          (parts.length ? "new errors " + parts.join(", ") : "") + ". Run it in Client/ to see them.");
      }
      const stale = Object.keys(headDefault.json.locales).filter((l) => Object.keys(headDefault.json.locales[l].staleBaseline || {}).length);
      if (stale.length) remarks.push("[translations] the baseline lists problems that are fixed now (" + stale.join(", ") +
        "): run node scripts/check-i18n.js --update-baseline in Client/ and commit the smaller file (translations.md)");
    } else {
      notes.push("[translations] the head has no i18n-baseline.json; compared with the merge-base only (check script from " + scriptFrom + ")");
    }

    // b) what the branch itself adds: every problem of the head that the merge-base did not have
    const headStrict = check(headSha, "head", ["--strict"]).json;
    const mbStrict = check(mb, "mergebase", ["--strict"]).json;
    const types = ["missing", "extra", "empty", "placeholders", "tags"];
    const added = [];
    const identical = [];
    Object.keys(headStrict.locales).forEach((l) => {
      const was = mbStrict.locales[l] || {};
      types.forEach((t) => {
        const old = {};
        (was[t] || []).forEach((x) => (old[x.key] = true));
        const fresh = (headStrict.locales[l][t] || []).filter((x) => !old[x.key]).map((x) => x.key);
        if (fresh.length) added.push(l + " " + t + ": " + fresh.slice(0, 5).map((k) => JSON.stringify(k)).join(", ") + (fresh.length > 5 ? " (+" + (fresh.length - 5) + ")" : ""));
      });
      const oldId = {};
      (was.identical || []).forEach((k) => (oldId[k] = true));
      const freshId = (headStrict.locales[l].identical || []).filter((k) => !oldId[k]);
      if (freshId.length) identical.push(l + " " + freshId.length);
    });
    if (added.length) blocks.push("[translations] the branch adds translation errors: " + added.join("; "));
    if (identical.length) remarks.push("[translations] values identical to English added (maybe untranslated): " + identical.join(", ") +
      "; read them with node scripts/check-i18n.js --strict --verbose --locale <l>");

    // c) duplicate keys and other structural errors that the merge-base did not have
    const sig = (s) => s.file + " " + s.type + " " + (s.key || s.message);
    const oldStruct = {};
    mbStrict.structuralErrors.forEach((s) => (oldStruct[sig(s)] = true));
    const newStruct = headStrict.structuralErrors.filter((s) => !oldStruct[sig(s)]);
    if (newStruct.length) blocks.push("[translations] new structural errors (duplicate key, invalid JSON): " +
      newStruct.slice(0, 5).map((s) => s.file + ": " + s.message).join("; ") + (newStruct.length > 5 ? " (+" + (newStruct.length - 5) + ")" : ""));
    else if (headStrict.structuralErrors.length) notes.push("[translations] " + headStrict.structuralErrors.length +
      " structural error(s) (duplicate keys) were there before the branch");

    // d) the baseline only shrinks
    const bl = (ref) => {
      const t = show(ref, "Client/scripts/i18n-baseline.json");
      if (!t) return null;
      const set = {};
      const data = JSON.parse(t).locales || {};
      Object.keys(data).forEach((l) => Object.keys(data[l]).forEach((t2) => data[l][t2].forEach((k) => (set[l + " " + t2 + " " + k] = true))));
      return set;
    };
    const blHead = bl(headSha);
    const blMb = bl(mb);
    if (blHead && blMb) {
      const grown = Object.keys(blHead).filter((k) => !blMb[k]);
      if (grown.length) blocks.push("[translations] i18n-baseline.json gained " + grown.length + " entr" + (grown.length === 1 ? "y" : "ies") +
        " (" + grown.slice(0, 3).join("; ") + "): the baseline is never regenerated to let a new error pass (translations.md)");
    }
  } finally {
    if (fs.rmSync) fs.rmSync(tmp, { recursive: true, force: true });
    else fs.rmdirSync(tmp, { recursive: true });
  }
}

// ------------------------------------------------------------------ 2. pages

// The opening tags <Layout ...> of a page: braces and quotes are skipped, so a > inside {...} does not end it.
function layoutTags(text) {
  const tags = [];
  const re = /<Layout\b/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    let depth = 0;
    let quote = null;
    let i = m.index + m[0].length;
    for (; i < text.length; i++) {
      const ch = text[i];
      if (quote) {
        if (ch === quote && text[i - 1] !== "\\") quote = null;
      } else if (ch === '"' || ch === "'" || ch === "`") quote = ch;
      else if (ch === "{") depth++;
      else if (ch === "}") depth--;
      else if (ch === ">" && depth === 0) break;
    }
    tags.push(text.slice(m.index, i + 1));
  }
  return tags.join("\n");
}

function emptyProp(text, prop) {
  const re = new RegExp("\\s" + prop + "\\s*=\\s*(\"[^\"]*\"|'[^']*'|\\{[^}]*\\})", "g");
  const found = [];
  let m;
  while ((m = re.exec(text)) !== null) found.push(m[1]);
  if (!found.length) return "missing";
  if (found.some((v) => /^(""|''|\{\s*(""|''|``)\s*\})$/.test(v))) return "empty";
  if (found.some((v) => /^["']/.test(v))) return "literal";
  return null;
}

function pagesCheck() {
  const pages = diffFiles.filter((f) => f.status !== "D" && /^Client\/src\/pages\/[^/]+\.js$/.test(f.path) && !/\/404\.js$/.test(f.path));
  if (!pages.length) {
    passed.push("pages (no page file changed)");
    return;
  }
  pages.forEach((f) => {
    const text = layoutTags(show(headSha, f.path) || "");
    if (!text) return;
    ["title", "metaDescription"].forEach((prop) => {
      const state = emptyProp(text, prop);
      if (!state) return;
      const what = f.path.replace("Client/src/pages/", "") + ": <Layout " + prop + "> is " +
        (state === "literal" ? "a literal text, not t(\"...\"), so it is English in every locale" : state);
      if (f.status === "A") (state === "literal" ? remarks : blocks).push("[pages] new page " + what + " (pages.md, Required shape)");
      else remarks.push("[pages] edited page " + what + " (pages.md: a page you edit gets a translated title and meta description)");
    });
  });
}

// ------------------------------------------------------------------ 3. file names

function namesCheck() {
  const tree = git(["ls-tree", "-r", "--name-only", "-z", headSha, "--", "Client/src", "Client/static"]).split("\0").filter(Boolean);
  const inScope = (p) => /^Client\/(src\/images|static)\//.test(p);
  const exact = {};
  tree.forEach((p) => (exact[p] = true));
  const byLower = {};
  const byBaseLower = {};
  tree.filter(inScope).forEach((p) => {
    (byLower[p.toLowerCase()] = byLower[p.toLowerCase()] || []).push(p);
    if (p.indexOf("Client/src/images/") === 0) {
      const b = path.posix.basename(p).toLowerCase();
      (byBaseLower[b] = byBaseLower[b] || []).push(p);
    }
  });
  const gqlOut = tryGit(["grep", "-h", "-o", "-E", "imageName=[\"'][^\"']+", headSha, "--", "Client/src"]) || "";
  const gql = {};
  gqlOut.split("\n").forEach((l) => {
    const m = /imageName=["'](.+)$/.exec(l);
    if (m) gql[m[1]] = true;
  });
  const addedFiles = diffFiles.filter((f) => (f.status === "A" || f.status === "R" || f.status === "C") && inScope(f.path));
  addedFiles.forEach((f) => {
    const same = (byLower[f.path.toLowerCase()] || []).filter((p) => p !== f.path);
    if (same.length) blocks.push("[names] " + f.path + " differs only in case from " + same.join(", ") + " (S3 is case-sensitive, Windows is not)");
    if (f.path.indexOf("Client/src/images/") === 0) {
      const base = path.posix.basename(f.path);
      const others = (byBaseLower[base.toLowerCase()] || []).filter((p) => p !== f.path);
      const caseOnly = others.filter((p) => path.posix.basename(p) !== base);
      if (caseOnly.length) blocks.push("[names] " + f.path + ": the file name differs only in case from " + caseOnly.join(", ") +
        " (the build writes both into one folder; images-and-static.md)");
      const sameName = others.filter((p) => path.posix.basename(p) === base);
      if (sameName.length && gql[base]) remarks.push("[names] " + base + " is requested by ImageGQL and now exists " + (sameName.length + 1) +
        " times in src/images; ImageGQL takes the first match");
    }
    if (/[A-Z\s]|[^\x20-\x7e]/.test(path.posix.basename(f.path))) remarks.push("[names] " + f.path + ": file names are lower case ASCII with - (images-and-static.md)");
  });
  // an import whose case does not match the file: works on Windows, 404 on the Linux build
  Object.keys(lineDiff).filter((p) => /^Client\/src\/.*\.(js|jsx|scss|css)$/.test(p)).forEach((p) => {
    lineDiff[p].added.forEach((l) => {
      const re = /(?:from\s+|require\(\s*|import\s+|url\(\s*)["']?(\.{1,2}\/[^"')\s]+)/g;
      let m;
      while ((m = re.exec(l.text)) !== null) {
        const target = path.posix.normalize(path.posix.join(path.posix.dirname(p), m[1]));
        if (exact[target] || !/\.[a-z0-9]+$/i.test(target)) continue;
        const ci = tree.filter((t) => t.toLowerCase() === target.toLowerCase());
        if (ci.length) blocks.push("[names] " + p + ":" + l.line + " refers to " + m[1] + " but the file is " + ci[0] + " (case differs: fails on the Linux build)");
      }
    });
  });
}

// ------------------------------------------------------------------ 4. build output, secrets, large files

function contentCheck() {
  diffFiles.filter((f) => f.status !== "D").forEach((f) => {
    JUNK.forEach((j) => {
      if (j[0].test(f.path)) blocks.push("[files] " + f.path + ": " + j[1] + " never goes into a commit (git-commits.md section 5)");
    });
    const size = Number((tryGit(["cat-file", "-s", headSha + ":" + f.path]) || "0").trim());
    if (size > LARGE_BLOCK) (allowed(f.path) ? notes : blocks).push("[files] " + f.path + " is " + (size / MB).toFixed(1) +
      " MB: over 10 MB needs the owner's yes (images-and-static.md, Size)" + (allowed(f.path) ? "; allowed by --allow" : "; if given, pass --allow " + f.path));
    else if (size > LARGE_NOTE && !/\.(js|json|scss|css|md|xml)$/.test(f.path)) remarks.push("[files] " + f.path + " is " + (size / MB).toFixed(1) + " MB: compressed and no wider than needed?");
  });
  Object.keys(lineDiff).forEach((p) => {
    if (OWN_INSTRUCTIONS.test(p)) return;
    lineDiff[p].added.forEach((l) => {
      SECRETS.forEach((s) => {
        if (s[0].test(l.text)) blocks.push("[secrets] " + p + ":" + l.line + " looks like a secret (" + s[1] + "); if it is real, stop and tell the person (git-commits.md section 5)");
      });
      AI_LINES.forEach((re) => {
        if (re.test(l.text)) blocks.push("[attribution] " + p + ":" + l.line + ": AI attribution in a file (git-commits.md section 1): " + l.text.trim().slice(0, 80));
      });
    });
  });
}

// ------------------------------------------------------------------ 5. commits

function commitsCheck() {
  if (!commits.length) {
    notes.push("[commits] the head has no commits that the base lacks");
    return;
  }
  commits.forEach((c) => {
    AI_LINES.forEach((re) => {
      const m = re.exec(c.message);
      if (m) blocks.push("[attribution] commit " + short(c.sha) + " \"" + c.subject + "\": AI attribution in the message (" +
        c.message.split("\n").filter((l) => re.test(l))[0].trim().slice(0, 70) + "); git-commits.md section 1");
    });
  });
  own.forEach((c) => {
    const problems = [];
    if (!SUBJECT.test(c.subject)) problems.push("not \"type: summary\" with type feat, fix, docs, chore, build or refactor");
    if (c.subject.length > 72) problems.push(c.subject.length + " characters (at most 72)");
    if (/\.$/.test(c.subject)) problems.push("ends with a period");
    if (problems.length) remarks.push("[commits] " + short(c.sha) + " \"" + c.subject + "\": " + problems.join(", ") + " (git-commits.md section 2)");
  });
}

// ------------------------------------------------------------------ 6. changelog

const CL = "Client/Changelog.md";
const HEADING = /^## (\d+)\.(\d+)\.(\d+) \((.*)\)\s*$/;

function versions(text) {
  const list = [];
  (text || "").split(/\r?\n/).forEach((l, i) => {
    const m = HEADING.exec(l);
    if (m) list.push({ v: [Number(m[1]), Number(m[2]), Number(m[3])], name: m[1] + "." + m[2] + "." + m[3], date: m[4], line: i + 1 });
  });
  return list;
}

function cmp(a, b) {
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

// Does this commit change something a visitor sees? Site files, minus locale files whose parsed
// content did not change (a reorder, a removed duplicate that JSON.parse already ignored).
function visible(c) {
  const type = (/^(\w+)(\(.+\))?!?:/.exec(c.subject) || [])[1];
  if (INVISIBLE_TYPES.indexOf(type) >= 0) return [];
  const parent = c.parents[0];
  return (parent ? changes([parent, c.sha]) : []).filter((f) => {
    if (!SITE_PATH.test(f.path)) return false;
    if (!LOCALE_PATH.test(f.path) || f.status !== "M") return true;
    try {
      const a = JSON.parse(show(parent, f.path));
      const b = JSON.parse(show(c.sha, f.path));
      const ka = Object.keys(a).sort();
      const kb = Object.keys(b).sort();
      return JSON.stringify(ka.map((k) => [k, a[k]])) !== JSON.stringify(kb.map((k) => [k, b[k]]));
    } catch (e) {
      return true;
    }
  }).map((f) => f.path);
}

function changelogCheck() {
  const vis = own.map((c) => ({ c: c, files: visible(c) })).filter((x) => x.files.length);
  const touched = diffFiles.some((f) => f.path === CL);
  if (!vis.length && !touched) {
    passed.push("changelog (no visitor-visible commit)");
    return;
  }
  if (vis.length && !touched) {
    blocks.push("[changelog] " + vis.length + " commit(s) change what a visitor sees and " + CL + " has no new line: " +
      vis.slice(0, 5).map((x) => short(x.c.sha) + " \"" + x.c.subject + "\"").join(", ") + " (CLAUDE.md, Commits and the changelog)");
    return;
  }
  vis.forEach((x) => {
    const own2 = changes([x.c.parents[0], x.c.sha]).some((f) => f.path === CL);
    if (!own2) remarks.push("[changelog] " + short(x.c.sha) + " \"" + x.c.subject + "\" changes the site but its changelog line is not in the same commit (CLAUDE.md)");
  });
  if (!touched) return;

  // which version the lines belong under (CLAUDE.md, One version per production release)
  const baseTop = versions(show(baseSha, CL))[0];
  const prodTop = prodSha ? versions(show(prodSha, CL))[0] : null;
  let expected = null;
  if (!prodTop) notChecked.push("[changelog] the version number: no " + opts.production + " (git fetch, or pass --production)");
  else if (!baseTop || cmp(baseTop.v, prodTop.v) <= 0) expected = prodTop.v.slice(0, 2).concat(prodTop.v[2] + 1).join(".");
  else expected = baseTop.name;

  const headText = show(headSha, CL) || "";
  const headLines = headText.split(/\r?\n/);
  const mbNames = {};
  versions(show(mb, CL)).forEach((v) => (mbNames[v.name] = true));
  const heads = versions(headText);
  const under = (line) => {
    let h = null;
    heads.forEach((v) => {
      if (v.line <= line) h = v;
    });
    return h;
  };
  const added = (lineDiff[CL] || { added: [] }).added.filter((l) => l.text.trim());
  const wrong = {};
  added.forEach((l) => {
    if (HEADING.test(l.text) || /^### (New|Fixes|Removed)\s*$/.test(l.text)) return;
    if (!/^\* \S/.test(l.text)) {
      remarks.push("[changelog] line " + l.line + " is not a \"* ...\" item: " + l.text.slice(0, 60));
      return;
    }
    const h = under(l.line);
    const name = h ? h.name : "(no version)";
    if (expected && name !== expected) wrong[name] = (wrong[name] || 0) + 1;
    if (h) {
      let s = null;
      for (let i = l.line - 1; i >= h.line; i--) {
        const m = /^### (.+)$/.exec(headLines[i - 1] || "");
        if (m) {
          s = m[1].trim();
          break;
        }
      }
      if (!s) remarks.push("[changelog] line " + l.line + " is under no ### New / Fixes / Removed");
    }
  });
  Object.keys(wrong).forEach((name) => blocks.push("[changelog] " + wrong[name] + " new line(s) under " + name + ", expected " + expected +
    " (" + opts.base + " top " + (baseTop ? baseTop.name : "none") + ", " + opts.production + " top " + prodTop.name + "; CLAUDE.md)"));
  heads.filter((v) => !mbNames[v.name]).forEach((v) => {
    if (!/^\d\d\.\d\d\.\d{4}$/.test(v.date)) remarks.push("[changelog] ## " + v.name + ": date \"" + v.date + "\" is not DD.MM.YYYY");
  });
  if (heads.length > 1 && cmp(heads[0].v, heads[1].v) <= 0) remarks.push("[changelog] the newest version is not on top (" + heads[0].name + " above " + heads[1].name + ")");
}

// ------------------------------------------------------------------ 7. protected files

function protectedCheck() {
  diffFiles.forEach((f) => {
    PROTECTED.forEach((p) => {
      if (!p[0].test(f.path)) return;
      (allowed(f.path) ? notes : blocks).push("[protected] " + f.path + " changed: " + p[1] +
        (allowed(f.path) ? "; allowed by --allow" : "; if this is the point of the branch, say so and pass --allow " + f.path));
    });
  });
  const pk = "Client/package.json";
  if (diffFiles.some((f) => f.path === pk)) {
    try {
      const a = JSON.parse(show(mb, pk) || "{}");
      const b = JSON.parse(show(headSha, pk) || "{}");
      const fields = ["dependencies", "devDependencies", "engines", "resolutions"].filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
      if (fields.length) (allowed(pk) ? notes : blocks).push("[protected] " + pk + ": " + fields.join(", ") + " changed (CLAUDE.md, Do not touch" +
        (allowed(pk) ? "); allowed by --allow" : "); if this is the point of the branch, pass --allow " + pk));
    } catch (e) {
      blocks.push("[protected] " + pk + " is not valid JSON at the head");
    }
  }
  ["Client/pages/_document.js", "Client/src/components/analytics-scripts/index.js", "Client/src/components/layout.js"].forEach((p) => {
    const d = lineDiff[p];
    if (!d) return;
    const hits = d.added.map((l) => l.text).concat(d.removed).filter((t) => ANALYTICS.test(t));
    if (hits.length) remarks.push("[protected] " + p + ": " + hits.length + " changed line(s) mention analytics or affiliate scripts; CLAUDE.md lets them change only on request");
  });
  // ids of links and buttons may be used by the GTM container
  Object.keys(lineDiff).filter((p) => /^Client\/src\/.*\.jsx?$/.test(p)).forEach((p) => {
    const text = show(headSha, p);
    if (text === null) return;
    const gone = {};
    lineDiff[p].removed.forEach((t) => {
      const re = /\bid=\{?["'`]([^"'`]+)["'`]/g;
      let m;
      while ((m = re.exec(t)) !== null) if (text.indexOf(m[1]) < 0 && m[1].indexOf("${") < 0) gone[m[1]] = true;
    });
    const ids = Object.keys(gone);
    if (ids.length) remarks.push("[protected] " + p + ": id " + ids.map((i) => "\"" + i + "\"").join(", ") + " removed or renamed; analytics may use it (CLAUDE.md)");
  });
}

// ------------------------------------------------------------------ report

run("translations", i18nCheck);
run("pages", pagesCheck);
run("file names", namesCheck);
run("build output, secrets, large files", contentCheck);
run("commits", commitsCheck, "commits");
run("changelog", changelogCheck, "changelog");
run("protected files", protectedCheck);

const dirty = opts.head === "HEAD" && (tryGit(["status", "--porcelain", "--untracked-files=no"]) || "").trim();
if (dirty) notes.push("uncommitted changes in the working tree are not reviewed (only commits are)");
const local = /^[^/]+$/.test(opts.base) && sha("origin/" + opts.base);
if (local && local !== baseSha) notes.push("local " + opts.base + " differs from origin/" + opts.base + ": git fetch and review against origin/" + opts.base + "?");

const uniq = (a) => a.filter((x, i) => a.indexOf(x) === i);
const out = [];
out.push("Branch review: " + opts.head + " (" + short(headSha) + ") against " + opts.base + " (" + short(baseSha) + "), merge-base " + short(mb));
out.push(own.length + " commit(s), " + (commits.length - own.length) + " merge(s), " + diffFiles.length + " file(s) changed");
out.push("");
const section = (title, list) => {
  list = uniq(list);
  out.push(title + " (" + list.length + ")");
  list.forEach((x) => out.push("  - " + x));
  out.push("");
};
section("BLOCKS", blocks);
section("REMARKS", remarks);
if (notes.length) section("NOTES", notes);
notChecked.push("judgment: duplicates of existing components, styles, keys and images; rules the script cannot read (review-branch SKILL.md, section 3)");
notChecked.push("the pages in a browser, npm run build, forms and store links (CLAUDE.md, Before saying a change is done)");
section("NOT CHECKED", notChecked);
out.push("Passed: " + (passed.length ? passed.join("; ") : "none"));
console.log(out.join("\n"));
process.exitCode = uniq(blocks).length ? 1 : 0;
