import React from "react";
import { fn } from "storybook/test";
import Input from "../src/components/input";

export default {
  title: "Forms/Input",
  component: Input,
  // The forms keep the value and choose the class
  args: { inputName: "email", value: "", required: true, className: "formInput", inputClassName: "", onChange: fn(), onFocus: fn(), onBlur: fn(), onKeyPress: fn() },
  render: (args, { t }) => <Input inputLabel={t("Email address")} {...args} />,
};

export const Empty = {};

export const Filled = { args: { value: "name@example.com", inputClassName: "focus" } };

export const EmptyError = { args: { inputClassName: "error", errorText: "email is empty" } };

export const WrongAddress = { args: { value: "name@", inputClassName: "focus error", errorText: "email is incorrect" } };

export const TextArea = {
  args: { as: "textarea", inputName: "comment", inputLabel: "", required: false, className: "formInput textArea" },
  render: (args, { t }) => <Input placeholder={t("Give us a brief description of your specific needs")} {...args} />,
};
