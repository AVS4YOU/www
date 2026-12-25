import React from "react";
// First, as on the pages: where both style one element, the later module wins
import ProductPagesWrapper from "../src/components/product-pages-wrapper";
import { BecomeAnExpert, VideoEditorFeatures } from "../src/components/video-editor-blocks";
import styles from "../src/pages/video-editing-software.module.scss";
import { onPhone } from "../.storybook/states";

// KeyFeatures is in Product page/Header row item.
// ProductPagesWrapper and the class of the page give the blocks their look
export default {
  title: "Product page/Video editor blocks",
  parameters: { layout: "fullscreen" },
  decorators: [Story => <ProductPagesWrapper><div className={styles.mainPageWrapper}><Story /></div></ProductPagesWrapper>],
};

// Cards (content-card) and two sliders (cinema-slider-redactor, cinema-slider) with the texts of the pages
export const CardsAndSliders = {
  render: (args, { t }) => <VideoEditorFeatures t={t} transformationText={t("Rotation, shift, mirror or zoom Reproduce the entire image or a part of it")} />,
};

export const CardsAndSlidersOnPhone = { ...CardsAndSliders, ...onPhone };

export const Expert = { render: (args, { t }) => <BecomeAnExpert t={t} /> };
