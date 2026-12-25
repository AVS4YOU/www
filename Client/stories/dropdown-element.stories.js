import React from "react";
import DropdownElement from "../src/components/dropdown-element";

export default { title: "Navigation/Dropdown element", component: DropdownElement, parameters: { outsideMain: true } };

export const Program = {
  render: (args, { t }) => <DropdownElement path="/avs-video-editor.aspx" headerText="AVS Video Editor" descriptionText={t("Easily edit and create videos")} />,
};

export const NameOnly = { render: (args, { t }) => <DropdownElement href={t("header_support_avs4you")} headerText={t("Support form")} /> };
