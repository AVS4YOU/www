# ds-artifact: the AVS4YOU design system, built from the site

Builds the files of the artifact "avs4you.com — дизайн-система" (type "Design System") from the code of the site: the
components in `Client/src`, their stories in `Client/stories`, the tokens in `Client/src/styles/tokens.scss`. This file is
the contract: what comes from where, what is a stand-in, and what must stay true.

**It publishes nothing.** The result is files on disk. The owner looks at them and approves each publishing or update of
the artifact personally; no script and no agent does it on its own.

## Run

Node 24. `npm ci` in `Client/` first, then in `.claude/ds-artifact/tools/`; Chrome must be installed.

```sh
npm ci
npm run build                  # about 45 s: ../project (the files of the artifact) and out/index.html (to look at them)
npm run check                  # about 40 s: every card in Chrome, no console errors, no network; -- --shots adds out/shots/*.png
node compare.mjs               # "was / is" against an earlier version in out/was: out/INVENTORY.md, out/WAS-IS.md
```

Open `tools/out/index.html` in Chrome from disk.

## What is in git

| Path | In git | What it is |
|---|---|---|
| `CONTRACT.md` | yes | this file |
| `tools/` | yes | the build, the check, the comparison, their `package.json` |
| `site/` | yes | what draws a story in a preview, and the stand-ins |
| `texts/` | yes | what a person wrote |
| `project/` | yes | the files of the artifact as they are published, the bundles too. Never edit them by hand: the build writes the folder anew |
| `asset-sources.json` | yes | written by the build: which file of `Client/` a picture of `project/assets/` is |
| `project/assets/*/` except the READMEs | no | copies of pictures that `Client/` has |
| `tools/out/` | no | the page to look at, screenshots, the earlier version (`was/`) and the reports about it |
| `tools/node_modules/` | no | installed by `npm ci` |

## When to rebuild

A rebuild is an offer, never a step of another task. A change of a shared component, a story, a token or a shared style makes
`project/` older than the site, and that is fine: the site does not use it. Whoever makes the change says so in one line at
the end and asks whether to rebuild; without a yes nothing is built and nothing of `project/` is committed. This saves
the time of the build and the check, and each commit of the bundles adds up to a few megabytes to the history of git, so
one rebuild after several changes is better than one for each.

After a yes: `npm run build`, `npm run check`, then `project/` and `asset-sources.json` in their own `build:` commit. A yes to
the rebuild is not a yes to publish.

## One source for each thing

| What | Where it is written |
|---|---|
| Components, their examples and states, the notes above them | `Client/stories/*.stories.js`: a new story is a new example here, a new file is a new card |
| Properties, files, pages and tokens of a component | read from the code of the component (`lib/props.mjs`, `lib/readme.mjs`) |
| Colours, sizes and the other tokens, with their roles | `Client/src/styles/tokens.scss` |
| Icons, logos, badges | `Client/src/images`, groups in `lib/assets.mjs`; the shared pictures come from the list of the Storybook |
| Fonts | npm packages `@fontsource/*` (OFL-1.1), copied to `fonts/` |
| What a person has to say: summaries, rules, contrast, page order | `texts/` |

`texts/` holds only what the code cannot tell:

- `summaries.json`: one sentence for each component; `components/<Name>.md`: the sentence and the rules (`was:` is the
  name in the first version of the artifact);
- `token-notes.json`: longer notes of tokens; `type-styles.json`: the text styles, made of sizes and weights of the tokens;
- `sections/`: the brand book (`README.md`), the page guide, the Figma comparison; `{{numbers}}` and `{{groups}}` are filled in;
- `assets/<Group>.md`; `cover.html`; `mockups/`: three drawings the site has no component for, with their styles;
- `was-examples.json`, `changes.json`: for `compare.mjs`, where an old example is now and why an item changed.

The build stops when a text names a component, a token or a size that does not exist, and when a component has no summary.

## How a preview works

Vite of the site compiles the components and their stories into one script, `components/bundle.js` (`window.AVS4YOU`), and
one stylesheet. A preview is one line, `AVS4YOU.show(root, "Button")`; `site/runtime.js` draws the stories of the card with
the provider, decorators and `play` functions of the Storybook. A card has the width of its screen: 1280 or 960px, 768px
(`...Tablet`), 375px (`...Phone`), 1051px (`...Laptop`). A card is at most 4000px high; what is longer scrolls inside it.

The styles are not minified: a minifier repairs what a browser skips (`max-width: 2560` without `px`), and the block changes.
The order of the styles is that of the site: the global ones, the shared modules, then each component with its story.

No file of the site is changed. Stand-ins, only for what cannot run in the frame of the artifact:

| Of the site | Here |
|---|---|
| `next/link`, `next/head` | `site/next-link.js`, `site/next-head.js`: a plain link, only the `<style>` of the head |
| reCAPTCHA, analytics, the forms API, the build's lists of files and tokens | those of `Client/.storybook` |
| A review that Gartner shows in an `<iframe>` | `site/gartner-snippet.js`, a box with a line of text and the styles of the iframe |
| One i18next for a page | one for each story, because a card can have stories in two languages |
| `vh`, a part of the window | a part of a screen 640px high: the window of a card is as high as all its stories |
| Cookies, `localStorage`, focus, addresses | in memory; the frame has none. A link leads nowhere, `fetch` answers 503 |
| Texts | English, and the languages that a story names |
| Pictures | WebP inside the scripts, at most 960px wide and about 22 KB, so photos are softer than on the site; the size on the page is that of the original |

## What must stay true

- Nothing is loaded from the network.
- The limits of the type: `bundle.js` 6 MB, `bundle.css` 2 MB, a library 2 MB (so the pictures are in
  `components/lib/pictures-N.js`), a README 64 KB, a preview 256 KB, 60 tokens in a family. The build and the check stop on them.
- A new version holds no less than the one before: `compare.mjs` ends with "0 missing", or the owner agrees to each item.

## Publishing, after the owner's yes

`project/` here is the folder `project/` of the artifact. `design-system.json` lists the groups of the assets without their
files: a picture gets its id (`blob`) when it is uploaded, so the records `{ blob, size, type }` are filled in at that step.
The text of the brand book says "version 2": change it in `texts/sections/README.md` for the next one.
