import React from "react";
import withI18next from "../components/withI18next";
import { InstalledPage, InstalledHeader, InstalledBenefits, GiftPrograms, GiftProgram, HelpfulResources } from "../components/installed-page";
import "../styles/installed-audio-editor.less";
import tokens from "../styles/tokens";

const whiteText = { color: tokens.textOnDark };

const installedAudioEditor = ({ t, pageContext }) => (
  <InstalledPage
    t={t}
    pageContext={pageContext}
    name="audio-editor"
    source="AE"
    title={t("AVS4YOU best software for processing video, audio, image")}
  >
    {(hrefUnlim) => (
      <>
        <InstalledHeader
          t={t}
          name="audio-editor"
          hrefUnlim={hrefUnlim}
          backgroundImage="installed-audio-converter-header.jpg"
          logoLinkId="home_installed-audio-editor"
          logoId="main_installed-audio-editor"
          heading={t("Thank you for installing AVS Audio Editor")}
          program={t("AVS audio editor")}
          subtitle={t("Save 70 on the full version and edit your audio without limitations")}
          subtitleStyle={{maxWidth: "700px"}}
        />
        <InstalledBenefits
          t={t}
          benefits={[
            ["unlimited", t("Unlimited access to the program")],
            ["free", t("Free upgrades")],
            ["noWatermark", t("No watermark")],
            ["support", t("Free technical support")],
            ["secure", t("100% secure adfree virusfree")],
          ]}
        />
        <GiftPrograms t={t}>
          <GiftProgram
            t={t}
            id="download-ac_installed-audio-editor"
            href="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
            style={whiteText}
            title="AVS Audio Converter"
            description={t("A multiformat audio conversion application with basic audio editing tools")}
          />
          <GiftProgram
            t={t}
            id="download-ve_installed-audio-editor"
            href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
            style={whiteText}
            title="AVS Video Editor"
            description={t("Professional fullfeatured video editor for making high quality videos just in minutes")}
          />
          <GiftProgram
            t={t}
            id="download-vc_installed-audio-editor"
            href="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
            style={whiteText}
            title="AVS Video Converter"
            description={t("Allinone video converter with basic video editing features")}
          />
          <GiftProgram
            t={t}
            id="download-vr_installed-audio-editor"
            href="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
            style={whiteText}
            title="AVS Video ReMaker"
            description={t("A fast video editing tool to make edits without changing the original video file format")}
          />
        </GiftPrograms>
        <HelpfulResources
          t={t}
          name="audio-editor"
          knowledgeHref="https://onlinehelp.avs4you.com/avs-audio-editor/"
          tipsHref="https://www.avs4you.com/guides/audio.aspx"
          supportHref="https://support.avs4you.com/login.aspx?_ga=2.17915129.1345987683.1595154508-193195073.1594635509"
        />
      </>
    )}
  </InstalledPage>
);

export default withI18next({ ns: "common" })(installedAudioEditor);
