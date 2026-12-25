import React from "react";
import { fn } from "storybook/test";
import Form from "../src/components/form-get-coupon";
import tokens from "../src/styles/tokens";
import { onPhone } from "../.storybook/states";
import { formStates } from "./form-states";

// Shown on phones only, on the dark first screen of a page. header-download-buttons opens it and says "sent" itself
export default {
  title: "Forms/Coupon form",
  component: Form,
  args: { toShowInfoPopup: fn() },
  decorators: [Story => <div style={{ background: tokens.surfaceHeader, padding: 16 }}><Story /></div>],
  render: (args, { t }) => <Form {...args} t={t} sendErrorText={t("formSendError")} />,
};

export const Empty = { ...formStates.Empty, ...onPhone };

export const Errors = { ...formStates.Errors, ...onPhone };

export const WrongAddress = { ...formStates.WrongAddress, ...onPhone };

export const NotAccepted = { ...formStates.NotAccepted, ...onPhone };
