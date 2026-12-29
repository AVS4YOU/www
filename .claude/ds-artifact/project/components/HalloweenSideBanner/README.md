The Halloween tab at the right edge of the window, closed and open; off now.

## Examples

Stories of `Client/stories/halloween-side-banner.stories.js`. Shown on the site while SHOW_HALLOWEEN_SIDE_BANNER is on (src/components/promo-banners/campaigns.js), on wide screens only.

| Example | Card | Note |
|---|---|---|
| Closed | `HalloweenSideBanner` |  |
| Open | `HalloweenSideBanner` |  |

## In code

```js
import HalloweenSideBanner from "../components/halloween-side-banner";
```

In `bundle.js`: `AVS4YOU.HalloweenSideBanner`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `locale` (required) | `string` |  |  |
| `href` (required) | `string` |  |  |
| `t` (required) | `function` |  |  |

## Tokens

`text-on-dark`, `font-sans`, `font-size-13`, `font-size-14`, `font-size-17`, `font-size-20`, `font-size-30`, `font-weight-regular`, `font-weight-semibold`, `bp-1024`, `radius-10`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
