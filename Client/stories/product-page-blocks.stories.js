import React from "react";
import { DownloadInfo, ProductDownloadButton, ProductHeader, ScrollLinks, TechnicalSpecification, TrustpilotButton } from "../src/components/product-page-blocks";
import ProductPagesWrapper from "../src/components/product-pages-wrapper";
import FreeFlag from "../src/components/free-flag";
import Link from "../src/components/link";
import { VideoConverter } from "../static/products-info";
import { inPhoneBrowser, onPhone } from "../.storybook/states";

const installer = "https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe";

// The blocks of a program page, on the example of AVS Video Converter. ProductPagesWrapper gives them their look
export default {
  title: "Product page/Product page blocks",
  parameters: { layout: "fullscreen" },
  decorators: [Story => <ProductPagesWrapper><Story /></ProductPagesWrapper>],
};

export const Header = {
  render: (args, { t }) => (
    <ProductHeader
      t={t}
      flag={<FreeFlag>{t("Free")}</FreeFlag>}
      title={t("AVS Video Converter")}
      description={t("Convert to from video formats MP4, DVD, AVI, WMV,MOV, MPEG4, VOB, FLV, MKV, MTS, 2K QHD, 4K UHD and DCI 4K etc fast and easily")}
      descriptionAs={t("h22")}
      backgroundImage="blue_background_main.webp"
      image={t("video converter en avs video converter png")}
      mobileImageStyle={{ maxWidth: "366px" }}
      downloadHref={installer}
    />
  ),
};

export const HeaderInPhoneBrowser = { ...Header, ...inPhoneBrowser };

export const LinksUnderHeader = { render: (args, { t }) => <ScrollLinks t={t} /> };

export const Trustpilot = { render: (args, { t }) => <TrustpilotButton t={t} /> };

export const FileInfo = {
  render: (args, { t }) => (
    <DownloadInfo t={t} size={<>{VideoConverter.size} MB</>} version={VideoConverter.version} xpLink={<Link to="/downloads.aspx">Windows XP / Vista</Link>} />
  ),
};

export const FileInfoOnPhone = { ...FileInfo, ...onPhone };

export const DownloadButton = { render: (args, { t }) => <ProductDownloadButton t={t} href={installer} licenseId="license-agreement_avs-free-video-converter" /> };

export const Specification = {
  render: (args, { t }) => (
    <TechnicalSpecification
      t={t}
      headingAs={t("h3")}
      minimum={[
        [t("Processor"), t("AMD / Intel Core 2 Duo compatible at 3 GHz or higher")],
        [t("RAM"), t("2 GB or higher")],
        [t("Video"), t("Intel HD Graphics, NVIDIA GeForce, AMD Radeon Graphics")],
        [t("Sound"), t("Windows compatible sound card")],
      ]}
      recommended={[
        [t("Operating system"), t("Windows 11/Windows 10/Windows 8.x/Windows 7")],
        [t("Processor"), t("Quad core (Intel Core i5 series or AMD equivalent)")],
        [t("RAM"), t("4 GB or higher")],
      ]}
      noteMark="* "
    />
  ),
};

export const SpecificationOnPhone = { ...Specification, ...onPhone };
