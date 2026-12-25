The slider of reviews of the slideshow maker and the video maker.

## Examples

Stories of `Client/stories/reviewsCarousel.stories.js`. The component has no look without a page. reviewsSection is its other use.

| Example | Card | Note |
|---|---|---|
| Slideshow maker | `ReviewsCarousel` |  |
| Phone | `ReviewsCarouselPhone` |  |

## In code

```js
import ReviewsCarousel from "../components/reviewsCarousel";
```

In `bundle.js`: `AVS4YOU.ReviewsCarousel`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `framed` | `boolean` |  | puts every review into a "slick-review" box, which the block around the carousel styles |
| `settings` | `object` | `{}` |  |

## Tokens

`brand-orange`, `control-dot`, `bp-phone`, `radius-round`

## Where it is

On 3 pages: `avs-video-cutter.aspx`, `avs-video-editor-imovie.aspx`, `avs-video-maker.aspx`.
