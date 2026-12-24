import React from "react";
import Form from "../src/components/form-giveaway";
import { formStates } from "./form-states";

export default {
  title: "Forms/Giveaway form",
  component: Form,
  render: (args, { t }) => (
    <Form
      nameAuthor={t("Name")}
      emailAddressText={t("Email address")}
      buttonTextSend={t("Get Free License")}
      buttonTextSendId="get-free-license_avs-video-remaker-giveaway"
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
