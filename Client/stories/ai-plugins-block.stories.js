import React from "react";
import { Trans } from "react-i18next";
import AiPluginsBlock from "../src/components/ai-plugins-block";
import { onPhone } from "../.storybook/states";

export default {
  title: "Product page/AI plugins block",
  component: AiPluginsBlock,
  parameters: { layout: "fullscreen" },
};

// AVS Video Converter: the text goes on after the label "New"
export const Split = {
  render: (args, { t }) => (
    <AiPluginsBlock
      newText={t("New")}
      introInline
      intro={<Trans i18nKey="ai_vc_intro" components={[<a key="0" className="aiLink" target="_blank" rel="noreferrer noopener" href="https://avs4you.github.io/" />]} />}
      features={[
        { title: t("ai_text_to_video_title"), text: t("ai_vc_text_to_video_text") },
        { title: t("ai_subtitles_title"), text: t("ai_vc_subtitles_text") },
        { title: t("ai_vc_effects_title"), text: t("ai_vc_effects_text") },
        { title: t("ai_save_online_title"), text: t("ai_vc_save_online_text") },
      ]}
      featureAs="h2"
      note={t("ai_save_online_note")}
      imageName={t("video converter convert video with ai png")}
      imageAlt={t("ai_plugins_title")}
      marketplaceText={t("ai_marketplace")}
    />
  ),
};

export const SplitOnPhone = { ...Split, ...onPhone };

// AVS Video Editor: two columns and a wide picture
export const Wide = {
  render: (args, { t }) => (
    <AiPluginsBlock
      layout="wide"
      newText={t("New")}
      title={t("ai_plugins_title")}
      intro={t("ai_ve_intro")}
      features={[
        { title: t("ai_text_to_video_title"), text: t("ai_ve_text_to_video_text") },
        { title: t("ai_ve_images_title"), text: t("ai_ve_images_text") },
        { title: t("ai_ve_music_title"), text: t("ai_ve_music_text") },
        { title: t("ai_ve_voiceover_title"), text: t("ai_ve_voiceover_text") },
        { title: t("ai_subtitles_title"), text: t("ai_ve_subtitles_text") },
        { title: t("ai_save_online_title"), text: t("ai_ve_save_online_text") },
      ]}
      note={t("ai_save_online_note")}
      imageName="ai_plugins_video_editor.webp"
      marketplaceText={t("ai_ve_marketplace")}
    />
  ),
};

export const WideOnPhone = { ...Wide, ...onPhone };

// AVS Audio Converter: one plugin, without a list of features
export const OnePlugin = {
  render: (args, { t }) => (
    <AiPluginsBlock newText={t("New")} title={t("ai_ac_title")} intro={t("ai_ac_text")} imageName="ai_plugins_audio_converter.webp" marketplaceText={t("ai_marketplace")} />
  ),
};
