import React from "react";
import { userEvent } from "storybook/test";
import Header from "../src/components/header";
import { onPhone, onTablet } from "../.storybook/states";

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

export const PhoneMenu = { ...onPhone, play: ({ canvasElement }) => userEvent.click(canvasElement.querySelector(".header-wrapper > .mobileBlock:last-child")) };
