The orange flag next to the name of a free program.

The orange **Free** tag next to the names of free products (AVS Video Converter, AVS Media Player).

**Look.** Body `#FDA050`, padding `2px 17px 2px 20px`, 13px white text, a right triangle tip (`11px 10px 11px 0`) and a folded corner `#FB8A29` (7px). A page can make it larger: the main page and the product header give it `4px 17px 4px 20px`.

**Consumer provides.** One word ("Free") as text. Place it 20px from the product name, vertically centred on the H3.

**Rules.** Only for free products. The white 13px label on `orange-soft` is 2.0:1: the site's own colours, kept. Do not use the flag as a button.

## Examples

Stories of `Client/stories/free-flag.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `FreeFlag` |  |
| Without second part | `FreeFlag` |  |

## In code

```js
import FreeFlag from "../components/free-flag";
```

In `bundle.js`: `AVS4YOU.FreeFlag`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `className` |  |  |  |
| `children` |  |  |  |
| `disableSecondPart` |  |  |  |

## Tokens

`orange-soft`, `orange-deep`, `text-on-dark`, `font-size-13`

## Where it is

On 18 pages: `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx`, `avs-special-offer-halloween.aspx`, `avs-special-offer.aspx` and 6 more.
