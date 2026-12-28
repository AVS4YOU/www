# AVS4YOU site (client)

The marketing site www.avs4you.com: a static site built with Next 16 (Pages Router, static export) and
React 19. Every page in `src/pages` is built once per locale: English at the root (`/video-editor.aspx`) and
the other 11 locales under a prefix (`/de/video-editor.aspx`). The locales are listed in
`src/locale-list.js`, their texts are in `src/locales/<locale>/common.json`.

## Requirements

**Node.js 24**, the version in [`.nvmrc`](.nvmrc) and in `engines` of `package.json`, with the npm that
comes with it. `package-lock.json` is the only lock file; do not use Yarn. Nothing is installed globally.

## Commands

```sh
cd Client
npm ci            # once, and after a change of package-lock.json
npm run dev       # http://localhost:3100/ , rebuilds when a file of src/ is saved
npm run build     # writes out/ : the static files for the hosting
npm run serve     # http://localhost:3101/ , serves out/ the way S3 + CloudFront do
```

`dev` and `build` first run `npm run generate` (below). Restart `dev` after adding or deleting a page, after a
change in a SCSS or CSS file, and after giving `ImageGQL` a new picture name: those lists are written once,
at the start.

The first build takes about a minute on a 24-core machine, because it makes the smaller copies of the
pictures; the next ones take about 30 seconds, because the copies are kept in `.cache/`. Keep that folder
between builds on a build machine; it can be deleted at any time.

`out/` has about 4,200 files, 630 MB: 252 MB of pictures, video and sound that the code imports, 180 MB of
`ImageGQL` pictures, 140 MB from `static/`, 50 MB of HTML, 3 MB of texts.

**After the old Gatsby build.** If `Client/` still has the folder `public/` of that build, `npm run dev` and
`npm run build` stop with a message: delete `public/`, `.cache/` and `node_modules/` and run `npm ci`.

## How the build works

Nothing in this table is in git; `npm run generate` writes it before every `dev` and `build`.

| Written | By | What it is |
|---|---|---|
| `pages/*.js`, `pages/[locale]/*.js` | `scripts/build-routes.js` | The routes, two small files for every file of `src/pages`. Only `_app.js` and `_document.js` are written by hand |
| `public` | `scripts/link-static.js` | A link (on Windows a junction) to `static/`: Next takes the files of the site root only from a folder of that name |
| `generated/site.css` | `scripts/build-css.js` | All styles of the site in one file, in the order of `src/styles/style-files.js`. A style file that is missing in that list stops the build |
| `generated/pictures.js`, `.cache/pictures/` | `scripts/build-pictures.js` | The hash and size of every picture that `ImageGQL` can ask for by name, and its smaller copies |

After the export `npm run build` runs `scripts/finish-export.js` (names, the 404 pages),
`scripts/build-sitemaps.js` and `scripts/check-lower-case.js`.

**Why there are two folders of pages.** `src/pages` has the pages that people write, one file per page.
`pages/` has the routes that Next reads. Next makes one address of one file and has no locales in a static
export (its `i18n` setting does not work with `output: "export"`), so every page needs a second file under
`pages/[locale]/` for the 11 prefixed addresses. The files say only which page to show and at which path, so
a script writes them. Next ignores `src/pages` when there is a folder `pages`, so nothing in it needs to know
about routes. A new page appears by itself, a deleted one disappears.

**Texts.** A page does not carry the texts of its locale. Each `common.json` becomes one script,
`_next/static/texts/<locale>.<hash>.js` (about 50 KB gzip, 80 for Japanese), that the browser downloads
once and keeps for all pages. It is loaded before the scripts of Next, and `pages/_app.js` gives the texts to
the page. A click that leads to another locale without a reload loads its texts first (`lib/texts.js`).

**Pictures.** `import pic from "../images/x.png"` gives the address of the file. `ImageGQL` finds a picture by
its file name and shows a copy that fits the screen: 480, 960, 1920, 2880 or 3840 px, none wider than the
source, or the source's own width; quality 90. The rules are in `lib/picture-sizes.js`. After a change in how
a copy is made, raise `SETTINGS` in `scripts/build-pictures.js`. A name without a picture shows nothing and is
reported by the build.

