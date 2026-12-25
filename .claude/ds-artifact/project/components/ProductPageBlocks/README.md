The blocks of a program page: header, links, version, download, specification.

## Examples

Stories of `Client/stories/product-page-blocks.stories.js`. The blocks of a program page, on the example of AVS Video Converter. ProductPagesWrapper gives them their look.

| Example | Card | Note |
|---|---|---|
| Header | `ProductPageBlocks` |  |
| Links under header | `ProductPageBlocks` |  |
| Trustpilot | `ProductPageBlocks` |  |
| File info | `ProductPageBlocks` |  |
| Download button | `ProductPageBlocks` |  |
| Specification | `ProductPageBlocks` |  |
| Header in phone browser | `ProductPageBlocksPhone` |  |
| File info on phone | `ProductPageBlocksPhone` |  |
| Specification on phone | `ProductPageBlocksPhone` |  |

## In code

```js
import { DownloadInfo } from "../components/product-page-blocks";
```

```js
import { ProductDownloadButton } from "../components/product-page-blocks";
```

```js
import { ProductHeader } from "../components/product-page-blocks";
```

```js
import { ScrollLinks } from "../components/product-page-blocks";
```

```js
import { TechnicalSpecification } from "../components/product-page-blocks";
```

```js
import { TrustpilotButton } from "../components/product-page-blocks";
```

```js
import ProductPagesWrapper from "../components/product-pages-wrapper";
```

In `bundle.js`: `AVS4YOU.DownloadInfo`, `AVS4YOU.ProductDownloadButton`, `AVS4YOU.ProductHeader`, `AVS4YOU.ScrollLinks`, `AVS4YOU.TechnicalSpecification`, `AVS4YOU.TrustpilotButton`, `AVS4YOU.ProductPagesWrapper`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties of DownloadInfo

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `size` |  |  |  |
| `version` |  |  |  |
| `platforms` |  | `"Windows 11, 10, 8.1, 8, 7"` |  |
| `xpLink` |  |  |  |

### Properties of ProductDownloadButton

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `id` |  |  |  |
| `href` |  |  |  |
| `licenseId` |  |  |  |

### Properties of ProductHeader

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `flag` |  |  |  |
| `title` |  |  |  |
| `description` |  |  |  |
| `descriptionAs` |  | `"h5"` |  |
| `backgroundImage` |  |  |  |
| `image` |  |  |  |
| `imageStyle` |  | `{maxWidth: "1564px"}` |  |
| `mobileImageStyle` |  | `{maxWidth: "1564px"}` |  |
| `downloadHref` |  |  |  |
| `downloadId` |  |  |  |
| `windows` |  | `"Windows 11/10/8/7"` |  |

### Properties of ScrollLinks

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `page` |  |  |  |
| `reviewsDuration` |  | `600` |  |

### Properties of TechnicalSpecification

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `minimum` |  |  |  |
| `recommended` |  |  |  |
| `headingAs` |  |  |  |
| `style` |  |  |  |
| `noteMark` |  | `"*"` |  |
| `warningEnd` |  |  |  |

### Properties of TrustpilotButton

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `id` |  |  |  |

### Properties of ProductPagesWrapper

| Property | Type | Default | Note |
|---|---|---|---|
| `children` |  |  |  |

## Tokens

`blue-label`, `surface-white`, `text-black`, `text-muted`, `text-on-dark`, `border-control`, `font-size-14`, `font-size-16`, `font-size-18`, `font-size-24`, `font-size-32`, `font-size-34`, `font-size-48`, `font-weight-semibold`, `bp-750`, `bp-1024`, `container-hero-copy`, `radius-md`, `radius-15`

## Where it is

On 20 pages: `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx` and 8 more.
