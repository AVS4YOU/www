import React from "react";

// The title and the meta tags of a page have no place in a preview, and its scripts must not run. The styles stay.
export default ({ children }) => React.Children.toArray(children).filter(child => child.type === "style");
