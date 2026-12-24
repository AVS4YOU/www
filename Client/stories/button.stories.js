import React from "react";
import { fn } from "storybook/test";
import Button from "../src/components/button";

export default {
  title: "Components/Button",
  component: Button,
  args: {
    children: "Button text",
    backgroundColor: "blue",
    color: "#ffffff",
    background: true,
    padding: "20px 25px",
    href: "https://avs4you.com",
  },
  argTypes: {
    backgroundColor: { control: "select", options: ["blue", "orange", "white", "none"] },
    color: { control: "color" },
  },
};

export const Base = { name: "base" };

export const Emoji = {
  name: "emoji",
  args: {
    children: <span role="img" aria-label="so cool">😀 😎 👍 💯</span>,
    href: undefined,
    onClick: fn(),
  },
  argTypes: { children: { control: false } },
};
