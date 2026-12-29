# CLAUDE.md

Guidance for Claude Code in this repository: the source of the AVS4YOU marketing site,
www.avs4you.com. Many contributors are not developers, so explain what you do in plain words.

**Reply in the language the person writes in** (many write in Russian). Everything committed
(code, comments, commit messages, `Client/Changelog.md`, docs) stays in English.

Rules for specific areas load from `.claude/rules/` when you touch their files: no duplicates
(`no-duplicates.md`), translations (`translations.md`), pages (`pages.md`), images and static files
(`images-and-static.md`), commits (`git-commits.md`), deploy and server (`deploy-and-server.md`).

## Layout

| Path | What it is |
|---|---|
| `Client/` | The site: Next 16 (Pages Router, static export) + React 19, built into static files |
| `Client/src/pages/` | One file per page (57 files); each becomes 12 pages, one per locale |
| `Client/pages/` | The routes of Next, written by a script from `src/pages`; only `_app.js` and `_document.js` are kept by hand and in git |
| `Client/src/components/` | Shared components, one folder each (`index.js`); `layout.js` is the page frame, its parts are `page-head/`, `analytics-scripts/`, `promo-banners/` and `exit-popup/` |
| `Client/src/containers/`, `Client/src/screens/` | Page parts used by some product pages |
| `Client/src/locales/<locale>/common.json` | All site texts, one flat JSON file per locale |
| `Client/src/styles/*.scss` | The global styles, one file per page or group of pages, plus `common.scss`; their list and order: `style-files.js` |
| `*.module.scss` next to a component or page | The styles of that component or page |
| `Client/src/styles/tokens.scss` | The design tokens: the one place for shared colours, sizes and breakpoints; `tokens.js` is generated from it |
| `Client/src/images/` | Images imported by the code (bundled by webpack) or shown by `ImageGQL`; WebP, SVG, and a few PNG and JPG that WebP does not make smaller |
| `Client/static/` | Copied to the site root as is: downloads, gift files, pads files, `products-info.js`, `static-data.js` |
| `Client/stories/`, `Client/.storybook/` | Storybook: the shared components, the design tokens, the icons (`Client/README.md`, "Storybook") |
| `Client/scripts/check-i18n.js` | The translation check and its baseline `i18n-baseline.json` |
| `Client/Changelog.md` | What changed on the site, by version |
| `Server/` | A separate ASP.NET Web API (.NET Framework 4.8) for the site forms; not part of the site build. How to build and run it: `Server/README.md`; how to deploy it by hand: `Server/DEPLOY.md` |
| `tools/site-compare/` | Compares two running copies of the site page by page; how to run it: its `README.md` |
| `.jenkins/` | Deploy pipeline to S3 + CloudFront; needs Node 24 on the build machine ("Branches and deploy") |

There are no tests and no linter; the only CI check is the pull request workflow
`.github/workflows/pull-request-check.yml` (`Client/README.md`, "Pull request check").

## Commands

All in `Client/`. Node **24** (`Client/.nvmrc`, `engines`) with its own npm; `package-lock.json` is
the only lock file, never use Yarn. How the build works: `Client/README.md`.

```sh
npm ci                            # not `npm install` unless asked: it can rewrite package-lock.json
npm run dev                       # http://localhost:3100/
npm run build                     # into Client/out/ (about 1 min, 308 MB); fails on a capital letter in a path
npm run serve                     # http://localhost:3101/ , serves out/ the way the hosting does
npm run storybook                 # http://localhost:6006/
node scripts/check-i18n.js        # translation check, no install needed (= npm run check-i18n)
node scripts/design-tokens.js     # writes src/styles/tokens.js from tokens.scss; --check only checks
```

`npm run dev` shows a changed text, component or module after a reload of the page. Restart it after a
change in `src/styles/` and after adding a page: those lists are written once, at the start.

## How a page is built

