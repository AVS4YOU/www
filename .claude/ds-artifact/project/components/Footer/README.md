The dark footer with columns of links, the social icons and the copyright line; the landing pages have a tiny one.

The footer: `surface-header`, inner width 1210px, four link columns (Windows software, Partnership, Help center, Company), a logo and "Follow Us" block with four 24px social icons (Facebook, YouTube, X, Pinterest) and a copyright line. The logo is `Logos/avs4you-logo-white.svg`, the social icons are the group Social.

**Look.** Columns 20% wide, headings 14/600 uppercase white with 40px above and 25px below, links 14/500 white 12px apart (underline on hover), copyright 14/500 `#8E999F`, padding 20, text centred.

**Consumer provides.** `t`; the columns are written in the component and the year comes from the clock ("Ascensio System SIA 2026 All rights reserved").

**Responsive.** At 1050px columns collapse to an accordion: heading rows separated by a 1px `border-on-dark` line, a 10px chevron that rotates 225°.

**Contrast.** `text-on-dark-muted` on `surface-header` is 4.0:1: the site's own colour, kept for the legal line only.

## Examples

Stories of `Client/stories/footer.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `Footer` |  |
| Tiny | `Footer` | The footer of the landing pages |
| Tiny without line | `Footer` |  |
| Phone | `FooterPhone` |  |
| Tiny on phone | `FooterPhone` |  |

## In code

```js
import Footer from "../components/footer";
```

In `bundle.js`: `AVS4YOU.Footer`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `locale` |  |  |  |

## Tokens

`surface-header`, `text-muted`, `text-on-dark`, `text-on-dark-soft`, `text-on-dark-muted`, `font-sans`, `font-size-11`, `font-size-14`, `font-weight-regular`, `bp-tablet`, `container-footer`

## Where it is

On 57 pages: `404`, `about-us.aspx`, `affiliates.aspx`, `audio-editor.aspx`, `avs-audio-editor.aspx`, `avs-editor.aspx`, `avs-free-audio-converter.aspx`, `avs-free-disc-creator.aspx`, `avs-free-document-converter.aspx`, `avs-free-image-converter.aspx`, `avs-free-media-player.aspx`, `avs-free-photo-editor.aspx` and 45 more.
