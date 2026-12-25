The form of a phone that asks for an address and sends the $5 coupon.

## Examples

Stories of `Client/stories/form-get-coupon.stories.js`. Shown on phones only, on the dark first screen of a page. header-download-buttons opens it and says "sent" itself.

| Example | Card | Note |
|---|---|---|
| Empty | `CouponForm` |  |
| Errors | `CouponForm` |  |
| Wrong address | `CouponForm` |  |
| Not accepted | `CouponForm` |  |

## In code

```js
import CouponForm from "../components/form-get-coupon";
```

In `bundle.js`: `AVS4YOU.CouponForm`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `toShowInfoPopup` |  |  |  |
| `t` |  |  |  |

## Tokens

`blue-label`, `danger`, `surface-white`, `text-ink`, `text-on-dark`, `font-size-11`, `radius-md`

## Where it is

On 15 pages: `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx`, `avs-video-editor.aspx`, `avs-video-remaker.aspx` and 3 more.
