The offer of a subscription on the video editor pages: price, term, Buy now.

## Examples

Stories of `Client/stories/video-editor-subscription.stories.js`. The whole page of one subscription: avs-video-editor-year.aspx, avs-video-editor-unlimited.aspx.

| Example | Card | Note |
|---|---|---|
| Year | `VideoEditorSubscription` |  |
| Year on phone | `VideoEditorSubscriptionPhone` |  |

## In code

```js
import VideoEditorSubscription from "../components/video-editor-subscription";
```

In `bundle.js`: `AVS4YOU.VideoEditorSubscription`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `name` |  |  |  |
| `title` |  |  |  |
| `metaDescription` |  |  |  |
| `license` |  |  |  |
| `price` |  |  |  |
| `buyHref` |  |  |  |
| `transformationText` |  |  |  |
| `children` |  |  |  |

## Tokens

`text-slate`, `font-sans`, `bp-1500`

## Where it is

On 2 pages: `avs-video-editor-unlimited.aspx`, `avs-video-editor-year.aspx`.
