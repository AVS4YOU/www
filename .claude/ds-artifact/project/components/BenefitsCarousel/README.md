A slider of short reasons to buy, on the pages after an installation.

## Examples

Stories of `Client/stories/benefits-carousel.stories.js`. The cards of installed-pack.aspx; their look comes from the styles of the page.

| Example | Card | Note |
|---|---|---|
| Base | `BenefitsCarousel` |  |
| Infinite | `BenefitsCarousel` |  |
| Phone | `BenefitsCarouselPhone` |  |

## In code

```js
import BenefitsCarousel from "../components/benefits-carousel";
```

In `bundle.js`: `AVS4YOU.BenefitsCarousel`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `padding` | `number` | `30` |  |
| `marginLeft` |  | `0` |  |
| `centerSlide` |  | `2` |  |
| `marginOffset` |  | `0` |  |
| `infinity` |  |  |  |
| `children` |  |  |  |
| `offset` |  |  |  |
| `className` |  |  |  |

## Tokens

`blue-cyan`, `radius-round`

## Where it is

On 6 pages: `installed-audio-converter.aspx`, `installed-audio-editor.aspx`, `installed-pack.aspx`, `installed-video-converter.aspx`, `installed-video-editor.aspx`, `installed-video-remaker.aspx`.
