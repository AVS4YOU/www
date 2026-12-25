was: ArrowButton
summary: The round arrow of a slider: left, right, and grey on the last slide.

Icon-only controls: slider arrows (`slider_arrow_left` / `slider_arrow_right`, 42px circle), popup close (`slider_close`, `close-popup`) and the scroll-up button.

The other round controls of the site are `ScrollUpButton` and the crosses of `InfoPopup`, `ExitPopup` and the banners. The files are in the group Icons.

**Consumer provides.** `dir="left"` or `dir="right"`; react-slick gives the click handler and the class. A round control made by hand is a `<button>` with an `aria-label` ("Previous", "Next", "Close", "Back to top"); the icon is an `<img>` (the files are two-ink, `<img>` cannot recolour them).

**Rules.** The round targets are 42px; keep 42px for touch. Focus: 3px `blue-focus` outline in new work, the site has none. The scroll-up circle is a 40px 40% black disc with the white arrow, shown only after the first screen.

## Figma reference

DS-AVS4you names two sizes, 30px and 45px, each plain, white-border or orange-border (#FE9235), with arrow left, right or down, and a 30px close button (normal and hover). Details in `figma-diff.md`.
