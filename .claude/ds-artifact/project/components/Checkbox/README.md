The 12px box with an orange tick; the text next to it belongs to the form.

A 12px square box with a 1px `border-control` frame, 1px radius and an orange tick (`orange-check`, 2px stroke) when checked.

The site hides the real input and draws the box with pseudo-elements.

**Consumer provides.** A visible label ("I agree to the Privacy policy") next to the box; the label is 14/500 `text-body`, 10px from the box.

**States.** Rest, checked (`orange-check` tick), error (`danger`): the text of `errorText` appears, the box itself keeps `border-control`. The site has no focus style; in new work use a 3px `blue-focus` outline.

**Rules.** The box is small by design; make the whole label the click target. The input of the site is `visibility: hidden`, so the keyboard does not reach it: in new work keep the native input focusable and operable by keyboard.

## Examples

Stories of `Client/stories/input-checkbox.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `Checkbox` |  |
| Checked | `Checkbox` |  |
| Not checked | `Checkbox` | The form was sent without the tick |

## In code

```js
import Checkbox from "../components/input-checkbox";
```

In `bundle.js`: `AVS4YOU.Checkbox`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `className` |  |  |  |
| `onChange` |  |  |  |
| `inputName` |  |  |  |
| `errorText` |  |  |  |
| `inputClassName` |  |  |  |

## Tokens

`orange-check`, `danger`, `border-control`, `radius-xs`

## Where it is

On 16 pages: `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx`, `avs-free-registry-cleaner.aspx`, `avs-free-video-converter.aspx`, `avs-video-editor.aspx`, `avs-video-remaker-giveaway.aspx` and 4 more.
