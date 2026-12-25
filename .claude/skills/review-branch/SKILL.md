---
name: review-branch
description: Check a branch of www.avs4you.com before it goes to test.teststatic - one script runs the mechanical checks (translations, duplicate locale keys, title and meta description of new pages, file names that differ only in case, build output, secrets and large files, commit messages and AI attribution, the changelog line and its version, protected files), then the reviewer reads the diff for duplicates and rules a script cannot see, and reports what blocks the merge, what is a remark and what was not checked. Also brings Client/Changelog.md in line with the branch. Use when asked, in any language, e.g. "review the branch", "check my branch before the merge", "is it ready for teststatic", "what is missing from the changelog", "add the changelog lines", "проверь ветку", "можно ли мержить", "проверь перед тестовым сайтом", "чего не хватает в ченджлоге", "допиши ченджлог". Not for the change itself (edit-text, new-page, product-release, seasonal-campaign).
argument-hint: "[<base>] [--head <branch>]"
---

# Review a branch before test.teststatic

The review answers two questions: does the branch follow `CLAUDE.md` and the rules in
`.claude/rules/`, and does it break something a visitor of www.avs4you.com would see. Taste stays
out unless a rule backs it. The report is in the person's language; this file is in English.

Two modes:

- **Review** (default; someone else's branch, or "check the branch"): read only. Never edit,
  commit, switch branches or touch the checkout; `--head` reviews a branch that is not checked out.
- **Self-review** ("check my branch before I hand it over"): the same review, then fix the
  findings on the checked-out branch, each fix as its own commit (`git-commits.md`), and run the
  script once more. Ask before a fix that changes what a visitor sees and was not in the request.

## 1. Run the script

From the repository root, after `git fetch` (the default base is the remote branch, and a stale one
gives a wrong merge-base):

```sh
git fetch
node .claude/skills/review-branch/scripts/review-branch.js                       # HEAD against origin/test.teststatic
node .claude/skills/review-branch/scripts/review-branch.js develop               # against another base
node .claude/skills/review-branch/scripts/review-branch.js --head feature/x      # a branch that is not checked out
node .claude/skills/review-branch/scripts/review-branch.js --allow Client/package-lock.json,Client/package.json
```

It reads git objects only (uncommitted changes are not reviewed; it says so), compares the head
with its merge-base with the base, and prints `BLOCKS`, `REMARKS`, `NOTES`, `NOT CHECKED` and the
checks that passed. Exit 1 when something blocks. A few seconds, up to a minute on a branch of
many commits; plain Node 12 to 24.

Base: `origin/test.teststatic` for a branch that goes there (the usual way, `CLAUDE.md` "Branches
and deploy"); `develop` when the branch will be merged into `develop` first. State the base, the
merge-base and the head in the report: the review is relative to them.

`--allow <paths>` is for a protected or large file that is the point of the branch (a dependency
update changes `package-lock.json`; a Node change touches `.nvmrc` and `engines`). Pass it only when the
branch's request says so, and name it in the report.

`--skip commits,changelog` leaves those two checks out and lists them under `NOT CHECKED`. It is for
a branch that only carries commits that were reviewed when they entered a long-lived branch (the
pull request check of GitHub uses it for `test.teststatic` into `production.avs4you`, see
`Client/README.md`, "Pull request check"); not for a branch of your own.

## 2. What the script checks, and what to do with a finding

| Tag | Blocks when | Remark when | Fix |
|---|---|---|---|
| `[translations]` | `node scripts/check-i18n.js` fails on the head (its own baseline); the branch adds a missing, extra or empty value, a tag or placeholder difference, or a duplicate key that the merge-base did not have; `i18n-baseline.json` gained entries | values identical to English were added; the baseline lists problems fixed now | `translations.md`; translate with `edit-text` section 3; `--update-baseline` only for fixed problems |
| `[pages]` | a new page passes `title` or `metaDescription` to `<Layout>` empty or not at all | a new page passes a literal English title; an edited page lacks them | `pages.md`, "Required shape" |
| `[names]` | an added file in `src/images` or `static` differs only in case from another (path or file name); an import names a file in another case | a file name is not lower case ASCII; an `ImageGQL` name now exists twice | `images-and-static.md`, "File names" |
| `[files]` | build output, generated routes, cache, `node_modules`, a `yarn.lock`, editor files; a file over 10 MB | a binary file over 1 MB | `git-commits.md` section 5; `images-and-static.md`, "Size" |
| `[secrets]` | an added line looks like a key, token or password | | stop and tell the person; never print the value in the report |
| `[attribution]` | a commit message or an added line carries AI attribution | | `git-commits.md` section 1; a pushed commit cannot be rewritten: tell the person |
| `[commits]` | | a subject is not `type: summary`, is longer than 72 characters or ends with a period | `git-commits.md` section 2 |
| `[changelog]` | a visitor-visible commit and no new line in `Client/Changelog.md`; a new line under the wrong version | the line is in another commit than the change; a line is not `* ...` or under no `###` | section 4 |
| `[protected]` | `.jenkins/`, `Server/Web.config`, `Server/AppSettings.config`, `Client/package-lock.json`, `Client/.nvmrc`, or dependencies or `engines` in `Client/package.json` changed | analytics lines of `analytics-scripts/index.js` or `pages/_document.js` changed; an `id` was removed from a page or component | `CLAUDE.md`, "Do not touch without an explicit request" |

"Visitor-visible" means a commit of type `feat`, `fix` or without a type that changes
`Client/src`, `Client/static`, `Client/lib`, `Client/loaders`, `Client/pages/_app.js` or `_document.js`,
`Client/next.config.js`, `Client/robots-txt.config.js` or a build script (`Client/scripts/build-*.js`,
`finish-export.js`). A locale
file whose parsed content did not change (keys reordered, a duplicate removed that `JSON.parse`
already ignored) does not count. A `docs`, `chore`, `build` or `refactor` commit never counts: if
one of them does change what a visitor sees, that is a finding of section 3.

Old commits break today's rules (the history has long subjects, changelog lines in separate
commits, `Co-Authored-By` trailers on `test.teststatic`). Report them as found; never rewrite pushed
history to clear them.

## 3. The judgment part: read the diff

The script cannot see intent. Read every changed file whole at the head
(`git show <head>:<path>`), not only its hunks, and trace it to the pages a visitor opens:
a component to every page that imports it (`grep -rln "components/<name>" Client/src`), a locale
key to its uses (`node .claude/skills/edit-text/scripts/locale-keys.js show <key>`).

Check, and cite the rule for each finding:

- **Duplicates** (`no-duplicates.md`): a new component, style block, helper, key or image that
  already exists; a copied file edited for one page; a second copy of a component that could
  take a prop. Run the searches of its table yourself; this is the owner's firmest rule.
- **Texts** (`translations.md`): new keys in all 12 files, next to their page's keys, named with the
  page prefix; a shared value changed for one page ("Same English, different translation"); English
  literals in JSX; translations that are plainly English or machine-like in a locale.
- **Pages** (`pages.md`): `Link` from `src/components/link` for site pages, `id` on new links and
  buttons, the list "When you add or remove a page, also check" done for a new or removed page.
- **Styles** (`Client/README.md`, "Component styles"): a module next to its component, tokens instead of literals,
  no new plain class name in a global file; a new shared component has a story.
- **Design system** (`.claude/ds-artifact/CONTRACT.md`, "When to rebuild"): a `project/` older than the
  components is neither a blocker nor a remark. If the branch changes a shared component, a story, a token or
  a shared style, offer the rebuild in one line after the report; do not run it without a yes.
- **Images** (`images-and-static.md`): the right folder, `alt` on every `<img>`, sizes.
- **Seasonal switches**: a banner switched with a constant, not `display: none` (`CLAUDE.md`,
  "Frequently edited data"; `seasonal-campaign`).
- **Store links and prices**: every place of a coupon or link changed, in every locale, with each
  locale's currency (`edit-text` section 5).
- **`Server/`**: a change there does not reach the server by itself (`deploy-and-server.md`).
- **Commits**: one logical change each; changelog lines readable by the person who checks the site.
- **Checks the author claims**: the report or PR says which pages were opened, in which locales and
  widths, and whether `npm run build` ran where `CLAUDE.md` requires it. Missing evidence is a remark.

## 4. The changelog

The format and the version rule are in `CLAUDE.md` ("Commits and the changelog"); the script names
the version the new lines belong under (it compares the top `## 1.0.N` of the base and of
`origin/production.avs4you`). To write missing lines:

1. List what a visitor sees: `git log --format='%h %s%n%b' <merge-base>..HEAD` and the
   `[changelog]` finding. One line per visible change, not per commit; a fix-up of the same branch
   joins the line of its change.
2. Write them in the style of the newest entries of `Client/Changelog.md`: start with the page file
   in backticks or the area ("Top banner of the site", "products info"), say what changed for the
   person who checks the site, and name files a visitor downloads (`static/...`).
3. In review mode, propose the lines in the report. In self-review mode the lines belong in the
   commit of their change; when that commit exists already, show the person the two ways and let
   them choose (`git-commits.md` section 6): amend it (only if it was never pushed) or one
   `docs: changelog for <what>` commit.

## 5. Report

In the person's language, short, most important first:

```
Branch <head> (<sha>) against <base> (<sha>), merge-base <sha>: <n> commits, <n> files.

Blocks the merge (<n>)
1. <what, where (file:line or commit), which rule, how to fix>

Remarks (<n>)
1. ...

Not checked
- <what and why: pages not opened, npm run build not run, a store link, a form>
```

A finding the script reported and you judge wrong goes into the report as "script finding
rejected" with the reason, and into `skill-retro` afterwards. Do not push, merge or open a pull
request as part of the review (`CLAUDE.md`, "Branches and deploy").
