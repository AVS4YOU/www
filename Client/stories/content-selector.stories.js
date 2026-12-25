import React from "react";
import ContentSelector from "../src/components/content-selector";
import ContentRowItem from "../src/components/content-row-item";
import Text from "../src/components/text";
import { onPhone } from "../.storybook/states";

const program = (name, image, texts) => (
  <ContentRowItem key={name} headerText={name} imageName={image}>
    {texts.map(text => <Text className="ListItem" key={text}>{text}</Text>)}
  </ContentRowItem>
);

const render = (args, { t }) => (
  <ContentSelector {...args} buttonNames={[t("Video"), t("Audio")]}>
    {program(t("AVS Video Editor"), t("slider video editor jpg"), [t("Edit all key video formats"), t("Cut, trim, join video files")])}
    {program(t("AVS Audio Editor"), t("slider audio editor jpg"), [t("Record audio data"), t("Improve sound quality")])}
  </ContentSelector>
);

export default {
  title: "Base/Content selector",
  component: ContentSelector,
  parameters: { layout: "fullscreen" },
  render,
};

// The buttons are the component category-selector-component
export const Tabs = { args: { className: "content-wrapper", disableArrows: true } };

export const WithArrows = { args: { className: "choose-program__content-wrapper" } };

export const TabsOnPhone = { ...Tabs, ...onPhone };
