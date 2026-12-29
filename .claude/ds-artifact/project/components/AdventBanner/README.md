The promo bar above the header; the whole bar is one link to the Advent Calendar.

In the first version of this system: `AdventAnnounce`.

The promo announce bar above the header (Advent Calendar, special offers): `navy-promo` ground, 20/600 white copy with a `gold-promo` bold link phrase, and a promo Button.

**Look.** At least 64px high, background `#012A5A` with small dots and a picture at each side; text 20/26 600 white, link phrase 20/700 `#F4BE30`; the "Open calendar" button `#FE9235`, radius 6px, 14/600 uppercase, `8px 16px`.

**Consumer provides.** One sentence with one highlighted phrase and one button. Remove the bar when no promo runs. Its switch is `SHOW_ADVENT_BANNER` in `promo-banners/campaigns.js`.

**Rules.** Never more than one bar. It scrolls away with the page. The text is 16px at 1050px and below and 14px at 750px and below, where the button is hidden; at 600px the pictures and the first words go too, so the bar stays within two lines.

## Examples

Stories of `Client/stories/advent-banner.stories.js`. Shown on the site while SHOW_ADVENT_BANNER is on (src/components/promo-banners/campaigns.js).

| Example | Card | Note |
|---|---|---|
| Base | `AdventBanner` |  |
| Phone | `AdventBannerPhone` |  |

## In code

```js
import AdventBanner from "../components/promo-banners/advent-banner";
```

In `bundle.js`: `AVS4YOU.AdventBanner`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `t` (required) | `function` |  |  |

## Tokens

`brand-orange`, `navy-promo`, `gold-promo`, `grey-light`, `text-on-dark`, `font-sans`, `font-size-12`, `font-size-14`, `font-size-16`, `font-size-18`, `font-size-20`, `font-size-24`, `font-weight-regular`, `font-weight-semibold`, `font-weight-bold`, `bp-phone-l`, `bp-750`, `bp-tablet`, `radius-sm`, `radius-lg`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
