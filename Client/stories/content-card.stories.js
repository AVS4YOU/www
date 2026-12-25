import React from "react";
import { GroupCard } from "../src/components/content-card/card-index";
import tokens from "../src/styles/tokens";
import formats from "../src/images/avs-video-editor-final/cinema-slider/cards-frame/frame1.svg";
import slideshow from "../src/images/avs-video-editor-final/cinema-slider/cards-frame/frame3.svg";
import file from "../src/images/avs-video-editor-final/cinema-slider/cards-frame/frame5.svg";
import disc from "../src/images/avs-video-editor-final/cinema-slider/cards-frame/frame6.svg";
import { onPhone } from "../.storybook/states";

const FORMATS = "Edit & save video files in AVI, VOB, MP4, DVD, WMV, 3GP, MOV, MKV, using popular codecs H264, MPEG-4, H263 etc Process video with different frame sizes";

export default {
  title: "Product page/Content card",
  component: GroupCard,
  parameters: { layout: "fullscreen" },
};

export const Cards = {
  render: (args, { t }) => (
    <GroupCard>
      <GroupCard.Text align="center" as="h5" color={tokens.textSlate} fontWeight={700} fontSize={28}>{t("Work with all formats")}</GroupCard.Text>
      <GroupCard.GridRow>
        {[[formats, "All key video formats and codecs"], [slideshow, "Creating slideshows"]].map(([icon, title]) => (
          <GroupCard.GridColumn sm="2" xl="2" key={title}>
            <GroupCard.Card>
              <GroupCard.CardImage style={{ backgroundImage: `url(${icon})` }} />
              <GroupCard.CardTitle>{t(title)}</GroupCard.CardTitle>
              <GroupCard.CardDescription>{t(FORMATS)}</GroupCard.CardDescription>
            </GroupCard.Card>
          </GroupCard.GridColumn>
        ))}
      </GroupCard.GridRow>
    </GroupCard>
  ),
};

export const CenteredCards = {
  render: (args, { t }) => (
    <GroupCard>
      <GroupCard.GridRow>
        {[[file, "Save to file"], [disc, "Save to disc"]].map(([icon, title]) => (
          <GroupCard.GridColumn sm="2" lg="2" key={title}>
            <GroupCard.CardCenter>
              <GroupCard.CardImageCenter style={{ backgroundImage: `url(${icon})` }} />
              <GroupCard.CardTitleCenter>{t(title)}</GroupCard.CardTitleCenter>
              <GroupCard.CardDescriptionCenter>{t(FORMATS)}</GroupCard.CardDescriptionCenter>
            </GroupCard.CardCenter>
          </GroupCard.GridColumn>
        ))}
      </GroupCard.GridRow>
    </GroupCard>
  ),
};

export const CardsOnPhone = { ...Cards, ...onPhone };
