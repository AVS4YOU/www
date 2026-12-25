import React from "react";
import { fireEvent } from "storybook/test";
import ExitPopup from "../src/components/exit-popup";
import { onTablet } from "../.storybook/states";

export default {
  title: "Page frame/Exit popup",
  component: ExitPopup,
  parameters: { outsideMain: true },
  args: { pageName: "downloads.aspx", isMobile: false },
  render: (args, { t }) => <ExitPopup {...args} t={t} />,
  // It opens when the mouse leaves the page and the visitor has seen three pages
  beforeEach: () => sessionStorage.setItem("pages", JSON.stringify(["/", "/downloads.aspx", "/avs-video-editor.aspx"])),
  play: () => fireEvent.mouseLeave(document.body),
};

export const Base = {};

export const Tablet = { ...onTablet };
