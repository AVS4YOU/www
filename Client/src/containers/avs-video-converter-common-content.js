import React from "react";
import { Trans } from "react-i18next";
import Link from '../components/link';
import Text from '../components/text';
import FreeFlag from '../components/free-flag';
import PageContentWrapper from "../components/page-content-wrapper";
import ContentRowItem from '../components/content-row-item';
import ReviewScreen from '../components/review-screen';
import { videoConverterReviews } from '../components/review-screen/reviews';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import { ProductHeader, ScrollLinks, TrustpilotButton, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";
import {VideoConverter, shortVersion} from '../../static/products-info';
import "../styles/avs-video-converter.less";

import tokens from "../styles/tokens";

export const AvsVideoConverterCommonContent = (props) => (
  <ProductPagesWrapper imageName="blue_background_main.jpg">
  <ProductHeader
      t={props.t}
      flag={<FreeFlag>{props.t("Free")}</FreeFlag>}
      title={props.t("AVS Video Converter")}
      description={props.t("Convert to from video formats MP4, DVD, AVI, WMV,MOV, MPEG4, VOB, FLV, MKV, MTS, 2K QHD, 4K UHD and DCI 4K etc fast and easily")}
      descriptionAs={props.t("h22")}
      backgroundImage="blue_background_main.png"
      image={props.t("video converter en avs video converter png")}
      mobileImageStyle={{maxWidth: "366px"}}
      downloadHref="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
      downloadId="download-now1_avs-free-video-converter"
  />
  <ScrollLinks t={props.t}/>

  <PageContentWrapper className="videoConverter">
    <ContentRowItem
        id="overview"
        imgLeft={false}
        asType={props.t("h2")}
        newText={props.t("New")}
        imageName={props.t("video converter convert video with ai png")}
        headerText={props.t("Convert video with AI")}
        showFirstBlockBullets={false}
        secondHeaderText={props.t("Add new AI–generated effects")}
        showSecondBlockBullets={false}
        secondBlockContent={
            <Text className="ListItem">
                <Trans
                    i18nKey="Add AI-powered image and video effects while preparing your video"
                    components={[
                        <a key="0" target="_blank" href="https://avs4you.github.io" />,
                    ]}
                />
            </Text>
        }
    >
        <Text className="ListItem">{props.t("Go from a text idea to a perfectly formatted video")}</Text>
    </ContentRowItem>

    <ContentRowItem 
        imgLeft={true}
        asType={props.t("h2")}
        imageName={props.t("video converter convert all key2 jpg")}
        headerText={props.t("Сonvert all key video formats")}    
    >
      <Text className="ListItem">{props.t("Encode HD Video, AVI, MP4, DVD, VOB, WMV, Blu-ray, MPEG, MKV, FLV, H 264 codec, H 265 reading only and etc")}</Text>
      <Text className="ListItem">{props.t("Convert HD-camera recordings AVCHD, MPEG-2 HD, AVI HD, TOD/MOD, M2TS/MTS, etc")}</Text>
      <Text className="ListItem">{props.t("Convert HD, Full HD, 2K Quad HD, 4K Ultra HD and DCI 4K video using ultra new presets and enjoy high quality video playback")}</Text>
      <a target="_blank" rel="noreferrer noopener"  href={props.t("avs-free-video-converter-onlinehelp-avs4you")} id="supported-formats_avs-free-video-converter">
        <Text className="ListItem LinkItem" color={tokens.brandBlueLink} fontWeight={500} fontSize={20}>{props.t("See a full list of all supported formats")}</Text>
      </a>
    </ContentRowItem>

    <ContentRowItem 
        imgLeft={false}
        imageName={props.t("video converter convert video easily3 jpg")}
        headerText={props.t("Convert video easily and fast")}   
    >
      <Text className="ListItem">{props.t("Use hardware acceleration for video decoding by means of video cards GPU  Intel HD Graphics or NVIDIA GeForce It is available for H 264 AVC, VC-1, MPEG-2, H 265 HEVC, VP8, VP9 codecs It speeds up preview and conversion processes significantly")}</Text>
      <Text className="ListItem">{props.t("Use hardware Intel® Media decoder with Intel® Quick Sync Video technology only for Intel CPU with integrated Intel Graphics")}</Text>
      <Text className="ListItem">{props.t("Use software Intel® Media decoder for AMD and old Intel processors")}</Text>
      <Text className="ListItem">{props.t("You can use a common software decoder for all processors as an alternative")}</Text>
      <Text className="ListItem">{props.t("Use Auto mode to choose the optimal decoder among common, hardware or software Intel® Media")}</Text>
      <Text className="ListItem">{props.t("You can use NVIDIA CUDA® decoder with NVDEC/NVCUVID technology for NVIDIA video cards")}</Text>
    </ContentRowItem>

    <ContentRowItem 
      imgLeft={true}
      imageName={props.t("vc convert a large number jpg")}
      headerText={props.t("Convert a large number of files at once")}    
    >
      <Text className="ListItem"><span>{props.t("Command Line Mode")}</span>{props.t("Automate routine work using ready conversion templates without clicking the program buttons manually")}</Text>
      <Text className="ListItem"><span>{props.t("Batch Mode")}</span>{props.t("Save your time spent on video conversion by using a batch mode which allows you to convert a large number of video files at once with easy-to-use configurations")}</Text>
    </ContentRowItem>

    <ContentRowItem 
        imgLeft={false} 
        imageName={props.t("video converter edit your videos jpg")}
        headerText={props.t("Edit your videos before conversion")}   
    >
      <Text className="ListItem">{props.t("Split your videos into parts, by chapters, size and cut unnecessary scenes")}</Text>
      <Text className="ListItem">{props.t("Change the aspect ratio of your video")}</Text>
      <Text className="ListItem">{props.t("Use basic video editing effects to make your videos more breathtaking")}</Text>
      <Text className="ListItem">{props.t("Convert video files with subtitles")}</Text>
      <Text className="ListItem">{props.t("Export audio and images from your video")}</Text>
      <Text className="ListItem footnote" fontWeight={500}>{props.t("This feature is available in a full version")}</Text>
    </ContentRowItem>

    <ContentRowItem
        imgLeft={true}
        imageName={props.t("video converter slider popup3 jpg")}
        headerText={props.t("Convert and share videos on Web")}
    >
      <Text className="ListItem"><span>{props.t("Save video to any format or modern gadgets")}</span>{props.t("Apple iPhone 11/XS/XR/X/8/7/SE, Apple iPad Pro, 2019, 2018, 2017, iPad Air 2 etc")}<br/> {props.t("Samsung Galaxy S20/S10/S9/S8/S7, A51/A50/A71/A70, Galaxy Note 10/9/8/5, Galaxy Tab S6/S5e/S4/S3, Samsung UHD/SUHD TV, Sony PlayStation 4 Pro (PS4 Pro), Sony PlayStation Vita (PS Vita)")} <br/> {props.t("Microsoft Xbox One, Xbox One S, Xbox One X, Sony Xperia 1/XZ3/XZ2/XZ1, XZ2/XZ1 Compact.")}</Text>
      <Text className="ListItem"><span>{props.t("Create DVD/Blu-ray discs")}</span>{props.t("Convert from to Blu-ray or DVD formats Cut, apply effects, add colorful DVD Blu-ray menus Split your movie into chapters and burn DVD Blu-ray discs")}</Text>
      <Text className="ListItem"><span>{props.t("Convert videos for popular social platforms")}</span>{props.t("Use ready presets with most appropriate settings to convert video for YouTube, Facebook, Vimeo, DailyMotion, Telly, Flickr, Dropbox")}</Text>
    </ContentRowItem>
  </PageContentWrapper>
  
  <div id="reviews" className="backgroundWrapper">
  <ReviewScreen reviews={videoConverterReviews} />
    <TrustpilotButton t={props.t} id="review_avs-free-video-converter"/>
  </div>
  <Text id="screenshotsCarousel" className="carouselHeader" as="h2">AVS Video Converter {shortVersion(VideoConverter.version)}</Text>


  <ScreenshotsCarousel 
    maxWidth={734}
    maxWidthPopup={734}
    imageNames={[props.t("video converter slider1 jpg"), props.t("video converter slider2 jpg"), props.t("video converter slider3 jpg"), props.t("video converter slider4 jpg"), props.t("video converter slider5 jpg")]}
    imageNamesPopup={[props.t("video converter slider1 jpg"), props.t("video converter slider2 jpg"), props.t("video converter slider3 jpg"), props.t("video converter slider4 jpg"), props.t("video converter slider5 jpg")]}
    altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4", "slideCarousel5"]}
    
  />
  <PageContentWrapper>
    <DownloadInfo
        t={props.t}
        size={<>{VideoConverter.size} MB</>}
        version={VideoConverter.version}
        xpLink={<Link id="xp-vista-downloads_avs-free-video-converter" to="/downloads.aspx">Windows XP / Vista</Link>}
    />
    <ProductDownloadButton
        t={props.t}
        id="download-now2_avs-free-video-converter"
        href="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
        licenseId="license-agreement_avs-free-video-converter"
    />
  </PageContentWrapper>
  <TechnicalSpecification
      t={props.t}
      headingAs={props.t("h3")}
      minimum={[
          [props.t("Processor"), props.t("AMD / Intel Core 2 Duo compatible at 3 GHz or higher")],
          [props.t("RAM"), props.t("2 GB or higher")],
          [props.t("Video"), props.t("Intel HD Graphics, NVIDIA GeForce, AMD Radeon Graphics")],
          [props.t("Sound"), props.t("Windows compatible sound card")],
          [props.t("DVD recorder"), props.t("for importing from DVD and creating Video DVD")],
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
      noteMark="* "
  />
</ProductPagesWrapper>
);
