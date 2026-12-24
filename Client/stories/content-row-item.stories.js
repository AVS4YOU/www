import React from "react";
import { Trans } from "react-i18next";
import ContentRowItem from "../src/components/content-row-item";
import Text from "../src/components/text";
import tokens from "../src/styles/tokens";
import { inPhoneBrowser, onPhone } from "../.storybook/states";

const ListItem = ({ children }) => <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{children}</Text>;

export default {
  title: "Product page/Content row item",
  component: ContentRowItem,
  parameters: { layout: "fullscreen" },
};

// A program on the main page
export const FreeProgram = {
  args: {
    free: true,
    blueButtonLink: "https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe",
    smallButtonLink: "/avs-free-video-converter.aspx",
    scrollTo: "headerCoupon",
  },
  render: (args, { t }) => (
    <ContentRowItem {...args} imageName={t("slider video converter jpg")} headerText={t("AVS Video Converter")}>
      <ListItem>{t("Convert all key video formats and file sizes")}</ListItem>
      <ListItem>{t("Smart conversion presets")}</ListItem>
      <ListItem>{t("GPU conversion acceleration")}</ListItem>
    </ContentRowItem>
  ),
};

export const PictureOnTheLeft = { ...FreeProgram, args: { ...FreeProgram.args, imgLeft: true, free: false } };

export const NarrowScreen = { ...FreeProgram, ...onPhone };

// A phone gets a coupon instead of an installer
export const PhoneBrowser = { ...FreeProgram, ...inPhoneBrowser };

// Two blocks of text, the second without bullets, and the labels "New" and "AI Plugin"
export const TwoBlocks = {
  args: { imgLeft: true, showSecondBlockBullets: false },
  render: (args, { t }) => (
    <ContentRowItem
      {...args}
      newText={t("New")}
      aiPluginText={t("AI Plugin")}
      imageName={t("video editor slider3 jpg")}
      headerText={t("Work with all key formats and HD videos")}
      secondHeaderText={t("Apply AI-driven effects")}
      secondBlockContent={
        <Text className="ListItem">
          <Trans i18nKey="Expand your creative toolkit with new AI-powered image" components={[<a key="0" target="_blank" href="https://avs4you.github.io" />]} />
        </Text>
      }
    >
      <Text className="ListItem">{t("Generate short video clips")}</Text>
      <Text className="ListItem">{t("Create AI generated scenes")}</Text>
    </ContentRowItem>
  ),
};

export const WithoutFrame = { ...FreeProgram, args: { ...FreeProgram.args, disableBG: true } };
