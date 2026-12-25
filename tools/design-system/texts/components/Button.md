was: Button
summary: The filled link that starts a download or a purchase; blue is the main action.

The call-to-action button of avs4you.com: a 5px-radius rectangle with an 18/500 label, uppercase on the main actions. Blue is the default and the only colour for **Download now**.

**Consumer provides.** A short label as `children`, `href` (or `onClick`), and the fill in `backgroundColor`. The label keeps the case it is written in: `textTransform="uppercase"` sets capitals, so write it in sentence case.

| Variant | Property | Fill | Hover | Use |
|---|---|---|---|---|
| Blue (default) | `backgroundColor="blue"` | `brand-blue` | `brand-blue-hover` | Download now, Buy now, the one primary action of a band |
| Orange | `backgroundColor="orange"` | `brand-orange` | `orange-hover` | Highlighted offer, coupon, promo pages |
| White | `backgroundColor="white"` | `surface-white` | `orange-hover` | Second action on a photo or dark band |
| Outline | `backgroundColor="none"` with `border` and `backgroundColorHover="none"` | transparent, 1px white border | none | Ghost action on dark bands |
| Without fill | `background={false}` | none | none | A text action such as "Learn more" |
| Small | `padding="10px 30px"` | as the fill | as the fill | Phones (550px and below), dense blocks |
| Second line | `secondaryText` | as the fill | as the fill | The Windows versions under "Download now" |

The button of the announce bar (`brand-orange`, radius 6, 14/600, padding `8px 16px`) is not this component: it is part of `AdventBanner`.

**Rules.**
- One blue Button per band. A second action is a `Link`, not a second filled button.
- Padding is `space-20` / `space-25`. In the hero of the landing pages the button stretches to the full width at 470px and below.
- Focus: the site has no focus style of its own. In new work use a 3px `blue-focus` outline, 2px offset.
- Disabled: the site has no disabled state. In new work use 50% opacity and no pointer events.

**Contrast.** White on `brand-blue` is 4.6:1. White on `brand-orange` is 2.2:1 and on `orange-hover` 1.9:1: the site's own pairs, kept; the 18px/500 uppercase label is the mitigation. Do not shrink the label on orange.

## Figma reference

DS-AVS4you draws the same button with padding 32 / 16, gap 10, radius 3, height 57 and fill #157BF2. The site values above win (radius 5, #1373E2). Details in `figma-diff.md`.

Mobile (Figma Buttons_Mobile): width 272, height 50, padding 32 / 14, gap 10, radius 3, caps 16.
