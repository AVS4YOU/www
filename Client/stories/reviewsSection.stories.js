import React from "react";
import ReviewsSection from "../src/components/reviewsSection";
import { onPhone } from "../.storybook/states";

export default {
  title: "Carousels/Reviews section",
  component: ReviewsSection,
  parameters: { layout: "fullscreen" },
  render: (args, { t }) => <ReviewsSection {...args} t={t} />,
};

export const Dark = { args: { look: "dark" } };

export const Light = { args: { look: "light", heading: "Our customers say" } };

export const Card = { args: { look: "card" } };

export const DarkOnPhone = { ...Dark, ...onPhone };
