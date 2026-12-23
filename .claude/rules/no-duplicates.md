---
paths:
  - "Client/src/**"
  - "Client/static/**"
---

# No duplicates

The owner's firm rule for this repository: no duplicated code, components, styles or texts. The
site already shows what copying costs: the language helpers `isSomeLang`, `isEngLang`,
`isAiLang`, `isDeLang` are written out separately in 12 files of `src/pages`, `src/containers`
and `src/components`; the locale files held 379 duplicate
keys, 193 of them with different texts, until they were removed in December 2026. A fix made in one
copy never reaches the others.

## Search before you create

Before adding a component, a style block, a helper or a locale key, search for one that already
does the job. Run the search; do not rely on memory of the tree.

| What | Where to look | How |
|---|---|---|
| Component | `Client/src/components/` (one folder per component), `src/screens/`, `src/containers/` | `ls` the folders, then grep for the visible text or the class name of the thing you want: `grep -rn "download-button" Client/src` |
| Helper (locale check, link builder, date, installer link) | the page itself, `src/components/download-links`, `static/products-info.js` (`shortVersion`) | grep the function body you are about to write, e.g. `grep -rn "includes(currentLang)" Client/src` |
| Reviews | `review-screen` (product pages; prop `reviews`, or `widgets` for Gartner), `reviewsSection` (landings; prop `look`: `dark`, `light`, `card`), `happy-users`, `testimonials`; the shared written reviews are in `review-screen/reviews.js`, one Gartner frame is `gartner-snippet` | `grep -rn "gartner-snippet\|review-screen" Client/src` |
| Value (colour, font size, breakpoint, radius, shadow, width) | `src/styles/tokens.less` | grep the value in lower case with six digits: `grep -n "#555555" Client/src/styles/tokens.less`; use the token whose note fits the role. No token: a value for one place stays a literal, a value several pages need becomes a token |
| Style | `src/styles/common.less` (`.common__heading` and other shared classes), the page's LESS file, the component's styled block | grep the property values, by token name first: `grep -rn "@shadow-card\|tokens.shadowCard" Client/src` |
| Locale key | `Client/src/locales/en/common.json` | grep the English text, not only the key: `grep -n "Download now" Client/src/locales/en/common.json` |
| File in `static/` or `src/images/` | the same folders | search by content, not by name: two files with different names can be the same picture |

## What to do with what you find

- **It fits**: use it. Pass a prop or a `className` for the difference you need.
- **It almost fits**: extend it with a prop whose default keeps the current behaviour, and check
  every page that uses it (`grep -rln "components/<name>" Client/src`).
- **Two near-identical versions already exist** (the language helpers above): do not add a
  third and do not pick one silently. Use the one the newest page uses, and tell the person
  about the pair so a cleanup can be planned.
- Copying a file or a block and editing the copy is never the way, even "just for one page".
  If reuse would need a change you are not sure about, ask.
- A locale key whose English text already exists elsewhere: reuse the key if the meaning on the
  page is the same; otherwise see `translations.md` (a distinct key for a different translation).

## Removing

When a change makes something unused (a component, a style file, an image, a key), say so; delete
it in its own commit only when asked.
