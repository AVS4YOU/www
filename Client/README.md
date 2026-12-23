# AVS4YOU site (client)

The static marketing site www.avs4you.com, built with Gatsby 2 and React 16.
Every page in `src/pages` is generated once per locale: English at the root
(`/video-editor.aspx/`) and the other 11 locales under a prefix
(`/de/video-editor.aspx/`). See `gatsby-node.js`; the locale texts are in
`src/locales/<locale>/common.json`.

## Requirements

- **Node.js 16.20.2**, the version in [`.nvmrc`](.nvmrc): the last 16.x and the
  newest Node that builds the site without a workaround. The `engines` field
  of `package.json` allows Node 16.x only, and yarn refuses to install or run
  scripts on any other version. The build machine of the deploy runs 16.20.2
  by default (`node -v` there, checked on 23.12.2026). Node 14 built the same
  site and was allowed until that was known; Node 12 never worked
  (`gatsby-source-filesystem` 4.x needs Node 14.15 or later). Node 18 and later cannot build
  the site as it is (webpack 4 in Gatsby 2 fails with
  `error:0308010C:digital envelope routines::unsupported`); for local work on
  them see [Local work on Node 18 and later](#local-work-on-node-18-and-later-not-for-deploy).
- On Linux, zlib 1.2.9 or later (Debian 10, Ubuntu 18.04 or newer). The
  prebuilt `mozjpeg` binary needs it; on older systems `yarn install` tries
  to compile mozjpeg from source and fails unless `nasm` is installed.
- **Yarn 1** (classic, tested with 1.22.19). `yarn.lock` is the only lock file;
  do not use npm.
- Git. Nothing else needs to be installed globally (no global `gatsby-cli`).

Switch to the pinned version before installing, for example:

```sh
cd Client
nvm install && nvm use    # nvm reads .nvmrc
fnm install && fnm use    # so does fnm
```

With nvm-windows, which does not read `.nvmrc`, run
`nvm install 16.20.2` and `nvm use 16.20.2`. If that Node has no `yarn`,
install it for that version: `npm install -g yarn@1.22.19`.

## Local work on Node 18 and later (not for deploy)

If you only have a newer Node, you can still install, run and build the site
locally with a workaround. Verified (install and build) with Node 18.20.8 on
Linux after the dependency refresh of `yarn.lock`; before it, also with Node
20.20.2, 22.24.0 and 24.24.0 on Linux and with Node 24.22.1 on Windows
(install, build and `yarn develop`).

Webpack 4 in Gatsby 2 hashes with MD4, which OpenSSL 3 in Node 17+ disables
unless Node runs with `--openssl-legacy-provider`; without that flag the build
fails with `error:0308010C:digital envelope routines::unsupported`.
`--ignore-engines` is needed because `engines` does not list these versions.

PowerShell:

```powershell
cd Client
yarn install --frozen-lockfile --ignore-engines
$env:NODE_OPTIONS = "--openssl-legacy-provider"
yarn --ignore-engines develop
yarn --ignore-engines build
Remove-Item Env:NODE_OPTIONS    # before switching back to the pinned Node
```

bash:

```sh
cd Client
yarn install --frozen-lockfile --ignore-engines
NODE_OPTIONS=--openssl-legacy-provider yarn --ignore-engines develop
NODE_OPTIONS=--openssl-legacy-provider yarn --ignore-engines build
```

Limits:

- Never set the flag with the pinned version. Node 16 refuses to
  start with it (`--openssl-legacy-provider is not allowed in NODE_OPTIONS`).
- `engines` stays `16.x` on purpose, so that Jenkins stops at
  `yarn` with a clear error instead of failing later in the build when its
  Node is wrong.
- Do not deploy a build made on Windows. A case-insensitive file system merges
  two pictures of the same content whose names differ only in case (such a pair,
  `ve.png` and `VE.png`, was removed in December 2026; none is left), and S3 is
  case-sensitive, so a merged file would make one of the two URLs return 404.
  Never add a picture whose name differs from another one only in case.
- The translation check needs neither the flag nor `--ignore-engines` when you
  run it as `node scripts/check-i18n.js` (see
  [Check the translations](#check-the-translations)).

## Install

```sh
cd Client
yarn install --frozen-lockfile
```

`--frozen-lockfile` installs exactly what `yarn.lock` records and fails instead
of changing it. A clean install takes about 2-3 minutes. The peer dependency
warnings it prints are known and harmless.

## Run the development server

```sh
yarn develop
```

The site is at http://localhost:8000/ (GraphiQL at
http://localhost:8000/___graphql). Pages rebuild when you save a file.

## Build

```sh
yarn build
```

The site is written to `Client/public/`: about 4,940 files, 1.5 GB, including
734 HTML files (60 page files x 12 locales, the 404 pages, and the HTML files
copied from `static/`). Files in `static/` are copied to `public/` as they
are. `public/` and `.cache/` are not committed; delete both to build from
scratch.

Pictures are never put into the code as base64: `onCreateWebpackConfig` in
`gatsby-node.js` sets the limit of Gatsby's `url-loader` to one byte. With
Gatsby's default (10,000 bytes) every small background picture of the site was
repeated in the HTML of every page, because the whole CSS is inlined there: a
page was about 1 MB of HTML instead of about 300 KB.

A clean build took about 2.5 minutes on a 24-core machine. Most of that time
goes to generating 2,887 image thumbnails with sharp, so expect it to take
longer on fewer cores. Two warnings are expected and do not fail the build:
`Plugin gatsby-source-filesystem is not compatible with your gatsby version`
and `` `isModuleDeclaration` has been deprecated, please migrate to
`isImportOrExportDeclaration` `` (a Babel notice from a build plugin).

To check the result locally, run `yarn gatsby serve` after the build: it
serves `public/` at http://localhost:9000/.

### Sitemap and robots.txt

`public/sitemap.xml` is a sitemap index of two files. `sitemap-pages.xml` is written by the build
(`onPostBuild` in `gatsby-node.js`): every page in every locale with its hreflang links, without
the 404 pages and the paths that `robots-txt.config.js` disallows. `sitemap-guides.xml` is the list
of the `/guides/` addresses, which this site does not build; it is kept by hand in
`static/sitemap-guides.xml` (change `GUIDES_SITEMAP_LASTMOD` in `gatsby-node.js` when you change
it). The blog is WordPress and keeps its own sitemap, `/blog/sitemap_index.xml`; `robots.txt`
(generated from `robots-txt.config.js`) names both `sitemap.xml` and that one.

## Check the translations

```sh
yarn check-i18n                       # on the pinned Node
node scripts/check-i18n.js            # on any Node from 12 to 24, no install needed
node scripts/check-i18n.js --locale de,fr
node scripts/check-i18n.js --strict   # ignore the baseline, list every problem
node scripts/check-i18n.js --json     # machine-readable, e.g. the list of missing keys per locale
node scripts/check-i18n.js --update-baseline
```

The script compares `src/locales/<locale>/common.json` of every locale folder
with `en`. It prints a table per locale, then the details, and exits with 1
if something fails (`--help` lists all options).

**Errors** (they fail the check):

- a file that is not UTF-8, not valid JSON, not a flat object of strings, or
  that has the same key twice (`JSON.parse` silently keeps the last one, so the
  script reads the text itself). These are *structural* errors, they are never
  baselined;
- a key that is in `en` but missing in the locale, or in the locale but not in
  `en`;
- an empty value (a value of only spaces counts as empty). Exception: where the
  English value is blank too, the blank value is correct: such keys (`Just`,
  `japanTextVideoeditor`) are glue between parts of a sentence. In `en` itself a
  blank value is an error only for a key that no code uses;
- `{{placeholders}}` or HTML tags (`<b>`, `</b>`, `<br/>`, the numbered
  `<0>`, `</0>` of `Trans`) that differ from the English text.

**Warnings** (listed, never fail): a value identical to English, English keys
that appear nowhere in `src/` or `static/` as a quoted string, and keys used as
`t("...")` in the code that are missing from `en`. A value may stay identical
to English when its English text has no word to translate: only numbers, URLs,
tags, product names (`AVS Video Editor`), well-known brands and format names
(`Windows`, `MP3`). Names of people, for example, are still reported.
Section markers such as `"****COMMON****"` are comments in the files; every check
ignores them (except duplicate keys).

**Baseline.** The locales already have hundreds of known problems, so the check
only fails on problems that are not listed in
[`scripts/i18n-baseline.json`](scripts/i18n-baseline.json): that is what a
pull request must not make worse. The file lists the keys per locale and
problem type. When you fix problems (fill in translations, remove extra keys),
run `node scripts/check-i18n.js --update-baseline` and commit the smaller file;
the report tells you which baselined entries are already fixed. Do not add
entries by hand. `--update-baseline --locale de` rewrites only that locale.
`--strict` ignores the file.

**Values that stay English on purpose.** The warning "identical to English"
would repeat forever for product names, format lists or reviewers' names.
[`scripts/i18n-same-as-en.json`](scripts/i18n-same-as-en.json) lists, per
locale, the keys whose value was reviewed and is meant to equal English; a
listed key is not reported as identical, and the table shows how many were
accepted. The file is edited by hand, one sorted array per locale
(`{"zh": ["AVS4YOU", "Windows 11/10"], ...}`); the script never writes it.
An entry that no longer fits (the key is gone, or the value is not identical
any more) is a warning, a malformed file (unsorted, a key twice, an unknown
locale) is a structural error. To review a locale, run
`node scripts/check-i18n.js --list-identical --locale zh`: it prints, in the
order of `en`, the identical values of keys the code uses that are not yet
listed, one `key: "..."   en value: "..."` per line (`--json` for a machine-readable list).

Structural errors are never in the baseline. The locale files have no
duplicate keys now and the default mode exits 0; a key added twice to a file
(the second text silently wins) or a broken file fails the check at once.

## Design tokens

The colours, fonts, font sizes, breakpoints, radii, shadows and widths the site
shares are written once, in `src/styles/tokens.less`, each with a note on where
it is used. LESS files import that file; styled-components and inline styles use
`src/styles/tokens.js`, which a script generates from it:

```sh
node scripts/design-tokens.js           # writes src/styles/tokens.js after a change of tokens.less
node scripts/design-tokens.js --check   # fails if tokens.js is stale or the code uses an unknown token
node scripts/design-system-page.js      # writes design-system.html, the page with all tokens
```

In a LESS file of `src/styles/` (`reference` adds no CSS of its own):

```less
@import (reference) "tokens.less";
.page { color: @text-body; @media (max-width: @bp-phone-l) { font-size: @font-size-16; } }
```

In a component (`text-body` is `textBody`, `font-size-16` is `fontSize16`):

```js
import tokens from "../../styles/tokens";
const Title = styled.p`color: ${tokens.textBody}; @media (max-width: ${tokens.bpPhoneL}) { font-size: ${tokens.fontSize16}; }`;
```

- Commit `tokens.less` and `tokens.js` together; never edit `tokens.js` by hand.
- Choose a token by its role, not only by its value: `text-on-dark` and
  `surface-white` are both white, but one is a text colour and the other a
  background.
- A value that is used once stays a literal. A value that several pages share
  becomes a token.
- The size props of `Text` and `Button` (`fontSize={18}`) are numbers and take
  no token.

`design-system-page.js` shows every token with a sample, its value, its role and
the files that use it most. Pass a path to write it somewhere else. The page is
not part of the site and is in `.gitignore`: it repeats the tokens and counts
their uses, so a committed copy would be out of date after the next change.

## Pull request check

[`.github/workflows/pull-request-check.yml`](../.github/workflows/pull-request-check.yml)
runs on every pull request into `develop`, `test.teststatic`, `production.avs4you` and
`master`, and again on every push to it. It shows as three checks on the pull request:

| Check | What it runs | Fails when |
| --- | --- | --- |
| **Translations** | `node scripts/check-i18n.js` in `Client/` | the translation check above reports a new error |
| **Branch review** | `node .claude/skills/review-branch/scripts/review-branch.js origin/<base branch>` | the review prints a **BLOCK**. Remarks and notes only inform |
| **Build** | `yarn install --frozen-lockfile` and `yarn build` in `Client/` on the Node version of `.nvmrc`, then a count of the HTML files | the install or the build fails, or `public/` has fewer HTML files than 12 times the page files in `src/pages` (one per locale; adding or removing a page moves the floor) |

The workflow only reads the repository: it has no secrets, never pushes, never uploads
the site and does not touch `.jenkins/`. Deploy is still Jenkins, by push.

### Read a red result

- Click **Details** next to the failed check on the pull request.
- **Translations**: the log is the table of `check-i18n.js` ("Check the translations"
  above); fix the errors it lists under "new errors".
- **Branch review**: the blocks are shown as red lines on the check, and the whole review is
  on the **Summary** page of the run (left side, above the jobs): BLOCKS, REMARKS, NOTES, what
  was not checked. How to fix each tag: `.claude/skills/review-branch/SKILL.md`, section 2.
  The review looks at what the merge into the base branch would produce, so it counts the
  merge as one extra "merge(s)" and names the head `HEAD`.
- **Build**: the log of the step that failed (`Install`, `Build the site` or
  `Check the result`); the Summary lists the times and the sizes.
- A pull request that has merge conflicts gets no checks at all until the conflicts are
  resolved: GitHub does not start the workflow without a merge to test.

### Run the same checks before you push

```sh
cd Client
node scripts/check-i18n.js                      # Translations
cd ..
git fetch
node .claude/skills/review-branch/scripts/review-branch.js origin/test.teststatic   # Branch review: use the base of your pull request
cd Client
yarn install --frozen-lockfile && yarn build    # Build, on the pinned Node (see Requirements)
```

### A pull request whose point is a protected file

The review blocks changes to files that are only changed on request (`Client/yarn.lock`,
`Client/package.json` dependencies and `engines`, `Client/.nvmrc`, `.jenkins/`,
`Server/Web.config`, `Server/AppSettings.config`) and files over 10 MB. When that is what the pull request is for, a
person with triage access or more (not the author of a fork) adds one of these **labels** to
the pull request, and the check runs again by itself:

| Label | Lets through (only these paths) | Typical pull request |
| --- | --- | --- |
| `allow-dependencies` | `Client/yarn.lock`, `Client/package.json` | a dependency update, including Dependabot's |
| `allow-node-version` | `Client/.nvmrc`, `Client/package.json` | a Node upgrade |
| `allow-deploy-pipeline` | `.jenkins/` | a change to the deploy pipeline |
| `allow-server-config` | `Server/Web.config`, `Server/AppSettings.config` | a change to the forms server config |
| `allow-large-files` | files over 10 MB under `Client/static/` and `Client/src/images/` | a large video or image the owner agreed to |

The finding turns from a block into a note on the Summary, with the label named. Nothing
else is relaxed: secrets, build output, translations, the changelog and AI attribution in
commits still block. The label is no review: someone still has to approve the pull request.
Add the label first and push after; if you add it to a run that is already red, do not use
"Re-run jobs" (it replays the old labels), push or remove and add the label again.

### Pull requests between long-lived branches

A pull request whose head is `develop`, `master`, `test.teststatic`, `test.new` or
`production.avs4you` of this repository (`test.teststatic` into `production.avs4you`,
`production.avs4you` into `develop`) carries commits that were reviewed when they entered
the branch. Messages and changelog lines of old commits cannot be fixed, and the changelog
rule is about one new version, not a promotion. So here the review runs with
`--skip commits,changelog` and all labels at once: protected files are listed as notes, and
everything that describes the tree (secrets, build output, file names, translations,
large files) still blocks. The translations and the build run in full. A branch from a fork
that is merely named like a long-lived branch gets no such treatment.

### What it runs on

Hosted `ubuntu-24.04` runners, Node and the Yarn download cache from `actions/setup-node`.
The cache is keyed by `Client/yarn.lock` and, because the workflow runs only on pull
requests, is shared only between the runs of one pull request.
Measured for this repository in Docker (`node:14.21.3`, before the pin moved to 16.20.2; limited to 4 CPUs, the size of a runner
of a public repository: 4 CPUs, 16 GB RAM, 14 GB disk): `yarn install` 2.4 minutes and
`yarn build` 10.2 minutes, about 13 minutes for the whole Build check. It uses about 5 GB of
disk (`public/` 1.5 GB, `node_modules/` 0.9 GB, `.cache/` 0.2 GB, the Yarn cache 0.65 GB, the
sources the rest) and about 6 GB of memory at its peak. A private repository gets 2 CPUs and
8 GB, where the build would take roughly twice as long. The job stops after 30 minutes. The
Summary page of every run lists the real times and sizes.

### Once, by people with admin rights on GitHub

- Settings, Actions: Actions are enabled; "Require approval for first-time contributors" (or
  for all outside collaborators) is on, because the build runs the code of the pull request.
- Settings, Branches (or Rules): for `develop`, `test.teststatic`, `production.avs4you` and
  `master` require the status checks `Translations`, `Branch review` and `Build` before merging,
  and at least one approval.
- Create the five labels of the table above.

## Deploy

Jenkins (`.jenkins/Jenkinsfile`, `.jenkins/deploy.sh`) runs `yarn` and
`yarn build` in this folder for the branches `test.new`, `test.teststatic` and
`production.avs4you`, then uploads `public/` to S3 behind CloudFront. The
Jenkins agent has to run a Node version that `engines` allows (16.x);
its default Node is 16.20.2 (checked on 23.12.2026), the version of `.nvmrc` and the one the
build is tested with. `deploy.sh` prints `node -v` at the start of the build log.

## Storybook

`package.json` also has `storybook` and `build-storybook` scripts for the
components in `stories/`. They are not part of the site build.
