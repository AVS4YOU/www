The cookie bar at the bottom of the window until the visitor agrees.

In the first version of this system: `CookieBanner`.

The cookie bar, fixed to the bottom of the viewport.

**Look.** `react-cookie-consent`, cookie `AVSUsersCookieMessages`, 365 days: `surface-header` bar, `7px 0` padding, text 14 white (12 at 600px), link `#009FFF` underlined, **I Agree** button `#676767`, white label, 36px high, square corners, 16px from the right.

**Consumer provides.** The consent text, the Privacy link and the accept action. The site offers accept only; add a decline control where law requires it.

**Rules.** `z-index: 999`, full width. The link `blue-sky` on the bar is 4.1:1: just under AA, kept as the site has it.

## Examples

Stories of `Client/stories/cookie-message.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `CookieMessage` |  |
| Phone | `CookieMessagePhone` |  |

## In code

```js
import CookieMessage from "../components/cookie-message";
```

In `bundle.js`: `AVS4YOU.CookieMessage`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `onAcceptClick` |  |  |  |

## Tokens

`blue-sky`, `control-neutral`, `surface-header`, `text-on-dark`, `font-sans`, `font-size-12`, `font-size-14`, `bp-phone-l`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
