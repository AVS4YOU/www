import { fn } from "storybook/test";
import InputCheckbox from "../src/components/input-checkbox";

export default {
  title: "Forms/Checkbox",
  component: InputCheckbox,
  args: { inputName: "checkbox", className: "formCheckbox", inputClassName: "", errorText: "you need agree with policy", onChange: fn() },
};

export const Base = {};

export const NotChecked = { args: { inputClassName: "error" } };
