The seven sections of the page video-editing.aspx, from the hero to Get started.

In the first version of this system: `TrustBand`.

The dark Trust band: the rating line with stars, a headline with the number of users, their photos and a slider of reviews.

**Trust.** `surface-header` ground, inner max 1162px, padding `112px 0` (80 at 800px, `48px 16px 68px` at 700px), gaps 16/24; title 24/700 (20 at 1050px, 16 at 700px) white with the number in `brand-orange`, review line 18 (16 at 700px), then a slider of Gartner reviews. The award badges are not in this section: they are on the home page (`PageMain`) on white, badge caption 14/400.

**Hero.** H1 64/600 white (48 at 1200px, 32 at 470px), a lead, a list with ticks and a blue button that stretches at 470px and below.

**Consumer provides.** Nothing: the texts are in the components, in English in every language. Copy the look, not the component.

**Rules.** White text only. Never two dark bands in a row.

## Examples

Stories of `Client/stories/video-editing-blocks.stories.js`. The sections of the page video-editing.aspx, in its order. Their texts are in English in every language.

| Example | Card | Note |
|---|---|---|
| Hero | `VideoEditingSections` |  |
| Trust | `VideoEditingSections` |  |
| Features | `VideoEditingSections` |  |
| How to make video | `VideoEditingSections` |  |
| Creators | `VideoEditingSections` |  |
| Specifications | `VideoEditingSections` |  |
| Get started | `VideoEditingSections` |  |
| Hero on phone | `VideoEditingSectionsPhone` |  |
| Trust on phone | `VideoEditingSectionsPhone` |  |

## In code

```js
import { CreatorsSection } from "../components/creatorsSection";
```

```js
import { FeaturesSection } from "../components/featuresSection";
```

```js
import { GetStartedSection } from "../components/getStartedSection";
```

```js
import { HeroSection } from "../components/heroSection";
```

```js
import { MakeVideoSection } from "../components/makeVideoSection";
```

```js
import { SpecsSection } from "../components/specsSection";
```

```js
import { TrustSection } from "../components/trustSection";
```

In `bundle.js`: `AVS4YOU.CreatorsSection`, `AVS4YOU.FeaturesSection`, `AVS4YOU.GetStartedSection`, `AVS4YOU.HeroSection`, `AVS4YOU.MakeVideoSection`, `AVS4YOU.SpecsSection`, `AVS4YOU.TrustSection`, inside `AVS4YOU.Site`, which gives the texts and the page context.

## Tokens

`brand-blue-accent`, `brand-orange`, `control-dot`, `surface-white`, `surface-header`, `surface-grey-xs`, `overlay-hero`, `text-black`, `text-muted`, `text-on-dark`, `font-size-11`, `font-size-14`, `font-size-16`, `font-size-18`, `font-size-20`, `font-size-24`, `font-size-32`, `font-size-48`, `font-weight-regular`, `font-weight-semibold`, `font-weight-bold`, `bp-400`, `bp-phone`, `bp-500`, `bp-phone-l`, `bp-tablet-s`, `bp-800`, `bp-tablet`, `bp-laptop`, `bp-desktop`, `bp-1500`, `radius-sm`

## Where it is

On 1 page: `video-editing.aspx`.
