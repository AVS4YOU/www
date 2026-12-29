import React from "react";

// The blocks with reviews ask for it. The value of the site stays the one that counts
export { SHOW_GARTNER_REVIEWS } from "../../../Client/src/components/gartner-snippet/index.js";

const size = value => (typeof value === "number" || /^\d+$/.test(value) ? `${value}px` : value);

// A review on a page of Gartner, shown on the site in an <iframe>. A preview has no frames and no network, so here it is
// an element of its own name: lib/bundle.mjs gives it the styles that the site writes for iframe.
export default ({ height, width, style, className }) => (
  <gartner-snippet class={className} style={{ "--ds-width": size(width), "--ds-height": size(height), ...style }}>A review from Gartner (stand-in)</gartner-snippet>
);
