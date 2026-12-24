import React from "react";
import Form from "../src/components/form-support";
import { formStates } from "./form-states";

export default {
  title: "Forms/Support form",
  component: Form,
  // The texts of this form are in English in every language
  render: (args, { t }) => <Form formButtonId="submit_support" sendErrorText={t("formSendError")} />,
};

export const Empty = formStates.Empty;

export const Errors = formStates.Errors;

export const WrongAddress = formStates.WrongAddress;

export const Sent = formStates.Sent;

export const NotAccepted = formStates.NotAccepted;

export const Phone = formStates.Phone;
