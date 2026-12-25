import { fn } from "storybook/test";
import InfoPopup from "../src/components/info-popup";
import { onPhone } from "../.storybook/states";

export default {
  title: "Base/Info popup",
  component: InfoPopup,
  args: { closePopupFunction: fn(), InfoPopupHidden: false },
};

export const Shown = {};

export const ShownOnPhone = { ...Shown, ...onPhone };
