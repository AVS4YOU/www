The buttons in the header of a page; a phone gets the coupon form in their place.

## Examples

Stories of `Client/stories/header-download-buttons.stories.js`.

| Example | Card | Note |
|---|---|---|
| Program page | `HeaderDownloadButtons` |  |
| Main page | `HeaderDownloadButtons` |  |
| Phone browser | `HeaderDownloadButtonsPhone` | A phone gets a coupon instead of an installer |
| Phone form | `HeaderDownloadButtonsPhone` |  |
| Phone coupon is sent | `HeaderDownloadButtonsPhone` |  |

## In code

```js
import HeaderDownloadButtons from "../components/header-download-buttons";
```

In `bundle.js`: `AVS4YOU.HeaderDownloadButtons`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `margin` |  |  |  |
| `className` |  |  |  |
| `t` |  |  |  |
| `id` |  |  |  |
| `mainHref` |  |  |  |
| `mainPadding` |  |  |  |
| `backgroundColor` |  |  |  |
| `secondaryText` |  |  |  |
| `secondaryHref` |  |  |  |
| `scrollTo` |  |  |  |
| `secondButtonId` |  |  |  |

## Tokens

`orange-check`, `text-on-dark`, `border-control`, `bp-500`, `radius-xs`

## Where it is

On 15 pages: `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx`, `avs-video-editor.aspx`, `avs-video-remaker.aspx` and 3 more.