- **File and URL.** `src/pages/<name>.aspx.js` is served at `/<name>.aspx` (the `.aspx` keeps
  the URLs of the old ASP.NET site); `index.js` is `/`, `404.js` the not-found page.
  `scripts/build-routes.js` writes the routes of every page into `Client/pages/`: `en` at the root, the
  other 11 (`de it fr es jp pl ko da nl pt zh`) under `/<locale>/`, e.g. `/de/downloads.aspx`.
  Japanese is `jp`, not `ja`. The list of locales is `src/locale-list.js`; the build and
  `robots-txt.config.js` read it, and page code takes it from `pageContext.availableLocales`.
- **Texts.** Each locale's `common.json` becomes one script that the browser loads once for all pages, and
  `pages/_app.js` puts the texts into the page context; the page is
  exported as `withI18next({ ns: "common" })(Page)`, which gives it the props `t` and `locale`.
  Text is `t("key")`; text with markup uses `<Trans i18nKey="key" components={[...]} />` with
  numbered tags `<0>...</0>` in the value. Only the texts of the page's own locale are loaded, so a key
  missing from it shows the key itself, not the English text.
- **Frame.** Every page renders `<Layout>` (`src/components/layout.js`) with
  `pageContext={this.props.pageContext}` and `t`. Layout puts the page together:
  `page-head/index.js` (`<title>`, meta description and keywords, the canonical and hreflang links
  built from the page path, the fonts of the seasonal banners), `analytics-scripts/index.js` (GTM,
  gtag, Bing UET, Avangate and Impact affiliate scripts), the top banner and the side banner
  (`promo-banners/`), header, footer, the cookie message and the exit pop-up "70% OFF"
  (`exit-popup/index.js`). Props: `title`, `metaDescription`, `metaKeywords`, `className`, `headerIsDisabled`,
  `footerIsDisabled`, `isTinyFooter`, `plNewsIsDisabled` (hides the top and side banners),
  `customBackgroundColor`, `isTransparentHeader`, `getDevice`, `installerAutoSelectIsDisabled`.
  No page passes an empty `title` or `metaDescription` any more, and a new or edited page must not
  (`.claude/rules/pages.md`). The texts added in December 2026 are the keys ending in `MetaTitle` and
  `MetaDescription` in the block "PAGE META TITLES AND DESCRIPTIONS" at the end of each locale file.
- **Links between pages** use `src/components/link` (`import Link from "../components/link"`),
  which is built on `next/link` and adds the locale prefix: write `to="/downloads.aspx"`, never `/de/...`.
- **Styles.** Two kinds of SCSS. A component or a new page has a module next to it, imported last:
  `text/text.module.scss`, `src/pages/<name>.module.scss`; its class names are unique, and the rules for
  writing it are in `Client/README.md`, "Component styles". The global files in `src/styles/` are
  not imported by a page: `style-files.js` lists them, and all of them reach every page as one
  stylesheet, so a plain class name there can hit other pages. An existing page keeps the kind it
  has. styled-components is removed and must not come back.
  **Values come from the design tokens** in `src/styles/tokens.scss`
  (129: colours, fonts, font sizes and weights, breakpoints, widths, radii, shadows, spacing), each
  with a note on its role. In a module: `@use "../../styles/tokens" as *;` (in `src/styles/`:
  `@use "tokens" as *;`) and `color: $text-body;`. Where a script needs the value:
  `import tokens from "../../styles/tokens";` and `color={tokens.textBody}`. Choose by role, not only by value (`text-on-dark` and `surface-white` are
  both white). A new literal is right only for a value used in one place; a near value
  (`#f5f5f5` next to a token `#f9f9f9`) is not replaced by the token without the owner's yes: it
  changes the page. A breakpoint in a script (`isTablet` and `isMobile` in `layout.js` and
  `menu-wrapper`, the `breakpoint` of a slick carousel) must equal the token the CSS of the same
  block uses. `src/styles/tokens.js` is generated: after changing `tokens.scss` run
  `node scripts/design-tokens.js` and commit both files.
