import React from "react";
import { userEvent } from "storybook/test";
import LanguageSelector from "../src/components/language-selector";
import tokens from "../src/styles/tokens";
import { onPhone } from "../.storybook/states";

export default {
  title: "Navigation/Language selector",
  component: LanguageSelector,
  parameters: { outsideMain: true },
  render: (args, { t, pageContext }) => <LanguageSelector {...args} locale={pageContext.locale} availableLocales={pageContext.availableLocales} menuItemText={t("CurrentLanguage")} />,
};

export const Header = {
  args: { className: "desktopBlock" },
  decorators: [Story => <div style={{ background: tokens.surfaceHeader, height: 60 }}><Story /></div>],
};

// In the menu of a phone
export const Phone = { args: { className: "mobileBlock" }, ...onPhone };

export const PhoneOpen = { ...Phone, play: ({ canvasElement }) => userEvent.click(canvasElement.querySelector(".languageSelector")) };
