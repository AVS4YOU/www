import React from "react";
import { userEvent } from "storybook/test";
import PanelCollapse from "../src/components/panel-collapse";
import Text from "../src/components/text";
import { onPhone } from "../.storybook/states";

export default {
  title: "Base/Panel collapse",
  component: PanelCollapse,
  // The page puts the questions into this block, and its styles need it
  decorators: [Story => <div className="register"><div className="questions-wrapper"><Story /></div></div>],
  render: (args, { t }) => (
    <PanelCollapse className="panelCollapse" panelName={t("What happens when 1 year Subscription gets expired?")}>
      <div className="collapseContent">
        <Text className="hiddenText">{t("All AVS4YOU programs become unregistered and a watermark will be added to the output files")}</Text>
      </div>
    </PanelCollapse>
  ),
};

export const Closed = {};

export const Open = { play: ({ canvasElement }) => userEvent.click(canvasElement.querySelector(".panelNameWrapper")) };

export const OpenOnPhone = { ...Open, ...onPhone };
