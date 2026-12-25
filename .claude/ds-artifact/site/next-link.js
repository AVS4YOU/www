import React from "react";

// next/link needs the router of Next. Here a link is only drawn: site/runtime.js stops the click.
export default function Link({ prefetch, replace, scroll, shallow, locale, passHref, legacyBehavior, ...rest }) {
  return <a {...rest} />;
}
