---
paths:
  - "Client/src/**"
  - "Client/static/**"
---

# No duplicates

The owner's firm rule for this repository: no duplicated code, components, styles or texts. The
site already shows what copying costs: until December 2026 about 9100 lines of `Client/src` stood
in two or more files (three register pages, six installed pages, five forms), and the locale
files held 379 duplicate keys, 193 of them with different texts. A fix made in one copy never
reaches the others.

## Search before you create

Before adding a component, a style block, a helper or a locale key, search for one that already
does the job. Run the search; do not rely on memory of the tree.

| What | Where to look | How |
|---|---|---|
| Component | Storybook (`npm run storybook`) shows the shared ones; `Client/src/components/` (one folder per component), `src/screens/`, `src/containers/` | `ls` the folders, then grep for the visible text or the class name of the thing you want: `grep -rn "download-button" Client/src` |
| Helper (locale check, link builder, date, installer link) | the page itself, `src/components/download-links`, `src/affiliate-href.js` (buy link of an affiliate), `static/products-info.js` (`shortVersion`) | grep the function body you are about to write, e.g. `grep -rn "includes(currentLang)" Client/src`; a check of the language is `["de", "fr"].includes(locale)`, not a function of its own |
| Reviews | `review-screen` (product pages; prop `reviews`, or `widgets` for Gartner), `reviewsSection` (landings; prop `look`: `dark`, `light`, `card`), `happy-users`, `testimonials`; the shared written reviews are in `review-screen/reviews.js`, one Gartner frame is `gartner-snippet` | `grep -rn "gartner-snippet\|review-screen" Client/src` |
| Product page of a program | `product-page-blocks`: `ProductHeader`, `ScrollLinks`, `TrustpilotButton`, `DownloadInfo`, `ProductDownloadButton`, `TechnicalSpecification` | `grep -rln "product-page-blocks" Client/src` |
| Page shown after an installation | `installed-page` (`InstalledPage`, `InstalledHeader`, `InstalledBenefits`, `GiftPrograms`, `GiftProgram`, `HelpfulResources`); the styles its pages share are the mixins of `src/styles/installed-pages.scss`, also used by `uninstall-offer.scss` and `upgrade-now.scss` | `grep -rln "installed-page" Client/src` |
| Buy page, page of one subscription | `register-page` (the three `register*.aspx`), `video-editor-subscription` (AVS Video Editor for a year and unlimited), `video-editor-blocks` (their blocks, also in `video-editing-software.aspx`) | open the page file: it only passes props |
| Form | `form-base`: class `FormBase` (check of the fields, reCAPTCHA, sending, errors) and the mixin `message-form` (`_message-form.scss`); a new form extends it, as `form-support` does | `grep -rn "extends FormBase" Client/src` |
| Slider | `slider-arrow` (round arrow), `power-section` and `features-carousel` (landings; the page passes its SCSS module as `styles`), `cinema-slider-redactor/tools-slider.js` (buttons that switch slides) | `grep -rln "react-slick" Client/src` |
| Value (colour, font size, breakpoint, radius, shadow, width) | `src/styles/tokens.scss` | grep the value in lower case with six digits: `grep -n "#555555" Client/src/styles/tokens.scss`; use the token whose note fits the role. No token: a value for one place stays a literal, a value several pages need becomes a token |
| Style | `src/styles/common.scss` (`.common__heading` and other shared classes), the page's SCSS file, the component's `*.module.scss`, the mixins | grep the property values, by token name first: `grep -rn "\$shadow-card" Client/src`; the mixins: `grep -rn "@mixin" Client/src` |
| Locale key | `Client/src/locales/en/common.json` | grep the English text, not only the key: `grep -n "Download now" Client/src/locales/en/common.json` |
| File in `static/` or `src/images/` | the same folders | Storybook, "Assets", shows the shared icons and logos; search by content, not by name: two files with different names can be the same picture |

## What to do with what you find

- **It fits**: use it. Pass a prop or a `className` for the difference you need.
- **It almost fits**: extend it with a prop whose default keeps the current behaviour, and check
  every page that uses it (`grep -rln "components/<name>" Client/src`).
- **Two near-identical versions already exist**: do not add a
  third and do not pick one silently. Use the one the newest page uses, and tell the person
  about the pair so a cleanup can be planned.
- Copying a file or a block and editing the copy is never the way, even "just for one page".
  If reuse would need a change you are not sure about, ask.
- A locale key whose English text already exists elsewhere: reuse the key if the meaning on the
  page is the same; otherwise see `translations.md` (a distinct key for a different translation).

## Removing

When a change makes something unused (a component, a style file, an image, a key), say so; delete
it in its own commit only when asked.
