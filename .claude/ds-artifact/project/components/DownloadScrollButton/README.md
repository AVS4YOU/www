The Download now button with the licence line under it; a phone gets a coupon button instead.

In the first version of this system: `DownloadButton`.

The Download now button with its licence sentence, as `DownloadScrollButton` draws it.

**Look.** `Button` blue, padding `16px 40px` (`10px 30px` at 550px and below), uppercase label; under it, centred 13px text `#110C0C` "By clicking the Download button you agree to our End User License Agreement" with the last words as a `Link`.

**Consumer provides.** `href` of the installer, the label (default "download now"), and the EULA link.

**Behaviour.** On touch devices the site swaps the button for "Get $5 coupon code" that scrolls to the form; keep that swap in code, not in the look. The look is a `Button` with the same padding.

**Rules.** Keep the licence line: it carries the legal consent for the click. It is 13px (`caption`) and centred, 10px under the button.

## Examples

Stories of `Client/stories/download-scroll-button.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `DownloadScrollButton` |  |
| Without license | `DownloadScrollButton` |  |
| Phone browser | `DownloadScrollButtonPhone` | A phone gets a coupon instead of an installer |

## In code

```js
import DownloadScrollButton from "../components/download-scroll-button";
```

In `bundle.js`: `AVS4YOU.DownloadScrollButton`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `textDownload` |  | `"download now"` |  |
| `textGetCoupon` |  | `"Get $5 coupon code"` |  |
| `textClicking` |  | `"By clicking the Download button you agree to"` |  |
| `textLink` |  | `"our End User License Agreement"` |  |
| `textTransform` |  | `"uppercase"` |  |
| `className` |  |  |  |
| `to` |  |  |  |
| `id` |  |  |  |
| `href` |  |  |  |
| `idLink` |  |  |  |
| `toLink` |  |  |  |

## Tokens

`text-on-dark`

## Where it is

On 12 pages: `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx`, `avs-video-editor.aspx`, `avs-video-remaker.aspx`.
