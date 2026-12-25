import React from "react";
import ScrollUpButton from "../src/components/scroll-up-button";

export default {
  title: "Base/Scroll up button",
  component: ScrollUpButton,
  args: { className: "ScrollTopWrapper", ButtonClassName: "ScrollTopMain" },
  parameters: { layout: "fullscreen" },
  // The button scrolls to #__next, the root of the site
  render: args => <div id="__next" style={{ height: "250vh" }}><ScrollUpButton {...args} /></div>,
};

// Comes in the lower right corner when the visitor scrolls
export const Base = { play: () => window.scrollTo(0, 400) };
