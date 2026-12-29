The bar that holds the logo, the menu and the language selector.

## Examples

Stories of `Client/stories/menu-wrapper.stories.js`. The frame of the header: logo, menu items, language selector. With all its items: Page frame/Header.

| Example | Card | Note |
|---|---|---|
| Base | `MenuWrapper` |  |
| Phone | `MenuWrapperPhone` |  |

## In code

```js
import MenuWrapper from "../components/menu-wrapper";
```

In `bundle.js`: `AVS4YOU.MenuWrapper`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `isTransparentHeader` |  |  |  |
| `customBackgroundColor` |  |  |  |
| `children` |  |  |  |
| `availableLocales` |  |  |  |
| `locale` |  |  |  |
| `isMobile` |  |  |  |
| `t` |  |  |  |

## Tokens

`surface-white`, `surface-header`, `text-ink`, `font-size-16`, `font-size-46`, `bp-tablet`, `container-menu`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
