import React from "react";
import PowerSectionBase from "../src/components/power-section";
import { PowerSection as SlideshowMakerSection } from "../src/screens/avs-slideshow-maker/powerSection";
import { PowerSection as VideoMakerSection } from "../src/screens/avs-video-maker/powerSection";
import { onPhone } from "../.storybook/states";

// The component has no look without a page: its two uses, with the pictures and the styles of the page
export default {
  title: "Carousels/Power section",
  component: PowerSectionBase,
  parameters: { layout: "fullscreen" },
};

export const SlideshowMaker = { render: (args, { t }) => <SlideshowMakerSection t={t} /> };

export const VideoMaker = { render: (args, { t }) => <VideoMakerSection t={t} /> };

export const Phone = { ...VideoMaker, ...onPhone };
