The centred title of a section with an optional description under it.

In the first version of this system: `Heading`.

The heading ladder of the site. Sizes are the values of the code; where Figma (DS-AVS4you text styles MAIN Desktop 64 / Tablet 48 / Mobile 32) differs, the site wins.

The headings of the site are `Text` with a size and a weight, or this component. The ladder:

| Role | Size / line / weight | Colour | Steps down |
|---|---|---|---|
| Hero H1 | 55 / 65 / 600 | `text-on-dark` | home page: 47 at 1370px, 34 at 1050px; landing pages: 48 at 1200px, 32 at 470px |
| Band title | 46 / normal / 600 | `text-ink` | 28 at 1050px, 22 at 470px |
| Section title | 32 / normal / 700, centred | inherits | 24 at 700px |
| Block title | 30 / normal / 600 | `text-black` | |
| Product title | 28 / normal / 700 | `text-black` | |
| Sub | 20 / normal / 600 | `text-ink` | |

**SectionTitle** (`components/sectionTitle`) is a centred column: title + optional description, `max-width: 700px`, `gap: 32px` (24px at 1200px and below), description 18/400 (14 at 700px).

**Rules.** Heading level follows the outline, not the size. The Hero H1 sits on a photo with the 40% scrim `overlay-hero`; the accent word ("AVS4YOU") may be `orange-soft`. All headings are sentence case except the nav and button labels.

## Examples

Stories of `Client/stories/sectionTitle.stories.js`.

| Example | Card | Note |
|---|---|---|
| Title only | `SectionTitle` |  |
| Narrow | `SectionTitle` |  |
| Translated | `SectionTitle` |  |
| Translated on phone | `SectionTitlePhone` |  |

## In code

```js
import { SectionTitle } from "../components/sectionTitle";
```

In `bundle.js`: `AVS4YOU.SectionTitle`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `title` (required) | `string` |  |  |
| `color` | `string` |  |  |
| `desc` | `string` |  |  |
| `maxWidth` | `string` |  |  |
| `className` | `string` |  |  |

## Tokens

`text-on-dark`, `font-size-14`, `font-size-18`, `font-size-24`, `font-size-32`, `font-weight-regular`, `font-weight-bold`, `bp-tablet-s`, `bp-laptop`

## Where it is

On 2 pages: `avs-video-maker.aspx`, `video-editing.aspx`.
