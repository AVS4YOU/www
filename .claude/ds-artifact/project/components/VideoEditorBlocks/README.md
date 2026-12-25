The blocks of the video editor landing pages.

## Examples

Stories of `Client/stories/video-editor-blocks.stories.js`. KeyFeatures is in Product page/Header row item. ProductPagesWrapper and the class of the page give the blocks their look.

| Example | Card | Note |
|---|---|---|
| Cards and sliders | `VideoEditorBlocks` | Cards (content-card) and two sliders (cinema-slider-redactor, cinema-slider) with the texts of the pages |
| Expert | `VideoEditorBlocks` |  |
| Cards and sliders on phone | `VideoEditorBlocksPhone` |  |

## In code

```js
import { BecomeAnExpert } from "../components/video-editor-blocks";
```

```js
import { VideoEditorFeatures } from "../components/video-editor-blocks";
```

In `bundle.js`: `AVS4YOU.BecomeAnExpert`, `AVS4YOU.VideoEditorFeatures`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties of BecomeAnExpert

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `buttonId` |  |  |  |

### Properties of VideoEditorFeatures

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `transformationText` |  |  |  |
| `saveIconsAreSwapped` |  |  |  |

## Tokens

`orange-red`, `text-slate`, `font-sans`, `bp-tablet`, `bp-laptop`, `bp-1500`

## Where it is

On 3 pages: `avs-video-editor-unlimited.aspx`, `avs-video-editor-year.aspx`, `video-editing-software.aspx`.
