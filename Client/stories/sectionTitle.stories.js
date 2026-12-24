import React from "react";
import { SectionTitle } from "../src/components/sectionTitle";
import tokens from "../src/styles/tokens";
import { onPhone } from "../.storybook/states";

export default {
  title: "Base/Section title",
  component: SectionTitle,
  argTypes: { color: { control: "color" } },
};

export const TitleOnly = { args: { title: "Video Maker for All Creators", color: tokens.textBlack } };

export const Narrow = {
  args: {
    title: "Make Your Video Shine",
    desc: "Add some flair to the footage with 3D captions, themed stickers, a rich library of effects and transitions.",
    maxWidth: "456px",
    color: tokens.textBlack,
  },
};

export const Translated = {
  args: { color: tokens.textBlack },
  render: (args, { t }) => (
    <SectionTitle
      {...args}
      title={t("Share your story the way you like")}
      desc={t("Save the ready video project onto your computer hard disk drive, upload it to modern gadgets, share online on popular web hostings or replenish your video collection with a new DVD/Blu-ray disc")}
    />
  ),
};

export const TranslatedOnPhone = { ...Translated, ...onPhone };
