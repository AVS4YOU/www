import React from "react";
import { userEvent } from "storybook/test";
import Header from "../src/components/header";
import { onLaptop, onPhone, onTablet } from "../.storybook/states";

export default {
  title: "Page frame/Header",
  component: Header,
  parameters: { layout: "fullscreen", outsideMain: true },
  render: (args, { t, pageContext }) => <Header {...args} t={t} locale={pageContext.locale} availableLocales={pageContext.availableLocales} />,
};

export const Base = {};

export const OwnColor = { args: { customBackgroundColor: "#071A34" } };

export const Tablet = { ...onTablet };

export const Phone = { ...onPhone };

const openMenu = ({ canvasElement }) => userEvent.click(canvasElement.querySelector(".header-wrapper > .mobileBlock:last-child"));

export const PhoneMenu = { ...onPhone, play: openMenu };

// The menu on a phone with one of its lists open: the lists of the menu, in its order
const phoneList = number => ({
  ...onPhone,
  play: async context => {
    await openMenu(context);
    await userEvent.click(context.canvasElement.querySelectorAll(".arrowStyle")[number]);
  },
});

export const PhoneVideoSoftware = phoneList(0);

export const PhoneAudioSoftware = phoneList(1);

export const PhoneFreeSoftware = phoneList(2);

export const PhoneHelpCenter = phoneList(3);

export const PhoneLanguages = {
  ...onPhone,
  play: async context => {
    await openMenu(context);
    await userEvent.click(context.canvasElement.querySelector(".mobileBlock.languageSelector, .mobileBlock .languageSelector"));
  },
};

// French has the longest texts of the menu. The locale of these two stories does not change
export const LongTexts = { globals: { ...onLaptop.globals, locale: "fr" } };

export const LongTextsOnPhone = { ...PhoneMenu, globals: { ...onPhone.globals, locale: "fr" } };
