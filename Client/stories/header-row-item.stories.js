import React from "react";
import HeaderRowItem from "../src/components/header-row-item";
import Button from "../src/components/button";
import Text from "../src/components/text";
import { KeyFeatures, videoEditorDownloadHref } from "../src/components/video-editor-blocks";
import tokens from "../src/styles/tokens";
import { onPhone } from "../.storybook/states";

export default {
  title: "Product page/Header row item",
  component: HeaderRowItem,
  parameters: { layout: "fullscreen" },
  render: (args, { t }) => (
    <HeaderRowItem {...args}>
      <Text as="h5" color={tokens.textSlate} fontSize={28} fontWeight={700}>AVS Video Editor</Text>
      <Text as="h1" lineHeight="45px" color={tokens.textSlate} fontSize={45} fontWeight={600}>{t("Create impressive videos - no experience required")}</Text>
      <KeyFeatures t={t} style={{ paddingLeft: "15px", paddingBottom: "10px" }} />
      <Button fontSize={18} padding="16.5px 35px" textTransform="uppercase" href={videoEditorDownloadHref}>{t("Download now")}</Button>
    </HeaderRowItem>
  ),
};

export const PictureOnTheRight = { args: { imageName: "header-back-image-avs.webp" } };

export const PictureOnTheLeft = { args: { imageName: "ve.webp", imgLeft: true } };

export const Phone = { ...PictureOnTheLeft, ...onPhone };
