import React from "react";
import BenefitsCarousel from "../src/components/benefits-carousel";
import Text from "../src/components/text";
import { onPhone } from "../.storybook/states";

// The cards of installed-pack.aspx; their look comes from the styles of the page
export default {
  title: "Carousels/Benefits carousel",
  component: BenefitsCarousel,
  parameters: { layout: "fullscreen" },
  decorators: [Story => <div className="installed-pack-page"><div className="body-company"><Story /></div></div>],
  args: { className: "benefitsCarousel", centerSlide: 3 },
  render: (args, { t }) => (
    <BenefitsCarousel {...args}>
      <div className="carouselItem export"><Text>{t("100% secure adfree virusfree")}</Text></div>
      <div className="carouselItem support"><Text>{t("5 professional multimedia programs in 1 package")}</Text></div>
      <div className="carouselItem unlimited"><Text>{t("Unlimited access to the program")}</Text></div>
      <div className="carouselItem noWatermark"><Text>{t("No watermark")}</Text></div>
      <div className="carouselItem free"><Text>{t("Free upgrades")}</Text></div>
      <div className="carouselItem cut"><Text>{t("Free technical support")}</Text></div>
    </BenefitsCarousel>
  ),
};

export const Base = {};

export const Infinite = { args: { infinity: true } };

export const Phone = { args: { infinity: true }, ...onPhone };
