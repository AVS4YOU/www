# AVS4YOU site (client)

The static marketing site www.avs4you.com, built with Gatsby 2 and React 16.
Every page in `src/pages` is generated once per locale: English at the root
(`/video-editor.aspx/`) and the other 11 locales under a prefix
(`/de/video-editor.aspx/`). See `gatsby-node.js`; the locale texts are in
`src/locales/<locale>/common.json`.

## Requirements

- **Node.js 14.21.3**, the version in [`.nvmrc`](.nvmrc). The `engines` field
  of `package.json` allows Node 12.x, 14.x and 16.x, and yarn refuses to
  install or run scripts on any other version. Node 18 and later cannot build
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
`nvm install 14.21.3` and `nvm use 14.21.3`. If that Node has no `yarn`,
install it for that version: `npm install -g yarn@1.22.19`.

## Local work on Node 18 and later (not for deploy)

If you only have a newer Node, you can still install, run and build the site
locally with a workaround. Verified with Node 18.20.8, 20.20.2, 22.24.0 and
24.24.0 on Linux (install and build) and with Node 24.22.1 on Windows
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

- Never set the flag with the pinned version. Node 12, 14 and 16 refuse to
  start with it (`--openssl-legacy-provider is not allowed in NODE_OPTIONS`).
- `engines` stays `12.x || 14.x || 16.x` on purpose, so that Jenkins stops at
  `yarn` with a clear error instead of failing later in the build when its
  Node is wrong.
- Do not deploy a build made on Windows.
  `src/images/avs-video-editing-software/ve.png` and
  `src/images/avs-video-editor-final/VE.png` become one file on a
  case-insensitive file system (4,952 files in `public/` instead of 4,953),
  and S3 is case-sensitive, so one of the two URLs would return 404.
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

The site is written to `Client/public/`: about 4,950 files, 2 GB, including
734 HTML files (60 page files x 12 locales, the 404 pages, and the HTML files
copied from `static/`). Files in `static/` are copied to `public/` as they
are. `public/` and `.cache/` are not committed; delete both to build from
scratch.

A clean build took about 2.5 minutes on a 24-core machine. Most of that time
goes to generating 2,887 image thumbnails with sharp, so expect it to take
longer on fewer cores. Two warnings are expected and do not fail the build:
`Plugin gatsby-source-filesystem is not compatible with your gatsby version`
and `Browserslist: caniuse-lite is outdated`.

To check the result locally, run `yarn gatsby serve` after the build: it
serves `public/` at http://localhost:9000/.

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
- an empty value;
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
order of `en`, the identical values that are not yet listed, one
`"key"  =  "value"` per line (`--json` for a machine-readable list).

Structural errors are never in the baseline. The locale files have no
duplicate keys now and the default mode exits 0; a key added twice to a file
(the second text silently wins) or a broken file fails the check at once.

## Deploy

Jenkins (`.jenkins/Jenkinsfile`, `.jenkins/deploy.sh`) runs `yarn` and
`yarn build` in this folder for the branches `test.new`, `test.teststatic` and
`production.avs4you`, then uploads `public/` to S3 behind CloudFront. The
Jenkins agent has to run a Node version that `engines` allows; 14.21.3 from
`.nvmrc` is the one the build is tested with.

## Storybook

`package.json` also has `storybook` and `build-storybook` scripts for the
components in `stories/`. They are not part of the site build.
