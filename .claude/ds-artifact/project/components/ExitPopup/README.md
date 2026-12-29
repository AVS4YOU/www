The pop-up 70% OFF, shown when the mouse leaves the window.

## Examples

Stories of `Client/stories/exit-popup.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `ExitPopup` |  |
| Tablet | `ExitPopupTablet` |  |

## In code

```js
import ExitPopup from "../components/exit-popup";
```

In `bundle.js`: `AVS4YOU.ExitPopup`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `pageName` (required) | `string` |  | name of the page file, e.g. "downloads.aspx" |
| `isMobile` (required) | `boolean` |  | no pop-up on phones |
| `t` (required) | `function` |  |  |

## Tokens

`surface-white`, `text-on-dark`, `font-sans`, `font-size-16`, `font-size-18`, `font-size-40`, `font-size-48`, `font-weight-regular`, `font-weight-semibold`, `font-weight-bold`, `bp-phone`, `bp-phone-l`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
