Every text of the site: size, weight and colour are properties, 18/500 text-ink without them.

Body copy. The default `Text` of the site is 18px, weight 500, colour `#333`; product descriptions and lists use `text-body` `#555`.

| Role | Properties | Size / weight | Colour |
|---|---|---|---|
| Body large | none | 18 / 500 | `text-ink` |
| Body, muted | `color={tokens.textBody}` | 18 / 500 | `text-body` |
| Small | `fontSize={14}` | 14 / 500 | `text-body`, `text-muted` |
| Caption | `fontSize={13}` | 13 / 500 | `text-body` |

**Bullet list**: 18/500 `text-body`, 20px left inset, a 5px round bullet in `brand-blue-link` placed 10px from the top, 10px between items. Used for feature lists beside every product. In the code it is the class `ListItem` inside `ContentRowItem`.

**Rules.** Line height is the font's `normal` (about 1.36). Keep a measure of about 45 characters beside a screenshot. `text-grey-s` (3.3:1 on white) is for names and metadata only.

## Examples

Stories of `Client/stories/text.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `Text` |  |
| Page title | `Text` |  |
| Block title | `Text` |  |
| Long text | `Text` |  |
| Menu text with arrow | `Text` |  |
| Headings | `Text` |  |
| Small texts | `Text` |  |
| Long text on phone | `TextPhone` |  |

## In code

```js
import Text from "../components/text";
```

In `bundle.js`: `AVS4YOU.Text`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `fontSize` | `number` |  |  |
| `color` | `string` |  |  |
| `fontWeight` | `number` |  |  |
| `textTransform` | `string` |  |  |
| `display` | `"inline"` |  |  |
| `lineHeight` | `string` |  |  |
| `align` | `"left" \| "center" \| "right"` |  |  |
| `arrow` | `boolean` | `false` |  |
| `arrowColor` | `string` |  |  |
| `as` |  | `"p"` |  |
| `arrowDeg` |  |  |  |
| `className` |  |  |  |
| `style` |  |  |  |
| `children` |  |  |  |

## Tokens

`text-ink`, `text-on-dark`, `font-sans`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
