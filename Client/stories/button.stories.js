import React from "react";
import { fn } from "storybook/test";
import Button from "../src/components/button";
import tokens from "../src/styles/tokens";

const withText = key => ({ render: (args, { t }) => <Button {...args}>{t(key)}</Button> });

export default {
  title: "Base/Button",
  component: Button,
  args: { backgroundColor: "blue", href: "https://avs4you.com" },
  argTypes: {
    backgroundColor: { control: "select", options: ["blue", "orange", "white", "none"] },
    color: { control: "color" },
  },
};

export const Blue = { ...withText("Download now"), args: { fontSize: 18, padding: "9px 35px" } };

export const Orange = { ...withText("Buy now"), args: { backgroundColor: "orange" } };

// On a photo or a dark band
export const White = {
  ...withText("Learn more"),
  args: { backgroundColor: "white", color: tokens.textInk },
  globals: { backgrounds: { value: "dark" } },
};

export const WithSecondLine = {
  ...withText("download now"),
  args: { backgroundColor: "orange", padding: "12px 37px", textTransform: "uppercase", secondaryText: "Windows 11/10/8/7" },
};

// For a dark background
export const Bordered = {
  ...withText("Download now"),
  args: { backgroundColor: "none", backgroundColorHover: "none", color: "white", border: "1px solid #ffffff", padding: "18px 25px", fontSize: 16 },
  globals: { backgrounds: { value: "dark" } },
};

export const WithoutFill = { ...withText("Learn more"), args: { background: false, color: tokens.textInk } };

// The button that sends a form is an <a> without an address
export const SendsForm = {
  ...withText("Send your request"),
  args: { href: undefined, onClick: fn(), tabIndex: "0", padding: "13px 24px", fontSize: 14, textTransform: "uppercase" },
};

export const Emoji = {
  args: {
    children: <span role="img" aria-label="so cool">😀 😎 👍 💯</span>,
    href: undefined,
    onClick: fn(),
  },
  argTypes: { children: { control: false } },
};
