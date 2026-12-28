import React from "react";
import withI18next from "../components/withI18next";
import { InstalledPage, InstalledHeader, InstalledBenefits, GiftPrograms, GiftProgram, HelpfulResources } from "../components/installed-page";
import "../styles/installed-video-converter.less";
import "../styles/installed-audio-converter.less";

const installedVideoConverter = ({ t, pageContext }) => (
  <InstalledPage
    t={t}
    pageContext={pageContext}
    name="video-converter"
    source="VC"
    title={t("AVS4YOU best software for processing video, audio, image")}
  >
    {(hrefUnlim) => (
      <div>
        <InstalledHeader
          t={t}
          name="video-converter"
          hrefUnlim={hrefUnlim}
          backgroundImage="installed-video-converter-header.jpg"
          logoLinkId="main_installed-video-converter"
          heading={t("Thank you for installing AVS Video Converter")}
          program={t("AVS video converter")}
          subtitle={<>{t("Save 70 on the full version and")}<br/>{t("get extra 4 multimedia programs as a gift")}</>}
        />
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
        <GiftPrograms t={t}>
          <GiftProgram
            t={t}
            id="download-ac_installed-video-converter"
            href="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
            title="AVS Audio Converter"
            description={t("A multiformat audio conversion application with basic audio editing tools")}
          />
          <GiftProgram
            t={t}
            id="download-ve_installed-video-converter"
            href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
            title="AVS Video Editor"
            description={t("Professional fullfeatured video editor for making high quality videos just in minutes")}
          />
          <GiftProgram
            t={t}
            id="download-ae_installed-video-converter"
            href="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
            title="AVS Audio Editor"
            description={t("Professional level audio editing and recording software for Windows")}
          />
          <GiftProgram
            t={t}
            id="download-vr_installed-video-converter"
            href="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
            title="AVS Video ReMaker"
            description={t("A fast video editing tool to make edits without changing the original video file format")}
          />
        </GiftPrograms>
        <HelpfulResources
          t={t}
          name="video-converter"
          knowledgeHref={t("onlinehelpVideoHref")}
          tipsHref={t("guidesVideoHref")}
          supportHref={t("supportVideoHref")}
        />
      </div>
    )}
  </InstalledPage>
);

export default withI18next({ ns: "common" })(installedVideoConverter);
