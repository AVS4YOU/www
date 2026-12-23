import React from "react";
import withI18next from "../components/withI18next";
import { InstalledPage, InstalledHeader, InstalledBenefits, GiftPrograms, GiftProgram, HelpfulResources } from "../components/installed-page";
import "../styles/installed-audio-converter.less";
import tokens from "../styles/tokens";

const whiteText = { color: tokens.textOnDark };

const installedAudioConverter = ({ t, pageContext }) => (
  <InstalledPage
    t={t}
    pageContext={pageContext}
    name="audio-converter"
    source="AC"
    title={t("AVS4YOU best software for processing video, audio, image")}
  >
    {(hrefUnlim) => (
      <div>
        <InstalledHeader
          t={t}
          name="audio-converter"
          hrefUnlim={hrefUnlim}
          backgroundImage="installed-audio-converter-header.jpg"
          heading={t("Thank you for installing AVS Audio Converter")}
          program={t("AVS audio converter")}
          subtitle={<>{t("Save 70 on the full version and")}<br/>{t("get access to extra features")}</>}
          isBuyLinkSmall
        />
        <InstalledBenefits
          t={t}
          benefits={[
            ["free", t("Free upgrades")],
            ["support", t("Free technical support")],
            ["unlimited", t("Unlimited access to the program")],
            ["noWatermark", t("No watermark")],
            ["cut", t("Cut trim split")],
            ["use", t("Use multithread conversion")],
            ["create", t("Create audiobooks")],
          ]}
          centerSlide={3}
          marginOffset={-29.5}
        />
        <GiftPrograms t={t}>
          <GiftProgram
            t={t}
            id="download-avs-vc_installed-audio-converter"
            href="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
            style={whiteText}
            title="AVS Video Converter"
            description={t("Allinone video converter with basic video editing features")}
          />
          <GiftProgram
            t={t}
            id="download-ve_installed-audio-converter"
            href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
            style={whiteText}
            title="AVS Video Editor"
            description={t("Professional fullfeatured video editor for making high quality videos just in minutes")}
          />
          <GiftProgram
            t={t}
            id="download-ae_installed-audio-converter"
            href="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
            style={whiteText}
            title="AVS Audio Editor"
            description={t("Professional level audio editing and recording software for Windows")}
          />
          <GiftProgram
            t={t}
            id="download-vr_installed-audio-converter"
            href="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
            style={whiteText}
            title="AVS Video ReMaker"
            description={t("A fast video editing tool to make edits without changing the original video file format")}
          />
        </GiftPrograms>
        <HelpfulResources
          t={t}
          name="audio-converter"
          knowledgeHref={t("onlinehelpAudioHref")}
          tipsHref={t("supportAudioHref")}
          supportHref={t("guidesAudioHref")}
        />
      </div>
    )}
  </InstalledPage>
);

export default withI18next({ ns: "common" })(installedAudioConverter);
