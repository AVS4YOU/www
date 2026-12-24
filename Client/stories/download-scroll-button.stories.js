import React from "react";
import DownloadScrollButton from "../src/components/download-scroll-button";
import { inPhoneBrowser } from "../.storybook/states";

export default {
  title: "Product page/Download scroll button",
  component: DownloadScrollButton,
  args: { href: "https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe", to: "headerContentWrapper", idLink: "license-agreement", toLink: "/license-agreement.aspx" },
  render: (args, { t }) => (
    <DownloadScrollButton
      {...args}
      textDownload={t("download now")}
      textGetCoupon={t("get 5 coupon code")}
      textClicking={t("By clicking the Download button you agree to")}
      textLink={t("our End User License Agreement")}
    />
  ),
};

export const Base = {};

export const WithoutLicense = { args: { idLink: undefined } };

// A phone gets a coupon instead of an installer
export const PhoneBrowser = { ...inPhoneBrowser };
