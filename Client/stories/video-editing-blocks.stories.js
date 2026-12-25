import React from "react";
import { CreatorsSection } from "../src/components/creatorsSection";
import { FeaturesSection } from "../src/components/featuresSection";
import { GetStartedSection } from "../src/components/getStartedSection";
import { HeroSection } from "../src/components/heroSection";
import { MakeVideoSection } from "../src/components/makeVideoSection";
import { SpecsSection } from "../src/components/specsSection";
import { TrustSection } from "../src/components/trustSection";
import { onPhone } from "../.storybook/states";

// The sections of the page video-editing.aspx, in its order. Their texts are in English in every language
export default {
  title: "Product page/Video editing sections",
  parameters: { layout: "fullscreen" },
};

export const Hero = { render: () => <HeroSection /> };

export const HeroOnPhone = { ...Hero, ...onPhone };

export const Trust = { render: () => <TrustSection /> };

export const TrustOnPhone = { ...Trust, ...onPhone };

export const Features = { render: () => <FeaturesSection /> };

export const HowToMakeVideo = { render: () => <MakeVideoSection /> };

export const Creators = { render: () => <CreatorsSection /> };

export const Specifications = { render: () => <SpecsSection /> };

export const GetStarted = { render: () => <GetStartedSection /> };
