# The site on Next

This project builds www.avs4you.com with Next 16 (Pages Router, static export) and Node 24. It has no pages,
components, texts, styles or pictures of its own: all of them are read from `../Client`, where the Gatsby
project builds the live site from the same files until the switch. Edit the site in `../Client/src`; edit
this folder only to change how it is built.

## Commands

```sh
npm ci            # once, and after a change of package-lock.json
npm run dev       # http://localhost:3100/ , rebuilds when a file of ../Client/src is saved
npm run build     # writes out/ : the static files for the hosting
npm run serve     # http://localhost:3101/ , serves out/ the way S3 + CloudFront do
```

`dev` and `build` first run `npm run generate` (below). Restart `dev` after adding or deleting a page, after a
change in a LESS or CSS file, and after giving `ImageGQL` a new picture name: those lists are written once,
at the start.

The first build takes about a minute on a 24-core machine, because it makes the smaller copies of the
pictures; the next ones take 20-30 seconds, because the copies are kept in `.cache/`. Keep that folder
between builds on a build machine; it can be deleted at any time.

`out/` has about 4,200 files, 630 MB: 252 MB of pictures, video and sound that the code imports, 180 MB of
`ImageGQL` pictures, 140 MB from `Client/static`, 50 MB of HTML, 3 MB of texts.

## What is generated

Nothing below is in git; `npm run generate` writes it before every `dev` and `build`.

| Written | By | What it is |
|---|---|---|
| `pages/*.js`, `pages/[locale]/*.js` | `scripts/build-routes.js` | The routes. For every file of `Client/src/pages`: one file at the root (English) and one under `[locale]` (the other locales of `Client/src/locale-list.js`). Each imports the page component and gives it its page context. A new page appears by itself, a deleted one disappears. Only `_app.js` and `_document.js` are written by hand |
| `public` | `scripts/link-static.js` | A link (on Windows a junction) to `Client/static`. Next serves it at the site root and copies it to `out/` |
| `generated/site.css` | `scripts/build-css.js` | All styles of the site in one file, in the order of the Gatsby stylesheet. A style file that a page imports but the script does not list stops the build |
| `generated/pictures.js`, `.cache/pictures/` | `scripts/build-pictures.js` | The hash and size of every picture that `ImageGQL` can ask for by name, and its smaller copies |

After the export `npm run build` runs `scripts/finish-export.js` (names, the 404 pages),
`scripts/build-sitemaps.js` and `scripts/check-lower-case.js`.

**Texts.** A page does not carry the texts of its locale. Each `common.json` becomes one script,
`_next/static/texts/<locale>.<hash>.js` (about 50 KB gzip, 80 for Japanese), that the browser downloads
once and keeps for all pages. It is loaded before the scripts of Next, and `pages/_app.js` gives the texts to
the page. A click that leads to another locale without a reload loads its texts first (`lib/texts.js`).

**Pictures.** The copies follow the Gatsby query of `Client/src/components/image-gql`: 480, 960, 1920, 2880
and 3840 px, none wider than the source, plus the source's own width; quality 90. The rules are in
`lib/picture-sizes.js`. After a change in how a copy is made, raise `SETTINGS` in the script.

**Sitemaps and robots.txt.** `scripts/build-sitemaps.js` calls `onPostBuild` of `Client/gatsby-node.js` and
reads `Client/robots-txt.config.js`, so change them there.

**Why one stylesheet.** Gatsby joins the styles of all pages, so rules written for one page also reach
others: the heading of the home page on a phone takes its size from `avs-special-offer.less`. Styles can be
split by page only after such leaks are found.

**The not-found page.** `404.js` is served at `/404` and `/404.html` in every locale, as in Gatsby. One
difference: `/404/index.html` in English is the same file as `/404.html`, so its canonical link ends in
`404.html`.

## What replaces Gatsby

The aliases are in `next.config.js`.

| In the code of the site | Here |
|---|---|
| `import { Link, withPrefix } from "gatsby"` | `shims/gatsby.js`, on top of `next/link` |
| `gatsby-i18n` | `shims/gatsby-i18n.js`, an empty wrapper |
| `react-helmet` | `shims/react-helmet.js`, on top of `next/head` |
| `components/image-gql` (a GraphQL query) | `shims/image-gql.js`: same markup, `srcset` and fade-in. A name without a picture shows nothing, as in Gatsby, and is reported by the build |
| The page context of `gatsby-node.js` | `lib/page-context.js`, the texts in `pages/_app.js` |
| `gatsby-ssr.js`, the Open Sans link, server styles of styled-components | `pages/_document.js` |
| The root element `#___gatsby`, which styles and the "scroll to top" button name | `pages/_app.js` |
| `import "../styles/x.less"` in a page | Emptied by `loaders/empty.js`: Next takes global styles only from `_app.js` |
| `import pic from "../images/x.png"` | A rule in `next.config.js`: gives the address of the file, as in Gatsby |

## Lower-case names

The site lowercases the path of a request before it looks the file up in S3, where names are case-sensitive.
A file with a capital letter in its path never opens (403). So:

- the build id, a folder name in `out/_next`, is the hash of the commit;
- pictures and sound get lower-case names whatever the source file is called (`next.config.js`);
- `scripts/finish-export.js` renames two files that Next always calls `_buildManifest.js` and
  `_ssgManifest.js`, and corrects their addresses in the pages;
- `scripts/check-lower-case.js` ends every build and fails it when a capital letter is left. Its list of
  exceptions holds three old files of `Client/static`.

`npm run serve` compares names the same way, also on Windows.

## Libraries

Versions are the ones `Client/yarn.lock` resolves, except:

- **React 18.3.1**, not 16: Next 16 needs 18 or later. Not 19: it ignores `defaultProps` of function components.
- **react-slick 0.29.0**, not 0.25.2: the old one reads the width of the window during the first render, so a
  carousel with `responsive` settings differs from the ready HTML, and React 18 then throws the whole HTML
  away and draws the page again. 0.29.0 is the first version that supports React 18.

`.npmrc` sets `legacy-peer-deps`, because these packages name other versions as the only ones they accept:
`react-cookie-consent`, `react-scrollmagic`, `react-swipeable` (React 16 or 17), `react-i18next` (i18next 17,
the site has 15), `slick-carousel` (jQuery, which the site does not need: it uses only the CSS).

## Not here yet

WebP copies of pictures (Gatsby has none either), styles split by page, deploy, Turbopack.
