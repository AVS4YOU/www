import React from "react";
import { fn } from "storybook/test";
import BurgerButton from "../src/components/burger-button";
import tokens from "../src/styles/tokens";
import { onPhone } from "../.storybook/states";

export default {
  title: "Navigation/Burger button",
  component: BurgerButton,
  parameters: { outsideMain: true },
  args: { func: fn() },
  decorators: [Story => <div style={{ background: tokens.surfaceHeader, height: 60, position: "relative" }}><Story /></div>],
};

export const Base = { ...onPhone };
