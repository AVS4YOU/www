# site-compare

Compares two running copies of www.avs4you.com address by address: a reference (A) and a candidate
(B). It is made for the move from Gatsby to Next, and works for any two copies: production and the
test site, two local builds.

## Run

Node 20.19 or newer; the site itself is not built and `Client/` needs no installed dependencies.

```sh
cd tools/site-compare
npm ci

# all 709 addresses, HTML only, under a minute
node compare.js --a https://www.avs4you.com --b http://localhost:3101

# some pages and locales; also open every file B needs
node compare.js --a https://www.avs4you.com --b http://localhost:3101 --pages downloads,index --locales en,de,jp --assets

# all addresses, and also robots.txt, the sitemaps and the files of Client/static
node compare.js --a https://www.avs4you.com --b http://localhost:3101 --files

# the same pages in a browser, 1280 and 375 px
node compare.js --a https://www.avs4you.com --b http://localhost:3101 --pages downloads,index --locales de --layout
```

`node compare.js --help` lists the options. Page names are the file names of `Client/src/pages`
without `.aspx.js`; `index` is the home page. The list of addresses is read from that folder and from
`Client/src/locale-list.js`, so a new page is compared without a change here.

**Result:** a summary in the console, and `report.md` (to read) and `report.json` (every difference of
every address) in `reports/<time>/`, which is not in git. Exit code: 0 nothing differs, 1 something
differs, 2 the comparison did not run.

## Level 1: HTML (always)

Status, `<title>`, description, keywords and other meta tags, canonical, hreflang, `<html lang>`,
class of `<body>`, h1-h3, visible text, links (`href` and `id`), `id`s of other elements, form fields,
pictures (number, `alt`, file name), inline and external scripts (GTM, gtag, Bing, Avangate, Impact),
iframes (the GTM noscript), external style sheets.

- The raw and gzip size of the HTML is shown but is not a difference.
- The not-found page is compared at `/404.html` and `/<locale>/404.html`. One more address, which does
  not exist, shows how a copy answers a wrong link; that makes 709 addresses instead of 708.
- An ordinary address that does not answer 200 is always reported, also when both copies fail.
- `--assets`: every file of its own that B's HTML and CSS name (`img`, `srcset`, `css`, `js`,
  `url(...)`, links to files) must answer 200 and have no capital letter in its path: CloudFront
  lowercases the path, so such a file does not open on the site. What is broken in A too is listed but
  not counted. Quick for a local B; a remote one answers about 15 files a second.

Removed before the comparison, because Gatsby and Next always differ there: hashes in asset names, the
root elements, framework scripts and data, a copy's own base URL in links. The canonical and hreflang
links are compared as they are: a canonical link to `localhost` is a defect. A picture inlined as `data:` matches any file name.

**One defect, one line.** Equal differences are put together over pages and locales. A text that
differs on the same pages in several languages is taken for one translated difference and shown in the
first of them; the exact wordings are in `report.json`.

A difference that is known and accepted is left out by its kind: `--ignore lang,image-file`.

## Files that are not pages (`--files`)

- `robots.txt`: line by line, in order.
- `sitemap.xml`, `sitemap-pages.xml`, `sitemap-guides.xml`: the kind of the sitemap, its addresses, and
  the hreflang links and other data of each address. The dates (`lastmod`) and the order of the
  addresses are not compared.
- Every file of `Client/static`, which a build copies to the site root: status, size and checksum. The
  list is read from the folder. Sizes and checksums come from HEAD requests; a file is downloaded only
  when the server does not tell its size, or gives no checksum and the file is under 1 MB. A bigger one
  without a checksum is compared by size alone and is named in the report.
- Files with a capital letter in the path are listed and not compared: the site cannot serve them.

In `robots.txt` and the sitemaps a copy's own base URL is read as `https://www.avs4you.com`. The kinds
for `--ignore` are `robots`, `sitemap` and `static`. It adds about 10 seconds; `--pages none --files`
compares only these files.

## Level 2: browser (`--layout`)

Opens each page in Chrome, or Edge, already installed on the machine; nothing is downloaded. For every
heading, paragraph, list item, `span`, label, link, picture, button, form field and element with an
`id` it compares position, size, colour, background, font size and weight.

| Result | Meaning | Counts as a difference |
|---|---|---|
| exact | within 0.1 px, same style | no |
| within 1 px | shifted or resized by up to 1 px | no |
| moved | only its vertical position differs, usually because of something above it | yes |
| changed | another size, horizontal position, colour, font, text, or a picture that does not load | yes |
| only in A / only in B | no such element on the other side | yes |

Also compared: page height, horizontal scrollbar, console errors (React hydration errors #418, #423
and the like are marked), failed requests. For the last two only what is new in B counts.

A view that crashes, hangs or gets no page has a limit of 60 s; it is reported as "not opened" with the
reason, counts as a difference, and the run goes on. While the browser works, stderr gets a line for
every finished view. All 59 pages in one locale at both widths take about 4 minutes, 3 minutes with
`--browsers 6`. The address that does not exist is left to level 1: a hosting may answer it with
an XML error, which is no page to measure.

`setInterval` of 0.9 s and longer, transitions and animations are switched off, so that carousels and
countdowns stand still on the same slide.

## Analytics

The pages send hits to analytics even from localhost. Level 1 only downloads HTML and files and runs no
script, so it sends none. In level 2 the browser may reach only the two copies, www.avs4you.com,
Google Fonts and `imgs.avs4you.com` (`ALLOWED_HOSTS` in `lib/layout-level.js`); every other host is
refused twice, by a request filter and by the browser's own name lookup. The report names the blocked
hosts. If a page needs one more host to look right, add it there.

## What it cannot see

- What happens after a click: menus, tabs, pop-ups, sending a form, the exit pop-up.
- Anything GTM or an affiliate script adds to the page: they are blocked.
- Level 1: how the page looks, and what scripts change after loading. A script that Next adds through
  `next/script` is not in the HTML in its usual form and is reported as missing.
- `--assets`: files that a script asks for later. `--layout` catches those of the opened page.
- Level 2: line height, borders, shadows, font family, letter spacing, unless they change
  a size; what is inside a picture; hover states; moving parts beyond their first state.
- Browsers other than Chrome and Edge, response headers, redirects of old addresses, `/blog/` and
  `/guides/`.
- `--files`: a file that a copy serves and `Client/static` does not have.
