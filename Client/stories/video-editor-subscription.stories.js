import React from "react";
import VideoEditorSubscription from "../src/components/video-editor-subscription";
import Text from "../src/components/text";
import tokens from "../src/styles/tokens";
import { onPhone } from "../.storybook/states";

// The whole page of one subscription: avs-video-editor-year.aspx, avs-video-editor-unlimited.aspx
export default {
  title: "Product page/Video editor subscription",
  component: VideoEditorSubscription,
  parameters: { layout: "fullscreen" },
  render: (args, { t, pageContext }) => (
    <VideoEditorSubscription
      t={t}
      pageContext={pageContext}
      name="avs-video-editor-year"
      title={t("veYearMetaTitle")}
      metaDescription={t("veYearMetaDescription")}
      license={t("License AVS Video Editor 1 Year Subscription")}
      price={t("$39/00")}
      buyHref={t("defaultHrefOneYear")}
      transformationText={t("Rotation, shift, mirror or zoom Reproduce the entire image or a part of it")}
    >
      <Text align="center" color={tokens.textSlate} as="h5" fontSize={13}>{t("Purchasing AVS Video Editor 1 year subscription, you acquire full access to the program during 1 year")}</Text>
    </VideoEditorSubscription>
  ),
};

export const Year = {};

export const YearOnPhone = { ...onPhone };
