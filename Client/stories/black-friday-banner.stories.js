import React from "react";
import { fn } from "storybook/test";
import BlackFridayBanner from "../src/components/promo-banners/black-friday-banner";

// Shown on the site while SHOW_BLACK_FRIDAY is on (src/components/promo-banners/campaigns.js). Phones do not get it
export default {
  title: "Campaigns/Black Friday banner",
  component: BlackFridayBanner,
  parameters: { layout: "fullscreen", outsideMain: true },
  args: { onWheelLoaded: fn() },
  render: (args, { t, pageContext }) => <BlackFridayBanner {...args} t={t} locale={pageContext.locale} />,
};

export const Base = {};
