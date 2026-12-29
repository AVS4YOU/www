A link inside the site: it puts the locale of the page before the address.

Text links. The brand blue `brand-blue-link` on light bands, white on dark, no underline until hover.

`Link` has no look of its own: the text inside it, or the class of the block around it, gives the size and the colour.

| Variant | Where it is made | Size / weight | Colour |
|---|---|---|---|
| Blue | `Button` with `background={false}`, `Text` in a `Link` | 18 / 500 | `brand-blue-link` |
| Upper | the same with `textTransform="uppercase"` | 18 / 500, uppercase | `brand-blue-link` |
| Plain | a bare link in text | 16 / 400 | `text-ink` |
| Note | legal lines, footnotes | 14 / 500 | `brand-blue-link` |
| On dark | the hero | 16 / 400 | `text-on-dark` |
| Footer | `Footer` | 14 / 500 | `text-on-dark` |

**Rules.** Hover underlines. Links are the second action next to a Button ("Learn more" under "Download now"). `brand-blue-link` on `surface-white` is 4.8:1, on `surface-cream` 4.6:1. Write `to="/downloads.aspx"`, never with a locale: the component adds it.

## Examples

Stories of `Client/stories/link.stories.js`.

| Example | Card | Note |
|---|---|---|
| Inside the site | `Link` | The address gets the locale of the page: change it in the toolbar and look at the link |
| Other site | `Link` |  |
| Language change | `Link` | The address has its locale already |
| Blue | `Link` |  |
| Blue uppercase | `Link` |  |
| Small | `Link` |  |
| On dark | `Link` |  |

## In code

```js
import Link from "../components/link";
```

In `bundle.js`: `AVS4YOU.Link`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `id` |  |  |  |
| `className` |  |  |  |
| `to` |  |  |  |
| `langChange` |  |  |  |
| `children` |  |  |  |

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
