import React from "react";
import Form from "../src/components/form-partners";
import { formStates } from "./form-states";

export default {
  title: "Forms/Partners form",
  component: Form,
  render: (args, { t }) => (
    <Form
      formHeader={t("To become an AVS4YOU reseller, please, use the form below:")}
      nameAuthor={t("Name")}
      emailAddressText={t("Email address")}
      numberOfSubscriptions={t("Number of subscriptions")}
      comment={t("Give us a brief description of your specific needs")}
      buttonTextSend={t("Send your request")}
      buttonId="send-your-request_partners"
      sendErrorText={t("formSendError")}
    />
  ),
};

export const Empty = formStates.Empty;

export const Errors = formStates.Errors;

export const WrongAddress = formStates.WrongAddress;

export const Sent = formStates.Sent;

export const NotAccepted = formStates.NotAccepted;

export const Phone = formStates.Phone;
