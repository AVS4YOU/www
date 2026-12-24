import { fn } from "storybook/test";
import CookieMessage from "../src/components/cookie-message";
import { onPhone } from "../.storybook/states";

export default {
  title: "Page frame/Cookie message",
  component: CookieMessage,
  parameters: { outsideMain: true },
  args: { onAcceptClick: fn() },
};

export const Base = {};

export const Phone = { ...onPhone };
