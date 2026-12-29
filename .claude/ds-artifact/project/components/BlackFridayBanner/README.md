The Black Friday bar above the header that opens the wheel; off now.

## Examples

Stories of `Client/stories/black-friday-banner.stories.js`. Shown on the site while SHOW_BLACK_FRIDAY is on (src/components/promo-banners/campaigns.js). Phones do not get it.

| Example | Card | Note |
|---|---|---|
| Base | `BlackFridayBanner` |  |

## In code

```js
import BlackFridayBanner from "../components/promo-banners/black-friday-banner";
```

In `bundle.js`: `AVS4YOU.BlackFridayBanner`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `locale` (required) | `string` |  |  |
| `t` (required) | `function` |  |  |
| `onWheelLoaded` (required) | `function` |  |  |

## Tokens

`brand-orange`, `navy-promo`, `gold-promo`, `grey-light`, `text-on-dark`, `font-sans`, `font-size-12`, `font-size-14`, `font-size-16`, `font-size-18`, `font-size-20`, `font-size-24`, `font-weight-regular`, `font-weight-semibold`, `font-weight-bold`, `bp-phone-l`, `bp-750`, `bp-tablet`, `radius-sm`, `radius-lg`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
