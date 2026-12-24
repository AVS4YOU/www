import React from "react";
import FeaturesCarousel from "../src/components/features-carousel";
import { FeaturesSectionCarousel } from "../src/screens/avs-slideshow-maker/featuresSection/featuresSectionCarousel";
import { MakeYourVideoSectionCarousel } from "../src/screens/avs-video-maker/makeYourVideoSection/makeYourVideoSectionCarousel";
import { onPhone } from "../.storybook/states";

// The component has no look without a page: its two uses, with the features and the styles of the page
export default {
  title: "Carousels/Features carousel",
  component: FeaturesCarousel,
  parameters: { layout: "fullscreen" },
};

export const SlideshowMaker = { render: (args, { t }) => <FeaturesSectionCarousel t={t} /> };

export const VideoMaker = { render: (args, { t }) => <MakeYourVideoSectionCarousel t={t} /> };

export const Phone = { ...SlideshowMaker, ...onPhone };
