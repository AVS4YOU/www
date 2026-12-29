import React from "react";
import { GiftProgram, GiftPrograms, HelpfulResources, InstalledBenefits, InstalledHeader } from "../src/components/installed-page";
import { onPhone } from "../.storybook/states";

// The parts of the pages a program opens after it is installed, on the example of installed-video-converter.aspx.
// Their styles need the class of the page. The frame itself, InstalledPage, is a Layout without the header.
export default {
  title: "Product page/Installed page",
  parameters: { layout: "fullscreen" },
  decorators: [Story => <div className="installed-video-converter-page"><Story /></div>],
};

export const Header = {
  render: (args, { t }) => (
    <InstalledHeader
      t={t}
      name="video-converter"
      hrefUnlim={t("defaultHrefUnlim")}
      backgroundImage="installed-video-converter-header.webp"
      logoLinkId="main_installed-video-converter"
      heading={t("Thank you for installing AVS Video Converter")}
      program={t("AVS video converter")}
      subtitle={<>{t("Save 70 on the full version and")}<br />{t("get extra 4 multimedia programs as a gift")}</>}
    />
  ),
};

export const HeaderOnPhone = { ...Header, ...onPhone };

export const Benefits = {
  render: (args, { t }) => (
    <InstalledBenefits
      t={t}
      benefits={[
        ["free", t("Free upgrades")],
        ["support", t("Free technical support")],
        ["unlimited", t("Unlimited access to the program")],
        ["noWatermark", t("No watermark")],
        ["correct", t("Correct aspect ratio")],
        ["cut", t("Cut trim split")],
        ["export", t("Export audio from video in MP3")],
      ]}
      centerSlide={3}
      marginOffset={-29.5}
    />
  ),
};

export const Gifts = {
  render: (args, { t }) => (
    <GiftPrograms t={t}>
      <GiftProgram t={t} href="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe" title="AVS Audio Converter" description={t("A multiformat audio conversion application with basic audio editing tools")} />
      <GiftProgram t={t} href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe" title="AVS Video Editor" description={t("Professional fullfeatured video editor for making high quality videos just in minutes")} />
      <GiftProgram t={t} href="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe" title="AVS Audio Editor" description={t("Professional level audio editing and recording software for Windows")} />
      <GiftProgram t={t} href="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe" title="AVS Video ReMaker" description={t("A fast video editing tool to make edits without changing the original video file format")} />
    </GiftPrograms>
  ),
};

export const GiftsOnPhone = { ...Gifts, ...onPhone };

export const Resources = {
  render: (args, { t }) => (
    <HelpfulResources t={t} name="video-converter" knowledgeHref={t("onlinehelpVideoHref")} tipsHref={t("guidesVideoHref")} supportHref={t("supportVideoHref")} />
  ),
};
