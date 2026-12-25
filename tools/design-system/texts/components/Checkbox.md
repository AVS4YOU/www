was: Checkbox
summary: The 12px box with an orange tick; the text next to it belongs to the form.

A 12px square box with a 1px `border-control` frame, 1px radius and an orange tick (`orange-check`, 2px stroke) when checked.

The site hides the real input and draws the box with pseudo-elements.

**Consumer provides.** A visible label ("I agree to the Privacy policy") next to the box; the label is 14/500 `text-body`, 10px from the box.

**States.** Rest, checked (`orange-check` tick), error (`danger`): the text of `errorText` appears, the box itself keeps `border-control`. The site has no focus style; in new work use a 3px `blue-focus` outline.

**Rules.** The box is small by design; make the whole label the click target. The input of the site is `visibility: hidden`, so the keyboard does not reach it: in new work keep the native input focusable and operable by keyboard.
