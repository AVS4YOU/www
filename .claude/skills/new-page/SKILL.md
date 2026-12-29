---
name: new-page
description: Add a new page to www.avs4you.com (a landing, sale or product page) from a description, a picture or a Figma mock-up, or add a new block or a new program to an existing page, in all 12 site languages and with existing components reused; also remove a page. Covers the file and URL, title and meta description in every language, texts, images, styles, menus, robots.txt and the other places a page must be listed. Use when asked, in any language, e.g. "add a page", "make a landing for the sale", "add a block to the video editor page", "add AVS Image Converter to the download page", "remove the page", "добавь страницу", "сделай лендинг", "добавь блок на страницу", "добавь продукт на страницу загрузок", "сверстай по макету", "удали страницу". Not for a text change (edit-text) or a seasonal banner (seasonal-campaign).
argument-hint: "<page name or URL> <what to add>"
---

# New page, new block, new program on a page

The rules are in `.claude/rules/pages.md` (file name, the required shape, links, the list of
places to check) and `CLAUDE.md` ("How a page is built"); read both first. This skill is the order
of work and the decisions around them. History: `a251aadd` (`summer-sale.aspx`, a landing),
`db5bce99` (`advent-calendar.aspx` rebuilt), `8c1ce660` (`downloads.aspx` redesign), `5efebac0`
(a program added to `downloads.aspx`), `dd329a58` and `202691d0` (an AI block added to product
pages), `e1423225` (a page removed).

## 1. Ask before starting

- **What and where**: a new page (its URL name, lower case with `-`, `.aspx`) or a block on an
  existing page (which page, where on it, above or below what).
- **The design**: a Figma link or pictures for a wide and a narrow screen. Without one, propose a
  layout from existing blocks of the site and get a yes before building.
- **All texts in English**, or in Russian (`edit-text` section 4); the title and the meta
  description of a new page (propose them if missing, about 60 and 155 characters).
- **Every link and button**: target page, store link with product and coupon, download (which
  program).
- **Pictures**: the files, or which existing ones to use.
- **Menus and search engines** (new page): in the header or footer menu? Should search engines
  index it? Sale and landing pages usually not (`summer-sale.aspx` is in `robots-txt.config.js`).
- **Header and footer** (landing): the normal ones, none (`headerIsDisabled`), the tiny footer
  (`isTinyFooter`), and whether seasonal banners show (`plNewsIsDisabled`).

Decide alone: component reuse, key names, the style file, image names and sizes, the changelog
line, the commit split.

## 2. Reuse first

