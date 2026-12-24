import React from "react";
import Form from "../src/components/form-education";
import { formStates } from "./form-states";

export default {
  title: "Forms/Education form",
  component: Form,
  render: (args, { t }) => (
    <Form
      formHeader={t("Write a message")}
      formName={t("Name")}
      formEmailAddress={t("Email address")}
      formOccupation={t("Occupation")}
      formInstitution={t("Institution")}
      formNumberOfSub={t("Number of subscriptions")}
      formComment={t("Give us a brief description of your specific needs")}
      formButton={t("Send your request")}
      formButtonId="send-your-request_education"
      sendErrorText={t("formSendError")}
      formAgreeTermsWrapper={t("By clicking this button, you agree to our")}
      formAgreeLink={t("Terms of Service")}
      id="terms_education"
    />
  ),
};

export const Empty = formStates.Empty;

export const Errors = formStates.Errors;

export const WrongAddress = formStates.WrongAddress;

export const Sent = formStates.Sent;

export const NotAccepted = formStates.NotAccepted;

export const Phone = formStates.Phone;
