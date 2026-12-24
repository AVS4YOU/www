import React from "react";
import CuttingToolsSlider from "../src/components/cinema-slider-redactor/pwm";
import ToolsSlider from "../src/components/cinema-slider-redactor/tools-slider";
import { onPhone } from "../.storybook/states";

// tools-slider with slider-buttons, as precise-video-cutting-tools.aspx shows them. The slider of this folder with
// four buttons is in Product page/Video editor blocks
export default {
  title: "Carousels/Tools slider",
  component: ToolsSlider,
  parameters: { layout: "fullscreen" },
  render: (args, { t }) => (
    <CuttingToolsSlider
      Trim={t("Trim and multi-trim")}
      Cut={t("Cut")}
      Split={t("Split")}
      Crop={t("Crop")}
      Merge={t("Merge")}
      HeaderSlider={t("5 Precise video cutting tools")}
      SliderText={[
        "Want to cut out a particular scene or remove shaky and useless parts from a camcorder video to save space on your hard drive You can effectively keep any part of the video but remove the rest in Timeline editing with the inbuilt video trimmer in AVS Video Editor",
        "Cut videos to the desired length or delete unnecessary scenes This video cutter will shorten your video in a few clicks so that you can easily playback your video clips on a mobile device",
        "Split videos regardless both the video size and formats Cut your clip into smaller sections, without losing any frames in the process The clips can then be trimmed or edited separately",
        "Combine as many video files as you want and save them to all popular formats accepted by literally all PC's, mobile phones, TVs and multimedia systems Join clips into a long movie in a couple of clicks",
        "Crop your video to delete unnecessary parts such as black borders and draw your viewers attention to interesting or important elements",
      ].map(key => ({ imgText: t(key) }))}
    />
  ),
};

export const Base = {};

export const Phone = { ...onPhone };