**Styles.** Pages have global styles in `src/styles/`, components have a style module next to them ("Component
styles" below). The global SCSS and CSS files are listed in `src/styles/style-files.js`; a page or component does not
import them, because Next takes global styles only from `pages/_app.js`. A new file goes to the end of the list.
`scripts/build-css.js` compiles them with the `sass` package, one by one, and joins them in that order. A file
takes the tokens with `@use "tokens" as *;` and the mixins of the installed-* pages with
`@use "installed-pages" as *;`. Keep the declarations of a rule above its nested rules: Sass writes each where
it stands, so one that follows a nested rule becomes a second rule after it.

**Why one stylesheet.** Rules written for one page also reach others: the heading of the home page on a phone
takes its size from `avs-special-offer.scss`. Styles can be split by page only after such leaks are found.

**The not-found page.** `404.js` is served at `/404` and `/404.html` in every locale; the hosting shows
the second one for an unknown address.

### Lower-case names

The site lowercases the path of a request before it looks the file up in S3, where names are case-sensitive.
A file with a capital letter in its path never opens (403). So:

- the build id, a folder name in `out/_next`, is the hash of the commit;
- pictures and sound get lower-case names whatever the source file is called (`next.config.js`);
- `scripts/finish-export.js` renames two files that Next always calls `_buildManifest.js` and
  `_ssgManifest.js`, and corrects their addresses in the pages;
- `scripts/check-lower-case.js` ends every build and fails it when a capital letter is left. It has no
  exceptions.

`npm run serve` compares names the same way, also on Windows.

### Libraries that are held back

- **react-slick 0.29.0**, not older: before it a carousel with `responsive` settings differs from the ready
  HTML, and React then throws the whole HTML away and draws the page again.

`.npmrc` sets `legacy-peer-deps`, because these packages name other versions as the only ones they accept:
`react-cookie-consent`, `react-scrollmagic`, `react-swipeable` (React 16 or 17), `react-slick` (up to 18),
`react-i18next` (i18next 17, the site has 15), `slick-carousel` (jQuery, which the site does not need: it uses
only the CSS). None of them calls anything that React 19 removed.

### Sitemap and robots.txt

`out/sitemap.xml` is a sitemap index of two files. `sitemap-pages.xml` is written by the build
(`scripts/build-sitemaps.js`): every page in every locale with its hreflang links, without
the 404 pages and the paths that `robots-txt.config.js` disallows. `sitemap-guides.xml` is the list
of the `/guides/` addresses, which this site does not build; it is kept by hand in
`static/sitemap-guides.xml` (change `GUIDES_SITEMAP_LASTMOD` in `scripts/build-sitemaps.js` when you change
it). The blog is WordPress and keeps its own sitemap, `/blog/sitemap_index.xml`; `robots.txt`
(generated from `robots-txt.config.js`) names both `sitemap.xml` and that one.

## Check the translations

```sh
npm run check-i18n
node scripts/check-i18n.js            # the same, no install needed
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
shares are written once, in `src/styles/tokens.scss`, each with a note on where
it is used. SCSS files use that file; scripts and `style` attributes
take `src/styles/tokens.js`, which a script generates from it:

```sh
node scripts/design-tokens.js           # writes src/styles/tokens.js after a change of tokens.scss
node scripts/design-tokens.js --check   # fails if tokens.js is stale or the code uses an unknown token
```

In a SCSS file of `src/styles/`:

```scss
@use "tokens" as *;
.page { color: $text-body; @media (max-width: $bp-phone-l) { font-size: $font-size-16; } }
```

In a style module of a component: `@use "../../styles/tokens" as *;`. Where a script needs the value
(`text-body` is `textBody`):

```js
import tokens from "../../styles/tokens";
<Text color={tokens.textBody}>
```

- Commit `tokens.scss` and `tokens.js` together; never edit `tokens.js` by hand.
- Choose a token by its role, not only by its value: `text-on-dark` and
  `surface-white` are both white, but one is a text colour and the other a
  background.
- A value that is used once stays a literal. A value that several pages share
  becomes a token.
- The size props of `Text` and `Button` (`fontSize={18}`) are numbers and take
  no token.

Storybook shows every token with a sample, its value, its role and the files that use it most: the group
Foundations (`npm run storybook`). It reads `tokens.scss` itself, so there is nothing to update there.

## Component styles

A component keeps its styles in a SCSS module next to it: `src/components/text/index.js` and
`src/components/text/text.module.scss`, named after the folder (after the page file for a page). The build makes its
class names unique, so its rules reach no other component. The site used styled-components until December 2026; the package is
removed and must not come back.

```scss
@use "../../styles/tokens" as *;

.card {
    --card-fill: #{$surface-white};      // a value that a prop may set
    padding: 20px;
    background-color: var(--card-fill);

    &:where(.open) {                     // on or off by a prop
        padding: 40px;
    }

    :global(.card-title) {               // a plain class name, also known outside this file
        color: $text-ink;
    }

    @media (max-width: $bp-tablet) {
        padding: 10px;
    }
}
```

```js
import classNames from "classnames";
import Text from "../text";
import styles from "./card.module.scss"; // always the last import

<div className={classNames(styles.card, open && styles.open, className)} style={fill && { "--card-fill": fill }}>
    <Text className="card-title">...</Text>
</div>
```

**Rules of a module** (they also say how each styled-components form was moved)

- **One styled block, one class.** Its rules keep their selectors, so they stay as strong as they were. Do not nest
  the class of one block in another and do not repeat a class to win.
- **Plain class names** (`className="card-title"`) stay in the markup as they are: global styles, scripts and
  Google Tag Manager may know them. In the module they are written `:global(.card-title)`, always under
  a class of the module.
- **A prop with a few values** becomes a modifier class, written `&:where(.open)`. `:where()` adds no strength: the
  rule wins and loses by its place in the file, as an interpolation did. **A prop with any value** (a number, a
  colour, a size) sets a custom property in `style`. Its default stands in the class itself, not in the script:
  otherwise a component inside another one of its kind takes the value of the outer one. Never set the CSS property
  itself in `style`: no rule of a page could change it then.
- **A declaration that was there only with the prop** (`props.border && ...`) needs a modifier class, not a custom
  property with an empty default: a declared value also hides the rules under it.
- **Order inside a class:** declarations, then modifiers, then nested rules and `@media`. styled-components moved
  declarations above nested rules by itself, Sass does not.
- **Pass on only the attributes that the element needs.** styled-components left out unknown props; React writes
  them into the HTML. Name the props of the component, the rest may go on as `{...rest}` (see `text/index.js`).
- **Tokens:** `$text-ink` in the module. `tokens.js` stays only for a value that a script passes on
  (`<Text color={tokens.textInk}>`) or compares.
- **Pictures:** `url("../../images/x.svg")`, relative to the module.
- **A selector by `id`** (`#IdheaderText`) is written `:global(#IdheaderText)`, like a plain class name: the build
  would rename it too.
- **Rules that several modules share** are a `@mixin` in a partial next to the component that owns them
  (`header-row-item/_header-row-text.scss`, `form-base/_message-form.scss`); the others `@use` it and `@include` it
  under their own class. A folder with several components has one module per component.
- **Gradient stops `0%`, `1%` and `100%`** are written `#{"calc(0%)"}`: the CSS minifier rewrites the plain form,
  and the computed style then differs from the one the site had.
- Prefixes of old browsers (`-ms-grid`, `-o-transition`) are not copied; the build adds those that are needed.

| styled-components | Instead |
|---|---|
| `css` helper | The declarations in place; shared by several classes: a `@mixin` in the same file |
| `keyframes` | `@keyframes` in the module; its name becomes unique like a class |
| `as` | `const Card = ({ as: Tag = "div", ...rest }) => <Tag ...>`; the prop keeps its name (`Text`, `Button`) |
| `forwardedAs` | `as`: there is no wrapper left between the page and the component |
| `styled(Button)` | `<Button className={styles.buyButton}>` with the class in the module of the page |
| `createGlobalStyle` | Not in a module. A rule for the elements of the page goes under a class of the page; a change of the header, menu or footer becomes a prop of that component |
| theme | The site has none |

**Which rule wins.** The stylesheets come in this order, and of two equally strong rules the later one wins:

1. the global styles, `src/styles/style-files.js`;
2. the modules of the components that every page shows (`Text`, `Button`, header, footer, banners), in the order of
   `src/styles/base-modules.js`, which `pages/_app.js` imports;
3. the modules of the page and its other components: a component before the ones that use it, the page last, because
   a file imports its own module last. So a class that a page gives to a component beats the component's own rule.
   Two components that do not use each other have no fixed order and must not style the same element.

So a component beats the global styles, and a page beats its components.

## Pull request check

[`.github/workflows/pull-request-check.yml`](../.github/workflows/pull-request-check.yml)
runs on every pull request into `develop`, `test.teststatic`, `production.avs4you` and
`master`, and again on every push to it. It shows as four checks on the pull request:

| Check | What it runs | Fails when |
| --- | --- | --- |
| **Translations** | `node scripts/check-i18n.js` in `Client/` | the translation check above reports a new error |
| **Design tokens** | `node scripts/design-tokens.js --check` in `Client/` | `tokens.js` is not up to date with `tokens.scss`, or the code uses a token that does not exist |
| **Branch review** | `node .claude/skills/review-branch/scripts/review-branch.js origin/<base branch>` | the review prints a **BLOCK**. Remarks and notes only inform |
| **Build** | `npm ci` and `npm run build` in `Client/` on the Node version of `.nvmrc`, then a count of the HTML files | `package-lock.json` does not fit `package.json`, the build fails, a file of `out/` has a capital letter in its path, or `out/` has fewer HTML files than 12 times the page files in `src/pages` (one per locale; adding or removing a page moves the floor) |

The workflow only reads the repository: it has no secrets, never pushes, never uploads
the site and does not touch `.jenkins/`. Deploy is still Jenkins, by push.

### Read a red result

- Click **Details** next to the failed check on the pull request.
- **Translations**: the log is the table of `check-i18n.js` ("Check the translations"
  above); fix the errors it lists under "new errors".
- **Design tokens**: after a change of `tokens.scss` run `node scripts/design-tokens.js` and commit
  `tokens.js` too; an unknown token is listed with its file.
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
node scripts/design-tokens.js --check           # Design tokens
cd ..
git fetch
node .claude/skills/review-branch/scripts/review-branch.js origin/test.teststatic   # Branch review: use the base of your pull request
cd Client
npm ci && npm run build                         # Build, on Node 24
```

### A pull request whose point is a protected file

The review blocks changes to files that are only changed on request (`Client/package-lock.json`,
`Client/package.json` dependencies and `engines`, `Client/.nvmrc`, `.jenkins/`,
`Server/Web.config`, `Server/AppSettings.config`) and files over 10 MB. When that is what the pull request is for, a
person with triage access or more (not the author of a fork) adds one of these **labels** to
the pull request, and the check runs again by itself:

| Label | Lets through (only these paths) | Typical pull request |
| --- | --- | --- |
| `allow-dependencies` | `Client/package-lock.json`, `Client/package.json` | a dependency update, including Dependabot's |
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

Hosted `ubuntu-24.04` runners, Node and the npm download cache from `actions/setup-node`.
The cache is keyed by `Client/package-lock.json` and, because the workflow runs only on pull
requests, is shared only between the runs of one pull request. `.cache/` is not kept, so every
run makes the smaller copies of the pictures again. The job stops after 30 minutes. The Summary
page of every run lists the real times and sizes.

### Once, by people with admin rights on GitHub

- Settings, Actions: Actions are enabled; "Require approval for first-time contributors" (or
  for all outside collaborators) is on, because the build runs the code of the pull request.
- Settings, Branches (or Rules): for `develop`, `test.teststatic`, `production.avs4you` and
  `master` require the status checks `Translations`, `Design tokens`, `Branch review` and `Build`
  before merging, and at least one approval.
- Create the five labels of the table above.

## Deploy

Jenkins (`.jenkins/Jenkinsfile`, `.jenkins/deploy.sh`) deploys every push to `test.new`
(new.avs4you.com), `test.teststatic` (teststatic.avs4you.com) and `production.avs4you` (www.avs4you.com).
`deploy.sh` does it in this order:

1. builds the site in `Client/`: `npm ci`, then `npm run build`, on the Node version of `Client/.nvmrc`;
2. creates a new S3 bucket with the policy and ACL of the current one and uploads `Client/out/` to it;
3. checks that the new bucket answers, points CloudFront at it, waits until CloudFront has taken the
   change, clears the CloudFront cache, waits for that too, and deletes the old bucket. The two waits
   add several minutes; without them the cache keeps files of the old build.

When the build, the upload or the check of the new bucket fails, the deploy stops, Jenkins shows the build
as failed, and the site keeps running from the old bucket; for a failed build or upload the Telegram chat
of the site gets a line with the reason. A failed build creates no bucket.

**What the build machine needs.** The Jenkins agent (label `ubuntu`) must have:

- **Node 24** for the Jenkins user. The default Node of the agent was 16.20.2 on 23.12.2026, and other
  jobs of the agent may need it. `deploy.sh` uses the Node it finds when its major version is the one
  in `.nvmrc`; otherwise, when nvm is installed for the Jenkins user (`~/.nvm` or `NVM_DIR`), it runs
  `nvm install 24` for this build only, which leaves the default Node of the agent as it is. With
  neither, the deploy stops before the build with "the build needs Node 24". The way chosen for
  the agent on 28.12.2026 is nvm.
- **npm** that comes with that Node, and access to `registry.npmjs.org` for `npm ci`. Yarn is not used
  any more.
- `aws`, `jq` and `curl`, as before. The Jenkins credentials (`aws-s3`,
  `token_bot_jenkins_notifier`), the buckets and the CloudFront distributions do not change.

The first build in a workspace where the old Gatsby build ran removes what it left there
(`Client/public/` as a real folder, `Client/.cache/`). After every deploy the script removes the link
`Client/public` that the build makes, so that a rollback to a Gatsby commit in the same workspace does
not write its output into `Client/static/`.

**First deploy.** This build goes to `test.teststatic` first: it is the first time the site is served by S3
and CloudFront. After it teststatic.avs4you.com is the new build itself, so compare it with the live
site, which still runs the old build (`tools/site-compare` with `--a https://www.avs4you.com`), before
the build goes to `production.avs4you`.

**Rollback.** Push the previous commit of the deploy branch again (a revert commit); Jenkins builds and
deploys it the same way.

## Storybook

Storybook 11 shows components one by one, outside the pages. It is a tool for work on the site and not part of
the site build.

```sh
npm run storybook         # http://localhost:6006/ , rebuilds when a component or a story is saved
npm run storybook-build   # writes storybook-static/ : the same as static files (not in git)
```

Both first write `generated/site.css` and the pictures of `ImageGQL`, as the site build does. Restart
`npm run storybook` after a change in a style file of `src/styles/`.

Every component of `src/components/` that more than one page or component uses has a story in `stories/`, in one
of these groups: Base, Forms, Navigation, Page frame, Product page, Carousels, Campaigns. A block of a single page
has none. The panel under a story changes the properties of the component, the globe in the toolbar the locale.

Three groups are not components. Foundations: the design tokens. Assets: the icons and logos that two or more files
use, with their names and users; look there before you add a picture. Templates: one real page of each kind. The lists
of the first two, and the pages named in "Page frame/Layout", are read from the code when Storybook starts
(`site-data.mjs`): after a new use of a token or a picture restart it.

**How to add a story.** Make `stories/<component>.stories.js`, named after the folder of the component; it appears
by itself. A story gets what a page gives to its components: `t` and `pageContext` are in the second argument of
`render`.

```js
import React from "react";
import FreeFlag from "../src/components/free-flag";
import { onPhone } from "../.storybook/states";

export default { title: "Base/Free flag", component: FreeFlag };

export const Base = { render: (args, { t }) => <FreeFlag {...args}>{t("Free")}</FreeFlag> };

export const Phone = { ...Base, ...onPhone };
```

- Show the states that pages really use, with the properties and texts of a page. Do not copy markup or styles of
  the site into `stories/`: import them.
- Write each story as `export const Name = ...`: Storybook does not see `export const { A, B } = ...`.
- A story stands inside `<main>`, where the font and many styles of a page come from. A part of the frame around it
  (header, footer, banner) needs `parameters: { outsideMain: true }`. A block that gets its look from the class of a
  page needs that class around it, see `installed-page.stories.js`.
- `.storybook/states.js` has the other states: a narrow screen (`onPhone`, `onTablet`), the browser of a phone
  (`inPhoneBrowser`), the answer of the forms API (`formsAnswer`). `stories/form-states.js` has the stories every
  form needs.

No story sends a form or loads analytics. The page has a Content-Security-Policy (`main.mjs`) with which the browser
refuses every address but Storybook itself and Google Fonts; the forms get a made-up answer; reCAPTCHA, the analytics
scripts and the review pages of Gartner are replaced (`stand-ins.mjs`).

| File of `.storybook/` | What it does |
|---|---|
| `main.mjs` | The framework, `@storybook/nextjs-vite`, and what Vite needs to know about this site. Not `@storybook/nextjs`: that one brings an old `domutils` with known vulnerabilities |
| `preview.js` | What every page has: the styles in the order of the site, `withI18next`, the page context, `<main>`. All of it is the code of the site |
| `stand-ins.mjs`, `stand-ins/` | What stories get instead of reCAPTCHA, analytics and the pages of Gartner |
| `site-data.mjs` | The lists of tokens, shared pictures and uses of `Layout`, read from the code |
| `states.js` | States that do not come from properties: a phone, an answer of the API |
| `texts.js` | Loads the texts of the chosen locale |
| `site-react.mjs` | Keeps the React of the site. Without it the stories would run on the React that is inside Next |
| `commonjs-sources.mjs` | Lets Vite read the CommonJS files of `src/` and `lib/` (`locale-list.js` and others) |

Storybook builds with Vite, not with `next.config.js`: a new webpack rule there has no effect on the stories.
