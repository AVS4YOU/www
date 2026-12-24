import React from "react";
import { userEvent, waitFor } from "storybook/test";
import HeaderDownloadButtons from "../src/components/header-download-buttons";
import tokens from "../src/styles/tokens";
import { formsAnswer, inPhoneBrowser } from "../.storybook/states";

export default {
  title: "Product page/Header download buttons",
  component: HeaderDownloadButtons,
  decorators: [Story => <div style={{ background: tokens.surfaceHeader, padding: 24 }}><Story /></div>],
  render: (args, { t }) => <HeaderDownloadButtons {...args} t={t} />,
};

export const ProgramPage = {
  args: {
    mainHref: "https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe",
    secondaryText: "Windows 11/10/8/7",
    backgroundColor: "orange",
    mainPadding: "12px 37px",
    margin: "auto",
  },
};

export const MainPage = {
  args: { mainHref: "https://downloads.avs4you.com/distributives/AVSInstallPack_x64.exe", scrollTo: "mainBodyHeader" },
};

// A phone gets a coupon instead of an installer
export const PhoneBrowser = { ...ProgramPage, ...inPhoneBrowser };

const open = ({ canvasElement }) => userEvent.click(canvasElement.querySelector(".getCouponButton"));

export const PhoneForm = { ...PhoneBrowser, play: open };

export const PhoneCouponIsSent = {
  ...PhoneBrowser,
  beforeEach: () => {
    const back = [inPhoneBrowser.beforeEach(), formsAnswer(200)()];
    return () => back.forEach(undo => undo());
  },
  play: async context => {
    await open(context);
    const { canvasElement } = context;
    await userEvent.type(canvasElement.querySelector("[name=email]"), "jane@example.com");
    for (const box of canvasElement.querySelectorAll("input[type=checkbox]")) await userEvent.click(box);
    await userEvent.click(canvasElement.querySelector(".getCouponButton"));
    await waitFor(() => { if (!canvasElement.querySelector(".infoPopup")) throw new Error("no answer to the visitor"); });
  },
};
