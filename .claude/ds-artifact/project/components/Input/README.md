A text field with a label that moves onto its border when the field has the focus or a value.

The text field of the support, giveaway and coupon forms. The label sits inside the field and floats to the border on focus or when filled.

**Look.** `max-width: 720px`, `padding: 12px 16px`, radius 5px, 14/500 text `#333`, placeholder/label `#666`; focus border `#2A9EE5` and label `#1296E6` 11px; error `#FF0C3E`.

**Consumer provides.** `inputLabel`, `inputName`, `value` with its handlers, and an optional `errorText`. The form chooses the state in `inputClassName`: `focus`, `error` or both; the error text is always written next to the field, never only as a colour.

| State | Border | Label |
|---|---|---|
| Rest | set by the form, `border-control` | `text-muted` 14/500, inside |
| Focus | `blue-focus` | `blue-label` 11/500 on the border, white chip |
| Filled | the same as Focus: the form leaves the class on a field with a value | 11/500, on the border |
| Error | `danger` | `danger` |

**Rules.** Fields stack with 30px above and 20px below (`space-30`, `space-20`). `border-control` on white is 1.8:1 and `blue-label` 3.2:1: the site's own values, kept; the floating label carries the meaning.

## Figma reference

DS-AVS4you: field 348 x 42, padding 10, radius 3, #ccc border, 24px between fields; states Normal, Hover, Active, Filled, Error, Disabled. The site values above win. Details in `figma-diff.md`.

## Examples

Stories of `Client/stories/input.stories.js`.

| Example | Card | Note |
|---|---|---|
| Empty | `Input` |  |
| Filled | `Input` |  |
| Empty error | `Input` |  |
| Wrong address | `Input` |  |
| Text area | `Input` |  |

## In code

```js
import Input from "../components/input";
```

In `bundle.js`: `AVS4YOU.Input`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `regexp` |  | `""` |  |
| `className` |  |  |  |
| `as` |  |  |  |
| `inputLabel` |  |  |  |
| `onKeyPress` |  |  |  |
| `onChange` |  |  |  |
| `onFocus` |  |  |  |
| `onBlur` |  |  |  |
| `inputName` |  |  |  |
| `value` |  |  |  |
| `errorText` |  |  |  |
| `required` |  |  |  |
| `inputClassName` |  |  |  |
| `placeholder` |  |  |  |

## Tokens

`blue-focus`, `blue-label`, `danger`, `surface-white`, `text-ink`, `text-muted`, `font-sans`, `font-size-11`, `font-size-14`, `font-weight-medium`, `radius-md`

## Where it is

On 19 pages: `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx`, `avs-video-editor.aspx`, `avs-video-remaker-giveaway.aspx` and 7 more.
