import React from "react";
import Text from "../src/components/text";
import tokens from "../src/styles/tokens";
import { onPhone } from "../.storybook/states";

export default {
  title: "Base/Text",
  component: Text,
  args: { children: "Avs4you — Ultimate multimedia editing family" },
  argTypes: {
    color: { control: "color" },
    fontSize: { control: "number" },
    fontWeight: { control: "select", options: [300, 400, 500, 600, 700, 800] },
    textTransform: { control: "select", options: ["none", "uppercase", "lowercase"] },
    align: { control: "select", options: ["left", "center", "right"] },
    display: { control: "select", options: [undefined, "inline"] },
    as: { control: "select", options: ["span", "p", "h1", "h2", "h3", "h5"] },
  },
};

export const Base = {};

export const PageTitle = {
  args: { as: "h1", fontSize: 68, fontWeight: 600, lineHeight: "65px", align: "center", color: tokens.textOnDark },
  render: (args, { t }) => <Text {...args}>{t("AVS Video Converter")}</Text>,
  globals: { backgrounds: { value: "dark" } },
};

export const BlockTitle = {
  args: { as: "h3", fontSize: 28, color: tokens.textBlack },
  render: (args, { t }) => <Text {...args}>{t("Work with all key formats and HD videos")}</Text>,
};

export const LongText = {
  render: (args, { t }) => <Text {...args}>{t("Purchasing AVS Video Editor 1 year subscription, you acquire full access to the program during 1 year")}</Text>,
};

export const LongTextOnPhone = { ...LongText, ...onPhone };

export const MenuTextWithArrow = {
  args: { arrow: true, arrowDeg: 225, arrowColor: tokens.textInk, fontSize: 14, fontWeight: 600, textTransform: "uppercase", as: "span" },
  render: (args, { t }) => <Text {...args}>{t("Video software")}</Text>,
};
