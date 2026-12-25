was: CategorySelector
summary: Pill tabs that switch the content under them: Video and Audio on the main page.

A pill-shaped segmented control that switches the product list between categories (Video / Audio; the first version of the home page had Image too).

The buttons are `category-selector-component`. **Look:** track `#EEEEEE`, 60px radius, 3px padding; options 18/500 with `line-height: 47px`, side padding 50px; the selected option is `#FE9235` with white text; hover underlines.

**Consumer provides.** 2–4 short labels in `buttonNames` and one child for each; `disableArrows` hides the arrows at the sides. The buttons are `<div>` on the site; in new work use `<button aria-pressed>`.

**Rules.** The track is centred above the content it switches. At 1024px and below hover has no underline. Selected white on `brand-orange` is 2.2:1: the site's own pair, kept; the pill shape and weight carry the state too. On the main page the side padding drops to 24px on narrow screens, with an icon before the label.
