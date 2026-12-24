---
paths:
  - "Client/src/pages/**"
  - "Client/src/components/layout.js"
  - "Client/src/components/page-head/**"
  - "Client/src/components/link/**"
  - "Client/src/components/header/**"
  - "Client/src/components/footer/**"
  - "Client/pages/**"
  - "Client/scripts/build-routes.js"
  - "Client/scripts/build-sitemaps.js"
  - "Client/robots-txt.config.js"
---

# Pages: `Client/src/pages/`

## File name and URL

- `src/pages/<name>.aspx.js` becomes `/<name>.aspx` in English and `/<locale>/<name>.aspx` in
  the 11 other locales (`scripts/build-routes.js` writes the routes; do not write in `Client/pages/`). The `.aspx` ending keeps the URLs of the old ASP.NET
  site that search engines and links still use: keep it for new pages, and never rename an
  existing page file (that changes its URL in 12 locales and breaks inbound links; there is no
  redirect mechanism in the code).
- Lower case words joined by `-`, as all existing pages are.
- Keep pages directly in `src/pages/`, no subfolders: `page-head` builds the canonical and
  hreflang URLs (`src/page-url.js`) by removing every `/` from the page path, so `/a/b.aspx` would become `ab.aspx`.

## Required shape

Copy the shape of a recent page (`downloads.aspx.js`, `advent-calendar.aspx.js`), not of an old
one:

```js
import withI18next from "../components/withI18next";
import Layout from "../components/layout";
import Link from "../components/link";
import styles from "./<name>.module.scss"; // always the last import

// inside render(), with t from this.props
<Layout
  className={styles.page}
  pageContext={this.props.pageContext}
  t={this.props.t}
  title={t("<prefix>PageTitle")}
  metaDescription={t("<prefix>MetaDescription")}
  metaKeywords=""
>
  ...
</Layout>

export default withI18next({ ns: "common" })(PageComponent);
```

- `pageContext` and `t` must be passed to `Layout`: it reads the locale, the path and every
  banner text from them.
- **`title` and `metaDescription` are never empty on a new page**, and an existing page you edit
  gets them if it lacks them. Both go through `t()` with keys in all 12 locales, like
  `downloads.aspx` and `advent-calendar.aspx`; a literal English title shows English on `/de/`.
  `metaKeywords` may stay `""`.
- Only the Layout props that exist (see `CLAUDE.md`); `plNewsIsDisabled` for landing pages that
  must not show the seasonal banners, `installerAutoSelectIsDisabled` only where the visitor picks
  the installer (`downloads.aspx`).
- Every visible text through `t()` or `<Trans>`; no English literal in JSX.
- Styles of a new page: `src/pages/<name>.module.scss`, written by the rules of `Client/README.md`,
  "Component styles". It starts with `@use "../styles/tokens" as *;` and takes
  colours, font sizes, breakpoints, radii and shadows from there (`color: $text-ink;`,
  `@media (max-width: $bp-tablet)`). A page that has a global file in `src/styles/` keeps it; a new
  global file is not needed (it would have to be listed in `src/styles/style-files.js` and its rules reach every page).
  For a new breakpoint use a named one (`bp-phone`,
  `bp-phone-l`, `bp-tablet-s`, `bp-tablet`, `bp-laptop`, `bp-desktop`); the numbered ones
  (`bp-800`) are there for the old pages.

## Links

- To another page of the site: `Link` from `src/components/link` with the English path,
  `to="/register.aspx"`. It adds `/<locale>` itself. Do not write `/de/...`, do not use
  `next/link` for site pages (some old pages import it as `NextLink`; it does not add the prefix),
  and do not use `<a href="/...">` for a site page.
- To store, downloads or other domains: `<a href="..." target="_blank" rel="noreferrer noopener">`
  where a new tab is wanted, as existing pages do. Store links carry the page's language and
  currency where the page already does so (`halloweenBannerLinks` in `promo-banners/campaigns.js`, the advent
  calendar).
- Give a new link or button an `id` in the existing form `<what>_<page>`
  (`id="downloads_header"`, `id="home_privacy"`), unique on the page, and never rename an existing
  one: analytics may track it.

## When you add or remove a page, also check

- **Header and footer menus**: `src/components/header/index.js`, `src/components/footer/index.js`.
  Add the page only if it is meant to be in the menu; ask.
- **robots.txt**: pages that must not be indexed are listed in `pageID` of
  `Client/robots-txt.config.js` (landing and offer pages such as `summer-sale.aspx`); its `langID`
  list holds every locale, so the copies under `/<locale>/` are disallowed too.
- **Sitemap**: nothing to do for a page that may be indexed: the build writes `sitemap-pages.xml`
  from the pages it built, and a new page is in it by itself. A page listed in `pageID` of
  `robots-txt.config.js` is left out. The `/guides/` addresses are in the hand-kept
  `Client/static/sitemap-guides.xml` (`CLAUDE.md`, "Frequently edited data").
- **Hard-coded page lists**: `excludedPaths` (position of the scroll-to-top button) and
  `this.pageName === '...'` (tiny footer) in `layout.js`, `pageName` in `exit-popup/index.js` (no
  pop-up on the Advent Calendar). Check them for landing pages.
- **Images and styles of a removed page**: they stay in `src/images/<page>/`, `src/styles/` and next to the page;
  say so, delete only when asked.
- **Storybook**: a page needs no story. A new shared component does: `new-page`, section 2.
- Language selector, canonical and hreflang links are built from the path automatically.

## Check

`npm run dev` (restarted for a new page), open `/<name>.aspx` and `/de/<name>.aspx` (and `/jp/` for long texts), wide and
narrow; check `<title>` and `<meta name="description">` in the page head (the browser's Elements
panel, or `out/<name>.aspx/index.html` after a build); then `npm run build` for a new or removed
page (`CLAUDE.md`, "Before saying a change is done").
