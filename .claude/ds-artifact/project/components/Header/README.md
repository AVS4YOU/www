The menu bar of every page, with its drop-down lists and the burger menu of narrow screens.

The site header: a 60px `surface-header` bar with the white logo at the left, uppercase 12/500 menu items in the middle (Video software, Audio software, Free software, Download, Buy now, Help center, Blog) and the language switcher at the right. A white dropdown opens under items that have children.

**Look.** `menu-wrapper`, `menu-item`, `menu-dropdown`, `dropdown-element`: bar height 60, grid `auto 1fr auto`, max width 1550, side padding 18, logo 69 x 40; item padding `0 20px` (`0 9px` at 1450px and below), text 12px (11 at 1255px, 9 at 1182px); hover fill `rgba(253,160,78,.986)`; dropdown white, `shadow-dropdown`, items 16/600 `#000` over a 14/500 `#666` description, 24px side padding, 20px between; item hover `orange-soft` + underline.

**Consumer provides.** `t`, `locale` and `availableLocales`; the menu itself is written in the component. Use `Logos/avs4you-logo-white.svg` on `surface-header`.

**Responsive.** At 1050px the menu items, language switcher and dropdown hide and the bar shows a burger button; the full-screen white drawer opens from it and items centre, 16/600 `#333`, 16px apart. `HeaderPhone` shows the bar, the drawer and each of its lists.

**Contrast.** White 12px on the orange hover is 2.0:1: the site's own hover; the underline of the active item is not used, so pair hover with the page title when accessibility matters.

## Examples

Stories of `Client/stories/header.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `Header` |  |
| Own color | `Header` |  |
| Tablet | `HeaderTablet` |  |
| Phone | `HeaderPhone` |  |
| Phone menu | `HeaderPhone` |  |
| Phone video software | `HeaderPhone` |  |
| Phone audio software | `HeaderPhone` |  |
| Phone free software | `HeaderPhone` |  |
| Phone help center | `HeaderPhone` |  |
| Phone languages | `HeaderPhone` |  |
| Long texts on phone | `HeaderPhone` |  |
| Long texts | `HeaderLaptop` | French has the longest texts of the menu. The locale of these two stories does not change |

## In code

```js
import Header from "../components/header";
```

In `bundle.js`: `AVS4YOU.Header`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `availableLocales` |  |  |  |
| `locale` |  |  |  |
| `t` |  |  |  |
| `isTransparentHeader` |  |  |  |
| `customBackgroundColor` |  |  |  |

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
