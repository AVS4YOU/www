import React from "react";
import PropTypes from "prop-types";

// Gartner's widget server (datainsights-cdn.dm.aws.gartner.com) no longer resolves in DNS, so every
// carousel of these widgets is hidden. Set to true to show them again.
export const SHOW_GARTNER_REVIEWS = false;

// One customer review from Gartner, shown by Gartner's own widget page in an iframe. The other
// attributes of the iframe (size, style, scrolling) come from the block that shows it.
const GartnerSnippet = ({ snippetId, title, ...iframeProps }) => (
  <iframe
    title={title}
    id={`gdm-vp-snippet-quotations_${snippetId}`}
    src={`https://datainsights-cdn.dm.aws.gartner.com/vp/snippet/${snippetId}`}
    {...iframeProps}
  />
);

GartnerSnippet.propTypes = {
  snippetId: PropTypes.string.isRequired,
  title: PropTypes.string,
};

export default GartnerSnippet;
