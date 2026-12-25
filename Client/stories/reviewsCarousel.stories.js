import React from "react";
import ReviewsCarousel from "../src/components/reviewsCarousel";
import { ReviewsSection as SlideshowMakerReviews } from "../src/screens/avs-slideshow-maker/reviewsSection";
import { onPhone } from "../.storybook/states";

// The component has no look without a page. reviewsSection is its other use
export default {
  title: "Carousels/Reviews carousel",
  component: ReviewsCarousel,
  parameters: { layout: "fullscreen" },
};

export const SlideshowMaker = { render: (args, { t }) => <SlideshowMakerReviews t={t} /> };

export const Phone = { ...SlideshowMaker, ...onPhone };