Before writing markup, look for what exists (`.claude/rules/no-duplicates.md`, "Search before you
create"); in particular:

| Need | Existing |
|---|---|
| Download link of a program | `getDownloadLinks("AVSVideoEditor").x64` from `src/components/download-links`; `layout.js` turns every `_x64.exe` link into the `_x86` or XP installer for the visitor's Windows by itself (not on pages with `installerAutoSelectIsDisabled`); sizes and versions from `static/products-info.js`; download buttons of product pages: `header-download-buttons` |
| A block with a picture and text, list of features | `content-row-item`, `content-card`, `featuresSection`, `heroSection` |
| AI plugins block of product pages | `ai-plugins-block` |
| Reviews | product page: `review-screen` (prop `reviews`, or `widgets` for Gartner); landing: `reviewsSection` (`look="dark"`, `"light"` or `"card"`); shared written reviews: `review-screen/reviews.js` |
| Program box with a "Free" badge | `free-flag`; the product cards of `downloads.aspx` |
| FAQ | `FaqItem` in `downloads.aspx.js` is local to that page: to reuse it, move it to `src/components/` first, in its own `refactor:` commit |
| Scroll-to-top | `scroll-up-button` |

When something fits almost, extend it with a prop whose default keeps every current page the same,
and open those pages to check (`grep -rln "components/<name>" Client/src`).

**When a new component needs a story.** One that two or more pages or components use gets
`Client/stories/<component>.stories.js` in the same commit, with the states the pages really use
(`Client/README.md`, "Storybook", "How to add a story"). A block of a single page gets none.

## 3. A new page

1. **File**: `Client/src/pages/<name>.aspx.js` in the shape of `pages.md` ("Required shape"),
   copied from `downloads.aspx.js` or `advent-calendar.aspx.js`, never from an old page (old pages
   such as `summer-sale.aspx.js` have English literals and no translated title). Styles in
   `Client/src/pages/<name>.module.scss`, the last import of the page (the two pages above are older and have
   global files with prefixed class names: do not copy that). Colours, font sizes, breakpoints, radii and shadows
   come from the design tokens (`pages.md`, "Required shape"; the list is
   `Client/src/styles/tokens.scss`, shown in Storybook under "Foundations"), not from new literals.
   Restart `npm run dev`: the routes in `Client/pages/` are written at its start.
2. **Texts**: keys `<prefix>PageTitle`, `<prefix>MetaDescription` and one key per text, prefix
   after the page (`translations.md`, "A new key"). Write them in all 12 locales with
   `edit-text` section 3, as one values file whose first key is a section marker of the same form
   as the others (`"*****************************SUMMER-SALE********************************"`
   with the same text as value in every locale), `--after` the last key of `en`.
3. **Pictures**: `Client/src/images/<name>/` (`images-and-static.md`: names, `alt`, sizes).
4. **Links and ids**: `pages.md` ("Links"); every button and link gets `id="<what>_<name>"`.
5. **The places a new page must be listed**: go through `pages.md` ("When you add or remove a page,
   also check") one by one and write in the report what you did for each: menus, robots.txt, the
   lists in `layout.js` and `exit-popup/index.js`, and the sitemap: the build puts a new page into `sitemap-pages.xml` by
   itself unless `robots-txt.config.js` disallows it; say which of the two holds for the page.

## 4. A new block or a new program on an existing page

- **Block**: put its markup where the page builds the neighbouring blocks. Product pages are split:
  `avs-video-editor.aspx` and `avs-free-video-converter.aspx` render
  `src/containers/avs-video-*-common-content.js` for some locales and `*-other-content.js` for the
  others; a block that must show in every locale goes into both (`dd329a58`). The header, the
  download button and the technical specification of every program page are in
  `src/components/product-page-blocks`: a change there reaches 12 pages. Texts in 12 locales
  next to the page's keys (`dwn_` keys for `downloads.aspx`), styles in the SCSS file the page already has.
- **A program on `downloads.aspx`** (`5efebac0`): an entry in `VIDEO_PRODUCTS`, `AUDIO_PRODUCTS` or
  `IMAGE_PRODUCTS` (id, name, installer file name, box picture `src/images/download/box-*.webp`,
  `products-info` object, badge); the installer table is built from the same lists. A new
  category ("Image software" in `5efebac0`) also needs a new list, its `renderSection` call, a
  `dwn-table__group` row, the section title key, a section icon
  `src/images/download/<category>-icon.svg` and its `dwn-section__icon--<category>` class in
  `download.scss`.
- **A program new to the site** also needs its object in `Client/static/products-info.js` (same
  fields as the others), its name in `PRODUCTS` of
  `.claude/skills/product-release/scripts/release.js`, pads files in `Client/static/pads/en` and
  `de` plus a row on `padfiles.aspx`, and a menu entry in `src/components/header/index.js` and
  `src/components/footer/index.js` if it gets a product page. Ask for each.

## 5. Removing a page

Delete `src/pages/<name>.aspx.js` only on request. Then: links to it
(`grep -rn "<name>.aspx" Client/src Client/static`), menus, its line in `robots-txt.config.js`,
the lists in `layout.js` and `exit-popup/index.js`. Its pictures, styles and keys stay and are reported as unused
(`pages.md`, `no-duplicates.md` "Removing"). Changelog `### Removed`. The URL will answer 404 in 12
locales; say so.

## 6. Check, changelog, commit, report

- Check per `CLAUDE.md` ("Before saying a change is done") and `pages.md` ("Check"): the
  translation check; `npm run dev` restarted; the page in `en`, `de`, `jp` at 1440, 1024, 768 and
  375 px; every link and button; `<title>` and `<meta name="description">` in two locales; no React
  warning in the browser console; `alt` on every picture; `npm run build` for a
  new or removed page. Compare with the mock-up side by side and list the differences you leave.
- Changelog (version and format: `CLAUDE.md`, "Commits and the changelog") under `### New`: `` * `<name>.aspx`: new page ... `` or `` * `downloads.aspx`: add AVS
  Image Converter ... ``, in the commit of the page.
- Commit (`git-commits.md`): the page, its SCSS module, images, the 12 locale files, the lists you
  changed and `Client/Changelog.md` together; a refactoring that moves a component to
  `src/components/` goes first, in its own commit.
- Report in the person's language: the URL in 12 locales, what is on the page, what was reused
  and what is new, the places of `pages.md` and what you did with each, the commit, and what was
  not checked.
- If a shared component, a story, a token or a shared style changed, end the report with an offer to
  rebuild the design system, and do it only after a yes (`.claude/ds-artifact/CONTRACT.md`, "When to rebuild").
