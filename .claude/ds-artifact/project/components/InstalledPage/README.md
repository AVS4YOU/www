The blocks of the pages that a program opens after its installation.

## Examples

Stories of `Client/stories/installed-page.stories.js`. The parts of the pages a program opens after it is installed, on the example of installed-video-converter.aspx. Their styles need the class of the page. The frame itself, InstalledPage, is a Layout without the header.

| Example | Card | Note |
|---|---|---|
| Header | `InstalledPage` |  |
| Benefits | `InstalledPage` |  |
| Gifts | `InstalledPage` |  |
| Resources | `InstalledPage` |  |
| Header on phone | `InstalledPagePhone` |  |
| Gifts on phone | `InstalledPagePhone` |  |

## In code

```js
import { GiftProgram } from "../components/installed-page";
```

```js
import { GiftPrograms } from "../components/installed-page";
```

```js
import { HelpfulResources } from "../components/installed-page";
```

```js
import { InstalledBenefits } from "../components/installed-page";
```

```js
import { InstalledHeader } from "../components/installed-page";
```

In `bundle.js`: `AVS4YOU.GiftProgram`, `AVS4YOU.GiftPrograms`, `AVS4YOU.HelpfulResources`, `AVS4YOU.InstalledBenefits`, `AVS4YOU.InstalledHeader`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties of GiftProgram

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `id` |  |  |  |
| `href` |  |  |  |
| `style` |  |  |  |
| `title` |  |  |  |
| `description` |  |  |  |

### Properties of GiftPrograms

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `children` |  |  |  |

### Properties of HelpfulResources

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `name` |  |  |  |
| `tipsId` |  | ``tips_installed-${name}`` |  |
| `knowledgeHref` |  |  |  |
| `tipsHref` |  |  |  |
| `supportHref` |  |  |  |

### Properties of InstalledBenefits

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `benefits` |  |  |  |

### Properties of InstalledHeader

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `name` |  |  |  |
| `hrefUnlim` |  |  |  |
| `backgroundImage` |  |  |  |
| `logoLinkId` |  |  |  |
| `logoId` |  |  |  |
| `isLogoFirst` |  |  |  |
| `heading` |  |  |  |
| `program` |  |  |  |
| `subtitle` |  |  |  |
| `subtitleAs` |  | `"h3"` |  |
| `subtitleStyle` |  |  |  |
| `isBuyLinkSmall` |  |  |  |

## Tokens

`blue-cyan`, `text-ink`, `text-on-dark`, `font-size-17`, `font-size-22`, `font-weight-regular`, `radius-md`

## Where it is

On 6 pages: `installed-audio-converter.aspx`, `installed-audio-editor.aspx`, `installed-pack.aspx`, `installed-video-converter.aspx`, `installed-video-editor.aspx`, `installed-video-remaker.aspx`.
