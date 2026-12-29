import React from "react";
import ImageGQL from "../src/components/image-gql";
import { onPhone } from "../.storybook/states";

export default {
  title: "Base/ImageGQL",
  component: ImageGQL,
};

// The picture has a file for each language, its name is a text of the locale
export const Screenshot = {
  args: { style: { maxWidth: "734px" } },
  render: (args, { t }) => <ImageGQL {...args} imageName={t("slider video editor jpg")} />,
};

export const ScreenshotOnPhone = { ...Screenshot, ...onPhone };

export const Header = { args: { imageName: "blue_background_main.webp" }, parameters: { layout: "fullscreen" } };

export const Transparent = { args: { imageName: "register-available-carts.webp", style: { maxWidth: "500px" } } };
