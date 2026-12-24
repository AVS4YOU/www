import React from "react";
import Text from '../text';
import PageContentWrapper from "../page-content-wrapper";
import VideoEditorSlider from '../cinema-slider';
import CinemaSlider from '../cinema-slider-redactor';
import Button from '../button';
import { getDownloadLinks } from '../download-links';
import {GroupCard} from '../content-card/card-index';
import tokens from "../../styles/tokens";

import BackGroundImage from '../../images/avs-video-editor-final/fon-image.png';

import FormatsIcon from '../../images/avs-video-editor-final/cinema-slider/cards-frame/frame1.svg';
import CaptureIcon from '../../images/avs-video-editor-final/cinema-slider/cards-frame/frame2.svg';
import SlideshowIcon from '../../images/avs-video-editor-final/cinema-slider/cards-frame/frame3.svg';
import SoundtrackIcon from '../../images/avs-video-editor-final/cinema-slider/cards-frame/frame4.svg';
import FileIcon from '../../images/avs-video-editor-final/cinema-slider/cards-frame/frame5.svg';
import DiscIcon from '../../images/avs-video-editor-final/cinema-slider/cards-frame/frame6.svg';
import Frame7Icon from '../../images/avs-video-editor-final/cinema-slider/cards-frame/frame7.svg';
import Frame8Icon from '../../images/avs-video-editor-final/cinema-slider/cards-frame/frame8.svg';

// Blocks of the pages about AVS Video Editor: avs-video-editor-year, avs-video-editor-unlimited and
// video-editing-software.

export const videoEditorDownloadHref = getDownloadLinks("AVSVideoEditor").x64;

// The same rules as _main-page.scss, for the styled block of the page video-editing-software.
// Delete together with that block.
export const mainPageStyles = (headerMarginBottom) => `
  .bodyHeader{
    text-align: center; 
  }

  .headerContentWrapper{
    max-width: 400px;
    padding-left:45%;
    font-family:${tokens.fontSans};
  }

  .headerBackground{
    position:relative;
    margin-bottom: ${headerMarginBottom};
  }

  .headerDescription{
    padding-top:15px;
    font-family:${tokens.fontSans};
  }

  .buttonsWrapper{
    margin-top:35px;
  }

  @media (min-width: 2150px) {
    .headerBackground{
      .fonImage{
        margin-bottom: 5%;
        top: -55px;
      }
    }
  }

  @media (max-width: ${tokens.bpTablet}) {
    .headerBackground {
      background-image: none;
      background-position: 0 0;
    }

    .fonImage{
      padding-top: 7%;
    }

    .headerDownloadButtons{
      .headerButtonsWrapper{
        margin: auto;
      }
    }
  }

  @media (max-width: ${tokens.bp1500}) {
    .headerBackground{
      .fonImage{
        padding-top: 8%;
      }
    }
  }

  @media (max-width: 1480px) {
    .fonImage{
      padding-top: 7%;
    }
    .headerText{
      line-height: 53px;
      font-size: 47px;
    }
    .headerContentWrapper{
      padding-top: 115px;
      padding-bottom: 160px;
    }

    .headerDownloadButtons{
      margin-top:22px;
    }
  }

  @media (max-width: 1290px) {
    .headerBackground{
      .fonImage{
        right: -5%;
      }
    }
  }

  @media (max-width: ${tokens.bpLaptop}) {
    .headerBackground{
      .fonImage{
        right: -35%;
      }
    }
  }

  @media (max-width: 1150px) {
    .headerBackground{
      .fonImage{
        right: -40%;
      }
    }
  }
`;

export const KeyFeatures = ({ t, style }) => (
  <div className="HeaderListItemTable" style={style}>
    <div className="HeaderListItem35">
      <Text className="ListItem">{t("All key formats supported")}</Text>
      <Text className="ListItem">{t("User-friendly Timeline/Storyboard")}</Text>
      <Text className="ListItem">{t("Trim, cut, split, merge, rotate")}</Text>
    </div>
    <div className="HeaderListItem">
      <Text className="ListItem">{t("300+ modern video effects")}</Text>
      <Text className="ListItem">{t("Video recording and capturing")}</Text>
      <Text className="ListItem">{t("Exporting & publishing")}</Text>
    </div>
  </div>
);

const FormatCard = ({ icon, title, children }) => (
  <GroupCard.GridColumn sm='2' xl='2'>
    <GroupCard.Card>
      <GroupCard.CardImage style={{ backgroundImage: `url(${icon})`}}></GroupCard.CardImage>
      <GroupCard.CardTitle>{title}</GroupCard.CardTitle>
      <GroupCard.CardDescription>{children}</GroupCard.CardDescription>
    </GroupCard.Card>
  </GroupCard.GridColumn>
);

const SaveCard = ({ icon, title, children }) => (
  <GroupCard.GridColumn sm='2' lg='2'>
    <GroupCard.CardCenter>
      <GroupCard.CardImageCenter style={{ backgroundImage: `url(${icon})`}}></GroupCard.CardImageCenter>
      <GroupCard.CardTitleCenter>{title}</GroupCard.CardTitleCenter>
      <GroupCard.CardDescriptionCenter>{children}</GroupCard.CardDescriptionCenter>
    </GroupCard.CardCenter>
  </GroupCard.GridColumn>
);

const CardsHeading = ({ children }) => (
  <GroupCard.Text align="center" className="headerDescription" as="h5" color={tokens.textSlate} fontWeight={700} fontSize={28}>{children}</GroupCard.Text>
);

