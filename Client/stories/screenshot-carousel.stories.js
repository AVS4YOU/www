import React from "react";
import { userEvent } from "storybook/test";
import ScreenshotsCarousel from "../src/components/screenshot-carousel";
import { onPhone } from "../.storybook/states";

export default {
  title: "Carousels/Screenshot carousel",
  component: ScreenshotsCarousel,
  parameters: { layout: "fullscreen" },
};

const altText = ["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4", "slideCarousel5"];

export const ProgramPage = {
  args: { maxWidth: 734, maxWidthPopup: 734 },
  render: (args, { t }) => {
    const images = [t("video converter slider1 jpg"), t("video converter slider2 jpg"), t("video converter slider3 jpg"), t("video converter slider4 jpg"), t("video converter slider5 jpg")];
    return <ScreenshotsCarousel {...args} imageNames={images} imageNamesPopup={images} altText={altText} />;
  },
};

// register-ac.aspx and register-vc.aspx
export const WithTitles = {
  render: (args, { t }) => {
    const images = [t("video editor slider2 jpg"), t("video converter edit your videos jpg"), t("video remaker edit video files min jpg"), t("audio editor edit all key jpg"), t("audio converter bath jpg")];
    return (
      <ScreenshotsCarousel
        titleImage={[t("AVS Video Editor"), t("AVS Video Converter"), t("AVS Video ReMaker"), t("AVS Audio Editor"), t("AVS Audio Converter")]}
        descriptionImage={[t("Make your home videos"), t("Easily convert videos"), t("Edit video files"), t("Enhance your audio"), t("Convert your audio")]}
        imageNames={images}
        imageNamesPopup={images}
        altText={altText}
      />
    );
  },
};

// A click on a picture opens it large
export const Popup = {
  ...ProgramPage,
  play: ({ canvasElement }) => userEvent.click(canvasElement.querySelector(".visibleSlider .slick-current .carouselImage")),
};

export const Phone = { ...ProgramPage, ...onPhone };