- **Images.** `import pic from "../images/<page>/pic.webp"` and `<img src={pic} alt="..." />`
  (about 500 imports; `pic` is the address of the file), or `<ImageGQL imageName="pic.webp" />`
  (`src/components/image-gql`, about 60 uses), which shows the picture of `src/images` found **by file
  name alone**. A new PNG or JPG is first turned into WebP: `npm run webp -- <file>`. Details:
  `.claude/rules/images-and-static.md`.
- **Navigation** is in `src/components/header/index.js` and `src/components/footer/index.js`;
  the other places a new page may need are in `.claude/rules/pages.md`.

## Frequently edited data

| What | Where |
|---|---|
| Product versions, release dates, installer sizes in MB | `Client/static/products-info.js` (its header comment explains the fields; `shortVersion()` gives "26.1") |
| Installer download URLs and the x64 / x86 / XP choice | `Client/src/components/download-links/index.js` |
| Pads files (XML for download portals) | `Client/static/pads/`, listed on `padfiles.aspx`; updated with `products-info.js` on a release |
| Top banner of every page | `Client/src/components/promo-banners/campaigns.js`: `SHOW_ADVENT_BANNER` (off), `SHOW_BLACK_FRIDAY` (off). The banners are `advent-banner.js` and `black-friday-banner.js` in the same folder; the wheel is `src/components/black-friday` |
| Halloween side banner | `promo-banners/campaigns.js`: `SHOW_HALLOWEEN_SIDE_BANNER` (off); the component is `src/components/halloween-side-banner` |
| Store links and coupons | Hard-coded `store.avs4you.com/order/checkout.php?...&COUPON=...` URLs in pages, `promo-banners/campaigns.js` (`halloweenBannerLinks`), `black-friday/prizes.js`, and in locale values (14 store links in `en`, 10 of them with a coupon) |
| Prices | Locale values, per locale (`register.aspx` shows the key `"$69/00"`, whose `en` value is `$149.00`) |
| API address and public reCAPTCHA key of the forms | `Client/static/static-data.js` |
| robots.txt | Written by the build (`scripts/build-sitemaps.js`) from `Client/robots-txt.config.js` |
| Fonts | Open Sans, the font of every page: `FONTS` in `Client/pages/_document.js` (weights 200-800). The fonts of the seasonal banners: `BANNER_FONTS` in `promo-banners/campaigns.js`, each loaded only while its `SHOW_` constant is on; with all of them off no second stylesheet is linked. Add a family or weight only when a style rule uses it; a page does not link its own copy |

Seasonal banners: switch them with a constant like `SHOW_BLACK_FRIDAY`, not with
`display: none` (a hidden component still renders and its images still ship).

`sitemap.xml` is a sitemap index written by the build (`scripts/build-sitemaps.js`). It
lists `sitemap-pages.xml`, also written by the build: every page in every locale with its hreflang
links, without the 404 pages and the paths `robots-txt.config.js` disallows, so a new page reaches
it by itself; and `sitemap-guides.xml`, the list of the `/guides/` addresses, which are not built
here: `Client/static/sitemap-guides.xml`, kept by hand (change `GUIDES_SITEMAP_LASTMOD` in
`scripts/build-sitemaps.js` with it). The blog has its own sitemap, `/blog/sitemap_index.xml`, named in
`robots.txt` next to ours. The deploy uploads all of them and copies the old bucket's
`sitemap.xml` only when the build made none (`copy_sitemap` in `.jenkins/deploy.sh`).

## Branches and deploy

- Work goes on a feature branch from `develop`. Changes reach the site through `test.teststatic`
  (teststatic.avs4you.com) and then `production.avs4you` (www.avs4you.com), by pull request on
  GitHub. `test.new` deploys new.avs4you.com. `master` and `develop` follow `production.avs4you` but
  can lag behind it: `git log --oneline develop..origin/production.avs4you` shows by how much.
