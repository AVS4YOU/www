The white list under a menu item; on a phone it is a screen of its own.

## Examples

Stories of `Client/stories/menu-dropdown.stories.js`. On a wide screen a menu item shows it under the mouse (Navigation/Menu item); on a narrow one it slides in.

| Example | Card | Note |
|---|---|---|
| Open on phone | `MenuDropdown` |  |

## In code

```js
import MenuDropdown from "../components/menu-dropdown";
```

In `bundle.js`: `AVS4YOU.MenuDropdown`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `submenuOpen` | `boolean` | `false` | the menu of narrow screens: slid in from the right |
| `children` |  |  |  |

## Tokens

`surface-white`, `bp-tablet`, `shadow-dropdown`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
