A band with a title and a slider of reviews, dark, light or as a card.

## Examples

Stories of `Client/stories/reviewsSection.stories.js`.

| Example | Card | Note |
|---|---|---|
| Dark | `ReviewsSection` |  |
| Light | `ReviewsSection` |  |
| Card | `ReviewsSection` |  |
| Dark on phone | `ReviewsSectionPhone` |  |

## In code

```js
import ReviewsSection from "../components/reviewsSection";
```

In `bundle.js`: `AVS4YOU.ReviewsSection`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `t` (required) | `function` |  |  |
| `look` (required) | `"dark" \| "light" \| "card"` |  |  |
| `heading` | `string` |  | a line above the stars, a locale key |
| `title` | `arrayOf(string)` | `["Trusted by", "millions", "of creators worldwide"]` | three locale keys: the text before the orange words, the orange words, the text after them |

## Tokens

`brand-orange`, `grey-light`, `surface-white`, `surface-header`, `surface-grey-xs`, `text-black`, `text-muted`, `text-on-dark`, `font-sans`, `font-size-16`, `font-size-18`, `font-size-20`, `font-size-24`, `font-size-28`, `font-weight-semibold`, `font-weight-bold`, `bp-400`, `bp-500`, `bp-phone-l`, `bp-650`, `bp-tablet-s`, `bp-750`, `bp-800`, `bp-1100`, `bp-laptop`, `bp-1300`, `bp-desktop`, `radius-20`, `radius-50`

## Where it is

On 3 pages: `avs-video-cutter.aspx`, `avs-video-editor-imovie.aspx`, `avs-video-maker.aspx`.
