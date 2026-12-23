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
| `Client/` | The site: Gatsby 2 + React 16, built into static files |
| `Client/src/pages/` | One file per page (59 files); each becomes 12 pages, one per locale |
| `Client/src/components/` | Shared components, one folder each (`index.js`); `layout.js` is the page frame, its parts are `page-head/`, `analytics-scripts/`, `promo-banners/` and `exit-popup/` |
| `Client/src/containers/`, `Client/src/screens/` | Page parts used by some product pages |
| `Client/src/locales/<locale>/common.json` | All site texts, one flat JSON file per locale |
| `Client/src/styles/*.less` | Page styles, one file per page or group of pages, plus `common.less` |
| `Client/src/styles/tokens.less` | The design tokens: the one place for shared colours, sizes and breakpoints; `tokens.js` is generated from it |
| `Client/src/images/` | Images imported by the code (bundled by webpack or resized by sharp) |
| `Client/static/` | Copied to the site root as is: downloads, gift files, pads files, `products-info.js`, `static-data.js` |
| `Client/scripts/check-i18n.js` | The translation check and its baseline `i18n-baseline.json` |
| `Client/Changelog.md` | What changed on the site, by version |
| `Server/` | A separate ASP.NET Web API (.NET Framework 4.8) for the site forms; not part of the site build. How to build and run it: `Server/README.md`; how to deploy it by hand: `Server/DEPLOY.md` |
| `.jenkins/` | Deploy pipeline: builds `Client/` and publishes it to S3 + CloudFront |

There are no tests and no lint script; the only CI check is the pull request workflow
`.github/workflows/pull-request-check.yml` (`Client/README.md`, "Pull request check").
`yarn develop` prints Gatsby's built-in
ESLint warnings; do not add new ones.

## Commands

All in `Client/`. Node **16.20.2** (`Client/.nvmrc`; `engines` allows 16.x only) and
**Yarn 1**; `yarn.lock` is the only lock file, never use npm. How to switch Node, the Node 18+
workaround for local work, build size and expected warnings: `Client/README.md`.

```sh
yarn install --frozen-lockfile    # not plain `yarn` / `yarn add` unless asked: they can rewrite yarn.lock
yarn develop                      # http://localhost:8000/ ; restart it after editing a locale file
yarn build                        # into Client/public/ (about 2.5 min, 2 GB); `yarn gatsby serve` serves it
node scripts/check-i18n.js        # translation check, any Node 12-24, no install needed (= yarn check-i18n)
node scripts/design-tokens.js     # writes src/styles/tokens.js from tokens.less; --check only checks
node scripts/design-system-page.js  # writes design-system.html: every token and its uses (not committed)
```

`gatsby-node.js` reads the locale files once when it starts, so a running `yarn develop` does
not see a changed `common.json` until it is restarted.

## How a page is built

- **File and URL.** `src/pages/<name>.aspx.js` is served at `/<name>.aspx` (the `.aspx` keeps
  the URLs of the old ASP.NET site); `index.js` is `/`, `404.js` the not-found page.
  `gatsby-node.js` (`onCreatePage`) makes every page once per locale: `en` at the root, the
  other 11 (`de it fr es jp pl ko da nl pt zh`) under `/<locale>/`, e.g. `/de/downloads.aspx`.
  Japanese is `jp`, not `ja`. The list of locales is `src/locale-list.js`; `gatsby-node.js` and
  `robots-txt.config.js` read it, and page code takes it from `pageContext.availableLocales`.
- **Texts.** `gatsby-node.js` puts the locale's `common.json` into the page context; the page is
  exported as `withI18next({ ns: "common" })(Page)`, which gives it the props `t` and `locale`.
  Text is `t("key")`; text with markup uses `<Trans i18nKey="key" components={[...]} />` with
  numbered tags `<0>...</0>` in the value. Only the page's own locale file is loaded, so a key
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
  which adds the locale prefix: write `to="/downloads.aspx"`, never `/de/...`.
- **Styles.** Two systems: LESS files in `src/styles/` imported by the page (28 pages), and
  styled-components inside components (and in 18 pages). New page styles go into the page's LESS
  file, as the 2026 redesigns `downloads.aspx` and `advent-calendar.aspx` do; a component keeps
  the system it already uses. **Values come from the design tokens** in `src/styles/tokens.less`
  (129: colours, fonts, font sizes and weights, breakpoints, widths, radii, shadows, spacing), each
  with a note on its role. In LESS: `@import (reference) "tokens.less";` and `color: @text-body;`.
  In a styled block or a `style` attribute: `import tokens from "../../styles/tokens";` and
  `${tokens.textBody}`. Choose by role, not only by value (`text-on-dark` and `surface-white` are
  both white). A new literal is right only for a value used in one place; a near value
  (`#f5f5f5` next to a token `#f9f9f9`) is not replaced by the token without the owner's yes: it
  changes the page. A breakpoint in a script (`isTablet` and `isMobile` in `layout.js` and
  `menu-wrapper`, the `breakpoint` of a slick carousel) must equal the token the CSS of the same
  block uses. `src/styles/tokens.js` is generated: after changing `tokens.less` run
  `node scripts/design-tokens.js` and commit both files.
