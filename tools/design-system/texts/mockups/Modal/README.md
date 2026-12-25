A dialog centred over a half-transparent black overlay. Clicking the overlay closes it.

**No longer in the code.** The component `modal` was removed from the site in December 2026, because no page used it; the drawing and the rules stay for new work. What the site has: `InfoPopup`, `FormIsSent` and `ExitPopup`.

**Source.** The removed `Client/src/components/modal/index.js`: outer layer `position: fixed`, full size, `z-index 1`; overlay `rgba(0,0,0,.5)`; box default 250 x 300, padding `35px 15px`, white, **radius 3px**, shadow `0 20px 30px rgba(0,0,0,.2)`, `z-index 2`, centred with `margin 40px auto`. Width, height and position are passed in per use; the info and form popups pass a wider box.

**Consumer provides.** The open flag, a close handler, the content (heading, text, actions) and optional size overrides. Use `avs-modal--wide` (up to 560px) for forms.

**Rules.** One modal at a time. The close control (16px cross) sits top right; Escape and the overlay click both close. Trap focus inside and return it to the opener. The box is sentence case, heading 24/600.
