The globe with the list of languages in the header and in the burger menu.

The language control of the header: a globe-and-label button opens a white list of the other languages, each with a 16px flag. In the burger menu the current language is in the list too, marked with a tick.

**Look.** 11 languages (English, Français, Deutsch, Español, Italiano, 日本語, Polski, 한국어, Dansk, Nederland, Português), plus Chinese on two pages, `register.aspx` and `avs-video-editor.aspx`. Row `grid auto 1fr`, 16px flag, 8px gap, text 14px, 12px between rows. On screens up to 1050px the list moves into the burger drawer, the globe turns black and the selected row gets a tick instead of the flag.

**Consumer provides.** `locale`, `availableLocales` and the name of the current language; the links are made from the page context.

**Rules.** Show each language in its own name. The list uses the dropdown shadow and white ground of `Header`; hover turns the row `orange-soft`. The flags are the files of the group Flags.

## Examples

Stories of `Client/stories/language-selector.stories.js`.

| Example | Card | Note |
|---|---|---|
| Header | `LanguageSelector` |  |
| Header open | `LanguageSelector` | The list opens under the mouse |
| Phone | `LanguageSelectorPhone` | In the menu of a phone |
| Phone open | `LanguageSelectorPhone` |  |

## In code

```js
import LanguageSelector from "../components/language-selector";
```

In `bundle.js`: `AVS4YOU.LanguageSelector`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `className` |  |  |  |
| `menuItemText` |  |  |  |
| `locale` |  |  |  |

## Tokens

`surface-white`, `text-ink`, `font-size-14`, `bp-tablet`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
