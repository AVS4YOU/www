import React from "react";
import { Trans } from "react-i18next";
import Link from '../components/link';
import Text from '../components/text';
import PageContentWrapper from "../components/page-content-wrapper";
import ContentRowItem from '../components/content-row-item';
import ReviewScreen from '../components/review-screen';
import { videoEditorReviews } from '../components/review-screen/reviews';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import {VideoEditor, shortVersion} from '../../static/products-info';
import Button from '../components/button';
import { ProductHeader, ScrollLinks, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";
import Star from '../images/main-page/icons/star.svg';

import tokens from "../styles/tokens";

  export const AvsVideoEditorCommonContent = (props) => (
        <ProductPagesWrapper>
          <ProductHeader
              t={props.t}
              title={props.t("AVS Video Editor")}
              description={props.t("Trim, cut, split, merge, rotate, mix videos 300+ innovative effects, transitions, overlays")}
              backgroundImage="blue_background_main.jpg"
              image={props.t("en avs video editor main png")}
              downloadHref="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
              downloadId="download-now1_avs-video-editor"
          />
          <ScrollLinks t={props.t}/>

          <PageContentWrapper>
            <ContentRowItem
                id="overview"
                imgLeft={false}
                imageName={props.t("generate video with ai png")}
                headerText={props.t("Generate video with AI")}
                newText={props.t("New")}
                aiPluginText={props.t("AI Plugin")}
                showFirstBlockBullets={true}
                secondHeaderText={props.t("Apply AI-driven effects")}
                showSecondBlockBullets={false}
                secondBlockContent={
                  <Text className="ListItem">
                    <Trans
                      i18nKey="Expand your creative toolkit with new AI-powered image"
                      components={[
                        <a key="0" target="_blank" href="https://avs4you.github.io" />,
                      ]}
                    />
                  </Text>
                }
            >
              <Text className="ListItem">{props.t("Generate short video clips")}</Text>
              <Text className="ListItem">{props.t("Create AI generated scenes")}</Text>
            </ContentRowItem>

            <ContentRowItem
                imgLeft={true}
                imageName={props.t("video editor slider3 jpg")}
                headerText={props.t("Work with all key formats and HD videos")}    
            >
              <Text className="ListItem">{props.t("Edit and save video in all popular formats MP4, DVD, AVI, MOV, VOB, WMV, MKV, FLV, WEBM, etc")}</Text>
              <Text className="ListItem">{props.t("Process video in any resolution HD, Full HD, 2K Quad HD, 4K Ultra HD and DCI 4K")}</Text>
              <Text className="ListItem">{props.t("Open, modify and save video using popular codeсs H 264, H 265  reading only , MPEG-4, etc")}</Text>
              <Text className="ListItem">{props.t("Speed up HD video editing due to the integrated video cache technology and hardware acceleration for video decoding by means of video cards GPU")}</Text>
              <Text className="ListItem">{props.t("Use new automatic presets for powerful computers")}</Text>
              <a id="supported-formats_avs-video-editor" target="_blank" rel="noreferrer noopener" href={props.t("avs-video-editor-onlinehelp-avs4you")}>
                <Text className="ListItem LinkItem" color={tokens.brandBlueLink} fontWeight={500} fontSize={20}>{props.t("See a full list of all supported formats")}</Text>
              </a>
            </ContentRowItem>
           
            <ContentRowItem 
                imgLeft={false}
                imageName={props.t("video editor slider4 jpg")}
                headerText={props.t("Record your video")}   
            >
              <Text className="ListItem">{props.t("Transfer video from DV/HDV cameras, webcams or VHS cameras")}</Text>
              <Text className="ListItem">{props.t("Record media files from your PC screen")}</Text>
              <Text className="ListItem">{props.t("Give a new life to old VHS tapes")}</Text>
            </ContentRowItem>

            <ContentRowItem 
              imgLeft={true}
              imageName={props.t("video editor slider5 jpg")}
              headerText={props.t("Make your video look professional")}    
            >
              <Text className="ListItem">{props.t("Cut out a particular scene or remove shaky and unnecessary parts")}</Text>
              <Text className="ListItem">{props.t("Split videos regardless of both the video size and formats")}</Text>
              <Text className="ListItem">{props.t("Join as many video files as you want")}</Text>
              <Text className="ListItem">{props.t("Fix up any white balancing issues and color mismatches with color tuning")}</Text>
              <Text className="ListItem">{props.t("Fix a shaky footage with video stabilization")}</Text>
              <Text className="ListItem">{props.t("Use chroma key effect to change your background")}</Text>
            </ContentRowItem>

            <ContentRowItem 
                imgLeft={false}
                imageName={props.t("video editor slider2 jpg")}
                headerText={props.t("Make vivid slideshows")}   
            >
              <Text className="ListItem">{props.t("Import images, add your voice or favourite audio tracks")}</Text>
              <Text className="ListItem">{props.t("Insert captions, visual effects and transitions")}</Text>
              <Text className="ListItem">{props.t("Create personal and corporate slideshows easily")}</Text>
            </ContentRowItem>

            <ContentRowItem
                imgLeft={true}
                imageName={props.t("video editor slider6 jpg")}
                headerText={props.t("Share your video")}    
            >
              <Text className="ListItem">{props.t("Save the newly-made video in the desired format on your computer")}</Text>
              <Text className="ListItem">{props.t("Adjust video for your iOS and Android devices")}</Text>
              <Text className="ListItem">{props.t("Create video for YouTube, Video and other video hosting websites")}</Text>
              <Text className="ListItem">{props.t("Publish your creative work in social networks")}</Text>
            </ContentRowItem>
          </PageContentWrapper>
          <div id="reviews" className="backgroundWrapper">
            <ReviewScreen reviews={videoEditorReviews} />
            <Button className="trustButton" style={{margin: "auto", display: "table"}}
                    id="review_avs-video-editor"
                    href="https://www.trustpilot.com/review/www.avs4you.com" 
                    color={tokens.textOnDark}>
                    {props.t("Review us on")} <img src={Star} alt="star" style={{filter: "brightness(5)"}}/> {props.t("Trustpilot")}
            </Button>
          </div>
          <Text id="screenshotsCarousel" className="carouselHeader" as="h2">{props.t("AVS Video Editor 97", {version: shortVersion(VideoEditor.version)})}</Text>
          <ScreenshotsCarousel
            imageNames={[props.t("video editor slider1 jpg"), props.t("video editor slider2 jpg"), props.t("video editor slider3 jpg"), props.t("video editor slider4 jpg"), props.t("video editor slider5 jpg"), props.t("video editor slider6 jpg")]}
            imageNamesPopup={[props.t("video editor slider1 jpg"), props.t("video editor slider2 jpg"), props.t("video editor slider3 jpg"), props.t("video editor slider4 jpg"), props.t("video editor slider5 jpg"), props.t("video editor slider6 jpg")]}
            altText={["slideCarousel1", "slideCarousel2", "slideCarousel3"]}
          />
          <PageContentWrapper>
            <DownloadInfo
                t={props.t}
                size={<>{VideoEditor.size} MB</>}
                version={VideoEditor.version}
                xpLink={<Link id="xp-vista-downloads_avs-video-editor" to="/downloads.aspx">Windows XP / Vista</Link>}
            />
            <ProductDownloadButton
                t={props.t}
                id="download-now2_avs-video-editor"
                href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
                licenseId="license-agreement_avs-video-editor"
            />
          </PageContentWrapper>
          <TechnicalSpecification
              t={props.t}
              minimum={[
                  [props.t("Processor"), props.t("AMD / Intel Core 2 Duo compatible at 3 GHz or higher")],
                  [props.t("RAM"), props.t("2 GB or higher")],
                  [props.t("Video"), props.t("Intel HD Graphics, NVIDIA GeForce, AMD Radeon Graphics")],
                  [props.t("Sound"), props.t("Windows compatible sound card")],
                  [props.t("CD recorder"), props.t("32-bit color depth")],
                  [props.t("DVD recorder"), props.t("for importing from DVD and creating Video DVD")],
                  [props.t("Video capture device"), props.t("required for capturing")],
                  [props.t("Windows Media Player"), props.t("11 or higher for WMV video playback")],
                  [props.t("DirectX"), props.t("Microsoft DirectX 90c or later")],
              ]}
              recommended={[
                  [props.t("Operating system"), props.t("Windows 11/Windows 10/Windows 8.x/Windows 7")],
                  [props.t("Processor"), props.t("Quad core (Intel Core i5 series or AMD equivalent)")],
                  [props.t("RAM"), props.t("4 GB or higher")],
                  [props.t("Video"), props.t("Intel HD Graphics, NVIDIA GeForce recommended for hardware acceleration")],
                  [props.t("Sound"), props.t("Windows 10/Windows 8x/Windows 7 compatible sound card")],
              ]}
          />
        </ProductPagesWrapper>
    );