- **Images.** `import pic from "../images/<page>/pic.png"` and `<img src={pic} alt="..." />`
  (about 600 imports), or `<ImageGQL imageName="pic.png" />` (`src/components/image-gql`, about
  60 uses), which picks a resized copy from `src/images` **by file name alone**. Details:
  `.claude/rules/images-and-static.md`.
- **Navigation** is in `src/components/header/index.js` and `src/components/footer/index.js`;
  the other places a new page may need are in `.claude/rules/pages.md`.

## Frequently edited data

| What | Where |
|---|---|
| Product versions, release dates, installer sizes in MB | `Client/static/products-info.js` (its header comment explains the fields; `shortVersion()` gives "26.1") |
| Installer download URLs and the x64 / x86 / XP choice | `Client/src/components/download-links/index.js` |
| Pads files (XML for download portals) | `Client/static/pads/`, listed on `padfiles.aspx`; updated with `products-info.js` on a release |
| Top banner of every page | `Client/src/components/promo-banners/campaigns.js`: `SHOW_ADVENT_BANNER` (on), `SHOW_BLACK_FRIDAY` (off). The banners are `advent-banner.js` and `black-friday-banner.js` in the same folder; the wheel is `src/components/black-friday` |
| Halloween side banner | `promo-banners/campaigns.js`: `SHOW_HALLOWEEN_SIDE_BANNER` (off); the component is `src/components/halloween-side-banner` |
| Store links and coupons | Hard-coded `store.avs4you.com/order/checkout.php?...&COUPON=...` URLs in pages, `promo-banners/campaigns.js` (`halloweenBannerLinks`), `black-friday/prizes.js`, and in locale values (14 store links in `en`, 10 of them with a coupon) |
| Prices | Locale values, per locale (`register.aspx` shows the key `"$69/00"`, whose `en` value is `$149.00`) |
| API address and public reCAPTCHA key of the forms | `Client/static/static-data.js` |
| robots.txt | Generated from `Client/robots-txt.config.js` by `gatsby-plugin-robots-txt` |
| Fonts | Open Sans, the font of every page: `gatsby-config.js` (weights 200-800). The fonts of the seasonal banners: `BANNER_FONTS` in `promo-banners/campaigns.js`, each loaded only while its `SHOW_` constant is on; with all of them off no second stylesheet is linked. Add a family or weight only when a style rule uses it; a page does not link its own copy (`advent-calendar.aspx` links Bad Script, which only it uses) |

Seasonal banners: switch them with a constant like `SHOW_BLACK_FRIDAY`, not with
`display: none` (a hidden component still renders and its images still ship).

`sitemap.xml` is a sitemap index written by the build (`onPostBuild` of `gatsby-node.js`). It
lists `sitemap-pages.xml`, also written by the build: every page in every locale with its hreflang
links, without the 404 pages and the paths `robots-txt.config.js` disallows, so a new page reaches
it by itself; and `sitemap-guides.xml`, the list of the `/guides/` addresses, which are not built
here: `Client/static/sitemap-guides.xml`, kept by hand (change `GUIDES_SITEMAP_LASTMOD` in
`gatsby-node.js` with it). The blog has its own sitemap, `/blog/sitemap_index.xml`, named in
`robots.txt` next to ours. The deploy uploads all of them and copies the old bucket's
`sitemap.xml` only when the build made none (`copy_sitemap` in `.jenkins/deploy.sh`).

Not used by the build, so editing it changes nothing on the site: `Client/url-rewrite.js`
(commented out; the text of a CloudFront function, kept as a reference).

## Branches and deploy

- Work goes on a feature branch from `develop`. Changes reach the site through `test.teststatic`
  (teststatic.avs4you.com) and then `production.avs4you` (www.avs4you.com), by pull request on
  GitHub. `test.new` deploys new.avs4you.com. `master` and `develop` follow `production.avs4you` but
  can lag behind it: `git log --oneline develop..origin/production.avs4you` shows by how much.
- **A push to `test.new`, `test.teststatic` or `production.avs4you` deploys at once**
  (`githubPush()` in `.jenkins/Jenkinsfile`): Jenkins builds `Client/` and switches CloudFront to
  a new S3 bucket. Claude never pushes or merges into these branches, and never pushes anything
  unless asked in this conversation.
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
2. `yarn develop` (restarted if locales changed); the changed page opened at `/<page>.aspx` and
   at least one prefixed locale (`/de/<page>.aspx`, and `/jp/` for long texts), wide and narrow;
   no new errors in the browser console.
3. `yarn build` when a page was added or removed, or `gatsby-*.js`, `layout.js` or one of its parts, dependencies or
   `static/` changed.
4. `git status` shows only the files of the change: no `public/`, `.cache/`, `node_modules/`.
5. Say what you did not check and why (a form submit, a width, a locale).

## Do not touch without an explicit request

- `.jenkins/`, the deploy branches, `git push` of any kind.
- `Server/ServerSettings.config` values: placeholders, and they must stay placeholders.
  `Server/Web.config`: it goes to the server as it is.
- `Client/yarn.lock`, dependencies in `package.json`, `Client/.nvmrc` and `engines`.
- `Client/scripts/i18n-baseline.json` by hand (only `--update-baseline`: `translations.md`).
- Analytics and affiliate scripts in `src/components/analytics-scripts/index.js` and
  `gatsby-ssr.js`, and existing `id`
  attributes of links and buttons (`id="downloads_header"`): the GTM container is configured
  outside this repository and may use them.
