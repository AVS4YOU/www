import React from "react";
import PageContentWrapper from "../src/components/page-content-wrapper";
import Text from "../src/components/text";
import { onPhone } from "../.storybook/states";

export default {
  title: "Base/Page content wrapper",
  component: PageContentWrapper,
  parameters: { layout: "fullscreen" },
};

// The width of the page content with its margins; it has no look of its own
export const Base = {
  render: (args, { t }) => (
    <PageContentWrapper>
      <Text>{t("Convert to from video formats MP4, DVD, AVI, WMV,MOV, MPEG4, VOB, FLV, MKV, MTS, 2K QHD, 4K UHD and DCI 4K etc fast and easily")}</Text>
    </PageContentWrapper>
  ),
};

export const Phone = { ...Base, ...onPhone };
