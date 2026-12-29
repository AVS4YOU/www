The frame of every page: banners, header, content, footer, cookie bar.

## Examples

Stories of `Client/stories/layout.stories.js`. The frame of every page: head, banner of the season (campaigns.js), header, footer, cookie message, exit pop-up. One story for each set of properties that pages give to it; the text of the story names these pages, found in the code. The analytics scripts are replaced with nothing: .storybook/stand-ins.mjs.

| Example | Card | Note |
|---|---|---|
| Base | `Layout` |  |
| Without header | `Layout` |  |
| Landing | `Layout` |  |
| Content only | `Layout` |  |
| Advent calendar | `Layout` |  |
| Phone | `LayoutPhone` |  |
| Landing on phone | `LayoutPhone` |  |

## In code

```js
import Layout from "../components/layout";
```

In `bundle.js`: `AVS4YOU.Layout`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `children` (required) | `node` |  |  |
| `installerAutoSelectIsDisabled` | `boolean` |  | true on pages where the visitor picks the installer explicitly (downloads.aspx) |
| `title` |  | `""` |  |
| `metaDescription` |  | `""` |  |
| `metaKeywords` |  | `""` |  |
| `getDevice` |  |  |  |
| `headerIsDisabled` |  |  |  |
| `plNewsIsDisabled` |  |  |  |
| `t` |  |  |  |
| `customBackgroundColor` |  |  |  |
| `isTransparentHeader` |  |  |  |
| `className` |  |  |  |
| `footerIsDisabled` |  |  |  |
| `isTinyFooter` |  |  |  |

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
