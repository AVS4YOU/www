What customers say: a slider of reviews with photos, the stars and the number of reviews.

In the first version of this system: `ReviewQuote`.

A customer review with a photo, the quote and the reviewer's name in grey, beside five stars and the number of reviews.

**Look.** Band padding `100px 0`. The review text is `text-body`, the name under the photo 16/500 `#888F95`, large quote mark images (122px) at the corners, stars 16px in `#FDA050`. `ReviewsSection` and `ReviewCarouselItem` are the quote bands of the landing pages, with orange emphasis `#FDA050` 600.

**Consumer provides.** `reviews` (without it, the reviews of the main page), or `widgets` for the reviews that Gartner's own pages show.

**Rules.** One quote visible at a time. The widgets show more. The reviewer name `text-grey-s` is 3.3:1 on white: kept; do not use it for anything that must be read.

## Examples

Stories of `Client/stories/review-screen.stories.js`. The slider inside is reviews-slider.

| Example | Card | Note |
|---|---|---|
| Written reviews | `ReviewScreen` |  |
| Reviews of program | `ReviewScreen` |  |
| Gartner widgets | `ReviewScreen` | On the site Gartner's own pages show these reviews; here their place is taken by a stand-in |
| Written reviews on phone | `ReviewScreenPhone` |  |
| Gartner widgets on phone | `ReviewScreenPhone` |  |

## In code

```js
import ReviewScreen from "../components/review-screen";
```

In `bundle.js`: `AVS4YOU.ReviewScreen`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `className` | `string` |  |  |
| `reviews` | `array` | `defaultReviews` | the written reviews: { name, avatar, text }, where text is a locale key |
| `widgets` | `boolean` |  | Gartner widgets instead of the written reviews |

## Tokens

`orange-soft`, `text-reviews`, `font-weight-semibold`, `bp-750`, `bp-1024`, `bp-laptop`, `bp-1500`

## Where it is

On 14 pages: `affiliates.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx`, `avs-video-editor.aspx` and 2 more.
