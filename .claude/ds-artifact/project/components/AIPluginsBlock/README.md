A block about the AI plugins of a program with a link to the marketplace.

## Examples

Stories of `Client/stories/ai-plugins-block.stories.js`.

| Example | Card | Note |
|---|---|---|
| Split | `AIPluginsBlock` | AVS Video Converter: the text goes on after the label "New" |
| Wide | `AIPluginsBlock` | AVS Video Editor: two columns and a wide picture |
| One plugin | `AIPluginsBlock` | AVS Audio Converter: one plugin, without a list of features |
| Split on phone | `AIPluginsBlockPhone` |  |
| Wide on phone | `AIPluginsBlockPhone` |  |

## In code

```js
import AIPluginsBlock from "../components/ai-plugins-block";
```

In `bundle.js`: `AVS4YOU.AIPluginsBlock`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `id` | `string` |  |  |
| `layout` | `'split' \| 'wide'` | `'split'` |  |
| `newText` | `string` |  |  |
| `title` | `string` |  |  |
| `titleAs` | `string` | `'h3'` |  |
| `intro` | `node` |  |  |
| `introInline` | `boolean` | `false` |  |
| `features` | `arrayOf(shape({ title: string, text: string, }))` | `[]` |  |
| `featureAs` | `string` | `'h4'` |  |
| `note` | `string` |  |  |
| `imageName` | `string` |  |  |
| `imageAlt` | `string` |  |  |
| `marketplaceText` | `string` |  |  |
| `marketplaceHref` | `string` | `'https://avs4you.github.io/'` |  |
| `marketplaceId` | `string` |  |  |
| `marketplaceAsLink` | `boolean` | `false` |  |

## Tokens

`brand-blue`, `brand-blue-accent`, `brand-orange`, `text-black`, `text-body`, `text-muted`, `text-on-dark`, `border-card`, `font-sans`, `font-size-16`, `font-size-18`, `font-size-24`, `font-weight-regular`, `font-weight-semibold`, `font-weight-bold`, `bp-800`, `bp-tablet`, `bp-1300`, `bp-1500`, `radius-sm`

## Where it is

On 4 pages: `avs-audio-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-video-converter.aspx`, `avs-video-editor.aspx`.
