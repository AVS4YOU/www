import React from "react";
import AdventBanner from "../src/components/promo-banners/advent-banner";
import { onPhone } from "../.storybook/states";

// Shown on the site while SHOW_ADVENT_BANNER is on (src/components/promo-banners/campaigns.js)
export default {
  title: "Campaigns/Advent banner",
  component: AdventBanner,
  parameters: { layout: "fullscreen", outsideMain: true },
  render: (args, { t }) => <AdventBanner t={t} />,
};

export const Base = {};

export const Phone = { ...onPhone };
