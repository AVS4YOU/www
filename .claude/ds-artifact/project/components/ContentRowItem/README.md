A program beside its screenshot: name, Free flag, list, Download now and Learn more.

In the first version of this system: `ProductRow`.

One product on the home page: a screenshot with a thin frame on one side and copy on the other; rows alternate sides.

**Look.** Row gap 180px on desktop, screenshot `max-width: 722px` with a 1px `#ECEFF5` frame, copy block padded 70px from the picture, H3 28/700, optional FreeFlag, bullet list, actions (Button + Link, 25px apart). A decorative dotted pattern sits behind the screenshot corner (206px, orange on the right-hand image, blue on the left-hand one).

**Consumer provides.** Product name, flag (free products), 3–6 bullets, installer link, learn-more link, a screenshot (`imageName`, a file of `src/images` found by its name).

**Rules.** Alternate image left/right down the page. The one blue Button per row is **Download now**; the second action is a `Link`. At 1050px and below the picture goes on top, full width, with 24px to the copy.

## Examples

Stories of `Client/stories/content-row-item.stories.js`.

| Example | Card | Note |
|---|---|---|
| Free program | `ContentRowItem` | A program on the main page |
| Picture on the left | `ContentRowItem` |  |
| Two blocks | `ContentRowItem` | Two blocks of text, the second without bullets, and the labels "New" and "AI Plugin" |
| Without frame | `ContentRowItem` |  |
| Narrow screen | `ContentRowItemPhone` |  |
| Phone browser | `ContentRowItemPhone` | A phone gets a coupon instead of an installer |

## In code

```js
import ContentRowItem from "../components/content-row-item";
```

In `bundle.js`: `AVS4YOU.ContentRowItem`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `newText` | `string` |  |  |
| `aiPluginText` | `string` |  |  |
| `imgLeft` | `boolean` | `false` |  |
| `image` | `string` |  |  |
| `headerText` | `string` |  |  |
| `free` | `boolean` | `false` |  |
| `blueButtonLink` | `string` |  |  |
| `buyButtonLink` | `string` |  |  |
| `getButtonLink` | `string` |  |  |
| `translateButtonLink` | `string` |  |  |
| `smallButtonLink` | `string` |  |  |
| `showFirstBlockBullets` | `boolean` | `true` |  |
| `showSecondBlockBullets` | `boolean` | `true` |  |
| `secondHeaderText` | `string` |  |  |
| `secondBlockContent` | `node` |  |  |
| `secondAsType` | `string` |  |  |
| `asType` |  | `"h3"` |  |
| `disableBG` |  |  |  |
| `id` |  |  |  |
| `imageName` |  |  |  |

## Tokens

`brand-blue`, `brand-blue-link`, `brand-orange`, `orange-deep`, `text-black`, `text-ink`, `text-body`, `text-on-dark`, `border-card`, `font-size-14`, `font-size-16`, `font-size-18`, `font-size-24`, `font-weight-medium`, `font-weight-semibold`, `font-weight-bold`, `bp-768`, `bp-800`, `bp-tablet`, `bp-1300`, `bp-1500`, `radius-md`

## Where it is

On 18 pages: `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx`, `avs-special-offer-halloween.aspx`, `avs-special-offer.aspx` and 6 more.