- **A push to `test.new`, `test.teststatic` or `production.avs4you` deploys at once**
  (`githubPush()` in `.jenkins/Jenkinsfile`): Jenkins builds `Client/` and switches CloudFront to
  a new S3 bucket. Claude never pushes or merges into these branches, and never pushes anything
  unless asked in this conversation.
- **The first deploy of the Next build waits for the build machine.** `.jenkins/deploy.sh` runs
  `npm ci` and `npm run build` on the Node of `Client/.nvmrc` (24), stops when one of them fails, and
  uploads `Client/out/`. The Jenkins agent had Node 16.20.2 when last checked (23.12.2026); with it the
  deploy stops before the build and the site stays as it was. A branch with this build goes to a
  deploy branch only on the owner's word, `test.teststatic` first: `Client/README.md`, "Deploy".
- Work in the branch that is checked out; do not create, switch, rename or delete a branch
  without asking.

## Commits and the changelog

- Subject `type: summary` in English, one logical change per commit:
  `.claude/rules/git-commits.md`.
- **No AI attribution**: no `Co-Authored-By: Claude ...`, no "Generated with Claude Code", in
  commits, pull requests or the changelog. The author is the person who commits.
- **`Client/Changelog.md`**: a change a visitor can see adds its lines in the same commit. The
  format, from the file's history:

  ```
  ## 1.0.N (DD.MM.YYYY)
  ### New
  * `downloads.aspx`: what changed, written for the person who checks the site
  ### Fixes
  * ...
  ### Removed
  * ...
  ```

  Newest version on top; only the sections needed. A line starts with the page file name in
  backticks or names the area ("Top banner of the site", "products info"). Build, docs and
  repository changes a visitor cannot see get no entry. `version` in `package.json` is unrelated
  and is not bumped.

  **One version per production release.** A version collects every change until it is on
  production; only then does the next change start a new one. To pick the version, after
  `git fetch` compare the top `## 1.0.N` of `origin/test.teststatic` (it can be ahead of
  `develop`) with the top of `origin/production.avs4you`
  (`git show origin/<branch>:Client/Changelog.md`):
  - the same number: that version is released, start `1.0.N+1` with today's date;
  - `test.teststatic` is higher: that version is still open, add the lines under it and set its
    date to today. If your branch does not have that heading yet, add it with the same number,
    so the lines join it when the branch is merged.

## Before saying a change is done

1. `node scripts/check-i18n.js` in `Client/` ends with "OK: no new errors" (exit 0) whenever a
   locale file or a `t()` key changed; `node scripts/design-tokens.js --check` ends with "OK"
   whenever a style changed.
2. `npm run dev`; the changed page opened at `/<page>.aspx` and
   at least one prefixed locale (`/de/<page>.aspx`, and `/jp/` for long texts), wide and narrow;
   no new errors in the browser console. A changed shared component: its stories too
   (`npm run storybook`).
3. `npm run build` when a page was added or removed, or `next.config.js`, `pages/_*.js`, `lib/`, `scripts/`,
   `layout.js` or one of its parts, dependencies or `static/` changed. A change that must not alter other
   pages is compared with the test site: `npm run serve` in `Client/`, then `tools/site-compare`
   (its `README.md`).
4. `git status` shows only the files of the change: no `out/`, `.next/`, `generated/`, `.cache/`,
   `node_modules/`, no routes in `Client/pages/`.
5. Say what you did not check and why (a form submit, a width, a locale).

## Do not touch without an explicit request

- `.jenkins/`, the deploy branches, `git push` of any kind.
- `Server/AppSettings.config` values: placeholders, and they must stay placeholders.
  `Server/Web.config`: it goes to the server as it is.
- `Client/package-lock.json`, dependencies in `package.json`, `Client/.nvmrc` and `engines`.
- `Client/scripts/i18n-baseline.json` by hand (only `--update-baseline`: `translations.md`).
- Analytics and affiliate scripts in `src/components/analytics-scripts/index.js` and
  `Client/pages/_document.js`, and existing `id`
  attributes of links and buttons (`id="downloads_header"`): the GTM container is configured
  outside this repository and may use them.
