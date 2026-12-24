import React from "react";
import withI18next from "../components/withI18next";
import { InstalledPage, InstalledHeader, InstalledBenefits, GiftPrograms, GiftProgram, HelpfulResources } from "../components/installed-page";
import "../styles/installed-video-remaker.less";
import tokens from "../styles/tokens";

const whiteText = { color: tokens.textOnDark };

const installedVideoRemaker = ({ t, pageContext }) => (
  <InstalledPage
    t={t}
    pageContext={pageContext}
    name="video-remaker"
    source="VR"
    title={t("AVS4YOU best software for processing video, audio, image")}
  >
    {(hrefUnlim) => (
      <>
        <InstalledHeader
          t={t}
          name="video-remaker"
          hrefUnlim={hrefUnlim}
          backgroundImage="installed-video-editor-header.jpg"
          logoLinkId="home_installed-video-remaker"
          isLogoFirst
          heading={t("Thank you for installing AVS Video ReMaker")}
          program={t("AVS video remaker")}
          subtitle={t("Save 70 on the full version and edit your video without limitations")}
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
            id="download-avs-vc_installed-video-remaker"
            href="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
            title="AVS Video Converter"
            description={t("Allinone video converter with basic video editing features")}
          />
          <GiftProgram
            t={t}
            id="download-avs-ve_installed-video-remaker"
            href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
            style={whiteText}
            title="AVS Video Editor"
            description={t("Professional fullfeatured video editor for making high quality videos just in minutes")}
          />
          <GiftProgram
            t={t}
            id="download-avs-ae_installed-video-remaker"
            href="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
            title="AVS Audio Editor"
            description={t("Professional level audio editing and recording software for Windows")}
          />
          <GiftProgram
            t={t}
            id="download-avs-ac_installed-video-remaker"
            href="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
            title="AVS Audio Converter"
            description={t("A multiformat audio conversion application with basic audio editing tools")}
          />
        </GiftPrograms>
        <HelpfulResources
          t={t}
          name="video-remaker"
          knowledgeHref="https://onlinehelp.avs4you.com/avs-video-remaker/"
          tipsHref="https://www.avs4you.com/guides/video.aspx"
          supportHref="https://support.avs4you.com/login.aspx?_ga=2.17915129.1345987683.1595154508-193195073.1594635509"
        />
      </>
    )}
  </InstalledPage>
);

export default withI18next({ ns: "common" })(installedVideoRemaker);
