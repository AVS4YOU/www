import React from "react";
import Testimonials from "../src/components/testimonials";
import { onPhone } from "../.storybook/states";

// In English in every language, as on the pages
export default {
  title: "Product page/Testimonials",
  component: Testimonials,
  parameters: { layout: "fullscreen" },
  decorators: [Story => <div className="youtube-video-editor"><Story /></div>],
};

export const Base = {};

export const Phone = { ...onPhone };
