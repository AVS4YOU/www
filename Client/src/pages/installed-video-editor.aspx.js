import React from "react";
import withI18next from "../components/withI18next";
import { InstalledPage, InstalledHeader, InstalledBenefits, GiftPrograms, GiftProgram, HelpfulResources } from "../components/installed-page";
import "../styles/installed-video-editor.less";

const installedVideoEditor = ({ t, pageContext }) => (
  <InstalledPage
    t={t}
    pageContext={pageContext}
    name="video-editor"
    source="VE"
    title={t("AVS4YOU Audio und Video Editor & Dowloader")}
  >
    {(hrefUnlim) => (
      <>
        <InstalledHeader
          t={t}
          name="video-editor"
          hrefUnlim={hrefUnlim}
          backgroundImage="installed-video-editor-header.jpg"
          logoLinkId="main_installed-video-editor"
          heading={t("Thank you for installing AVS Video Editor")}
          program={t("AVS video editor")}
          subtitle={t("Save 70 on the full version and edit your video without limitations")}
          subtitleAs="p"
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
            id="download-avs-ae_installed-video-editor"
            href="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
            title={t("AVS Audio Editor name")}
            description={t("Professional level audio editing and recording software for Windows")}
          />
          <GiftProgram
            t={t}
            id="download-avs-vc_installed-video-editor"
            href="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
            title={t("AVS Video Converter name")}
            description={t("Allinone video converter with basic video editing features")}
          />
          <GiftProgram
            t={t}
            id="download-avs-ac_installed-video-editor"
            href="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
            title={t("AVS Audio Converter name")}
            description={t("A multiformat audio conversion application with basic audio editing tools")}
          />
          <GiftProgram
            t={t}
            id="download-avs-vr_installed-video-editor"
            href="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
            title={t("AVS Video ReMaker name")}
            description={t("A fast video editing tool to make edits without changing the original video file format")}
          />
        </GiftPrograms>
        <HelpfulResources
          t={t}
          name="video-editor"
          knowledgeHref="https://onlinehelp.avs4you.com/avs-video-editor/"
          tipsHref="https://www.avs4you.com/guides/video.aspx"
          supportHref="https://support.avs4you.com/login.aspx?_ga=2.17915129.1345987683.1595154508-193195073.1594635509"
        />
      </>
    )}
  </InstalledPage>
);

export default withI18next({ ns: "common" })(installedVideoEditor);
