import React from "react";
import { userEvent } from "storybook/test";
import HalloweenSideBanner from "../src/components/halloween-side-banner";
import { halloweenBannerLinks } from "../src/components/promo-banners/campaigns";

// Shown on the site while SHOW_HALLOWEEN_SIDE_BANNER is on (src/components/promo-banners/campaigns.js), on wide screens only
export default {
  title: "Campaigns/Halloween side banner",
  component: HalloweenSideBanner,
  parameters: { layout: "fullscreen", outsideMain: true },
  render: (args, { t, pageContext }) => (
    <HalloweenSideBanner t={t} locale={pageContext.locale} href={halloweenBannerLinks[pageContext.locale] || halloweenBannerLinks.en} />
  ),
};

export const Closed = {};

export const Open = { play: ({ canvasElement }) => userEvent.click(canvasElement.querySelector(".hsb-tab")) };
