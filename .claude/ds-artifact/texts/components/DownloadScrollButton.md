was: DownloadButton
summary: The Download now button with the licence line under it; a phone gets a coupon button instead.

The Download now button with its licence sentence, as `DownloadScrollButton` draws it.

**Look.** `Button` blue, padding `16px 40px` (`10px 30px` at 550px and below), uppercase label; under it, centred 13px text `#110C0C` "By clicking the Download button you agree to our End User License Agreement" with the last words as a `Link`.

**Consumer provides.** `href` of the installer, the label (default "download now"), and the EULA link.

**Behaviour.** On touch devices the site swaps the button for "Get $5 coupon code" that scrolls to the form; keep that swap in code, not in the look. The look is a `Button` with the same padding.

**Rules.** Keep the licence line: it carries the legal consent for the click. It is 13px (`caption`) and centred, 10px under the button.
