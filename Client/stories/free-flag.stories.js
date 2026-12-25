import React from "react";
import FreeFlag from "../src/components/free-flag";

export default {
  title: "Base/Free flag",
  component: FreeFlag,
  render: (args, { t }) => <FreeFlag {...args}>{t("Free")}</FreeFlag>,
};

export const Base = {};

export const WithoutSecondPart = { args: { disableSecondPart: true } };
