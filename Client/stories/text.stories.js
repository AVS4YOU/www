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

// The sizes of the headings of the site, from the title of the main page to a small title
const HEADINGS = [
  { as: "h1", fontSize: 55, fontWeight: 600, text: "Ultimate multimedia editing family" },
  { as: "h2", fontSize: 46, fontWeight: 600, text: "Turn your ideas into exciting content" },
  { as: "h2", fontSize: 32, fontWeight: 700, text: "Frequently asked questions" },
  { as: "h3", fontSize: 30, fontWeight: 600, text: "Our customers say" },
  { as: "h3", fontSize: 28, fontWeight: 700, text: "AVS Video Converter" },
  { as: "h5", fontSize: 20, fontWeight: 600, text: "Convert all key video formats and file sizes" },
];

export const Headings = {
  render: (args, { t }) => HEADINGS.map(({ text, ...heading }) => <Text key={text} {...heading}>{t(text)}</Text>),
};

export const SmallTexts = {
  render: (args, { t }) => [18, 16, 14, 13].map(fontSize => <Text key={fontSize} fontSize={fontSize} color={tokens.textBody}>{t("Convert all key video formats and file sizes")}</Text>),
};