// What the program does: cards of formats, sliders of editing and of effects, cards of saving.
//   transformationText   description of the effect "Transformation"
//   saveIconsAreSwapped  the pictures of "Save to devices" and "Save for Web" change places
export const VideoEditorFeatures = ({ t, transformationText, saveIconsAreSwapped }) => (
  <>
    <GroupCard>
      <CardsHeading>{t("Work with all formats")}</CardsHeading>
      <GroupCard.GridRow>
        <FormatCard icon={FormatsIcon} title={t("All key video formats and codecs")}>{t("Edit & save video files in AVI, VOB, MP4, DVD, WMV, 3GP, MOV, MKV, using popular codecs H264, MPEG-4, H263 etc Process video with different frame sizes")}: {t("HD, Full HD, 2K Quad HD, 4K Ultra HD and DCI 4K")}</FormatCard>
        <FormatCard icon={CaptureIcon} title={t("Video capturing and recording")}>{t("Transfer video from DV/HDV cameras, webcams or VHS cameras Record media files from your PC screen")}</FormatCard>
        <FormatCard icon={SlideshowIcon} title={t("Creating slideshows")}>{t("Make slideshows with your photos BMP, JPEG, PNG, TIFF, GIF, ICO, WMF, EMF, PCX, TGA, RAS, PSD formats are supported")}</FormatCard>
        <FormatCard icon={SoundtrackIcon} title={t("Adding soundtracks")}>{t("Record voice and add your favourite audio tracks Adjust audio applying different effects")}: {t("Amplify,  Noise Removal,  Equalizer,  Normalize,  Compressor,  Pitch Shift")}</FormatCard>
      </GroupCard.GridRow>
    </GroupCard>

    <CinemaSlider
      NameButtonTrim={t("Trim")}
      NameButtonCrop={t("Crop")}
      NameButtonSplit={t("Split")}
      NameButtonJoin={t("Join")}
      headerDescription={t("Trim, crop, split and join videos")}
      headerDescriptionSlider={t("Detect scenes and cut out the unnecessary ones with Trim and MutiTrim options Change the video aspect ratio and get rid of the black bars with Crop Scale Just drag clips to the timeline in order to join them")}
    />

    <VideoEditorSlider
      headerDescription={t("Make breathtaking videos with effects and transitions")}
      headerDescriptionSlider={t("Apply more than 300 modern video effects Switch between Timeline and Storyboard to add and manage video effects and transitions with ease")}
      SliderImages={[
        { title: t("Transitions"), desc: t("Add transitions to create visual effects between clips") },
        { title: t("Transformation"), desc: transformationText },
        { title: t("Text and Graphics"), desc: t("Add static and animated captions and shapes") },
        { title: t("Video overlay"), desc: t("Make a picture in picture effect easily") },
        { title: t("Video stabilization"), desc: t("Fix shaky footages with video stabilization") },
        { title: t("Chroma Key"), desc: t("Change your background with Chroma Key effect") },
        { title: t("Colour correction"), desc: t("Make adjustments automatically or apply one of the colour effect") },
        { title: t("Freeze Frame"), desc: t("Make a still shot from your video clip") },
        { title: t("Playback Speed"), desc: t("Correct too slow or too fast episodes speeding up or slowing down your clips") },
        { title: t("Special effects"), desc: t("Imitate faded photos and old movie, turn your film into a hand-drawn sketch or watercolour painting, and do even more") },
      ]}
      affilateImage={[
        t("Transitions"), t("Transformation"), t("Text & Graphics"), t("Video overlay"), t("Video stabilization"),
        t("Chroma Key"), t("Colour correction"), t("Freeze Frame"), t("Playback Speed"), t("Special effects"),
      ].map((nameAffilate) => ({ nameAffilate }))}
    />

    <GroupCard>
      <CardsHeading>{t("Save to computer or devices")},<br /> {t("burn discs or upload to social media networks")}</CardsHeading>
      <GroupCard.GridRow>
        <SaveCard icon={FileIcon} title={t("Save to file")}>{t("Save an  MP4, DVD, MOV, AVI, MPEG, WMV,  MKV,  M2TS,  TS, GIF video file onto your computer hard disk drive")}</SaveCard>
        <SaveCard icon={DiscIcon} title={t("Save to disc")}>{t("Create a DVD-video or Blu-ray disc with a menu, or a DivX & Xvid disc compatible with most up-to-date hardware DVD players")}</SaveCard>
        <SaveCard icon={saveIconsAreSwapped ? Frame8Icon : Frame7Icon} title={t("Save to devices")}>{t("Create a video for mobile phones or gaming consoles such as Apple iPod, Apple iPhone, Apple iPad, Sony PSP, Android and BlackBerry and upload it right to the device")}</SaveCard>
        <SaveCard icon={saveIconsAreSwapped ? Frame7Icon : Frame8Icon} title={t("Save for Web")}>{t("Save video into Flash or WebM format and upload to the popular web services")}: {t("YouTube, Facebook, Telly, Dailymotion, Flickr and Dropbox")}</SaveCard>
      </GroupCard.GridRow>
    </GroupCard>
  </>
);

export const BecomeAnExpert = ({ t, buttonId }) => (
  <div className="headerBackground">
    <div className="fonImage">
      <img className="fonImage" src={BackGroundImage} alt=""/>
    </div>
    <PageContentWrapper>
      <div id="headerCoupon" className="headerContentWrapper">
        <Text align="left" color={tokens.textSlate} fontWeight={600} className="headerDescription" as="h5" fontSize={30}>{t("Become an expert in video editing right now")}:</Text>
        <div className="buttonsWrapper">
          <Button
            className="mainButton"
            fontSize={18}
            padding="16px 43px"
            style={{backgroundColor:tokens.orangeRed}}
            textTransform="uppercase"
            id={buttonId}
            href={videoEditorDownloadHref}>
              {t("Download now")}</Button>
        </div>
      </div>
    </PageContentWrapper>
  </div>
);
