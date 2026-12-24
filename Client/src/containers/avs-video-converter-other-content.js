import React from "react";
import Link from '../components/link';
import { Trans } from "react-i18next";
import Text from '../components/text';
import FreeFlag from '../components/free-flag';
import PageContentWrapper from "../components/page-content-wrapper";
import PanelCollapse from "../components/panel-collapse";
import ContentRowItem from '../components/content-row-item';
import AiPluginsBlock from '../components/ai-plugins-block';
import ReviewScreen from '../components/review-screen';
import { videoConverterReviews } from '../components/review-screen/reviews';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import HeaderDownloadButtons from '../components/header-download-buttons';
import DownloadScrollButton from '../components/download-scroll-button';
import ImageGQL from '../components/image-gql';
import {VideoConverter, shortVersion} from '../../static/products-info';
import ScrollUpButton from '../components/scroll-up-button';
import { ScrollLinks, TrustpilotButton, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";
import "../styles/avs-video-converter.less";
import styled from 'styled-components';

import awardChip from '../images/main-page/awards/award-chip.png'
import awardSoft from '../images/main-page/awards/softonic-award.png'
import awardSoftChecker from '../images/avs-video-editor/award-softchecker.svg'
import awardCritical from '../images/avs-free-video-converter/award-criticalfiles.png'
import awardDownload from '../images/avs-free-video-converter/award-download3000.png'
import awardFilebuzz from '../images/avs-free-video-converter/award-filebuzz.png'
import awardFilecluster from '../images/avs-free-video-converter/award-filecluster.png'
import awardTops from '../images/avs-free-video-converter/award-topshareware.png'
import awardTucows from '../images/avs-free-video-converter/award-tucows.png'
import awardFDM from '../images/avs-free-video-converter/award-fdm-video-converter.png'
import tokens from "../styles/tokens";

const StyledContent = styled.div`
  .ListItem {
    padding-left: 15px;
  }
`;

export const AvsVideoConverterOtherContent = (props) => (
    <ProductPagesWrapper imageName="blue_background_main.jpg">
        <div className="headerBackground">
            <ImageGQL className="headerBackgroundImage" imageName="blue_background_main.png"
                      style={{position: "absolute"}}/>
            <PageContentWrapper>
                <div id="headerContentWrapper" className="headerContentWrapper">
                    <FreeFlag>{props.t("Free")}</FreeFlag>
                    <Text color={tokens.textOnDark} align="center" className="headerText" lineHeight="65px" fontSize={68}
                          fontWeight={600} as="h1"
                          style={{paddingBottom: "0px"}}>{props.t("AVS Video Converter")}</Text>
                    <Text color={tokens.textOnDark} align="center" className="headerDescription" as="h5" fontSize={28}
                          style={{paddingBottom: "60px"}}>{props.t("Free Video Converter for Windows")}</Text>
                    <Text color={tokens.textOnDark} align="center" className="headerDescription" as={props.t("h2")} fontSize={24}
                          fontWeight={400}
                          style={{paddingBottom: "20px"}}>{props.t("Convert to from video formats MP4, DVD, AVI, WMV,MOV, MPEG4, VOB, FLV, MKV, MTS, 2K QHD, 4K UHD and DCI 4K etc fast and easily")}</Text>
                    <Text color={tokens.textOnDark} align="center" className="headerDescription" as={props.t("h2")} fontSize={24}
                          fontWeight={400}>{props.t("Convert videos for iPhone, iPad, Android, Samsung, YouTube, Facebook, etc")}</Text>
                    <HeaderDownloadButtons
                        t={props.t}
                        mainHref="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
                        secondaryText="Windows 11/10/8/7"
                        backgroundColor="orange"
                        mainPadding="12px 37px"
                        margin="auto"
                        id="download-now1_avs-free-video-converter"
                    />
                </div>
            </PageContentWrapper>
            <ImageGQL className="headerImage" imageName={props.t("video converter en avs video converter png")}
                      style={{maxWidth: "1564px"}} alt="header-image"/>
            <ImageGQL className="headerImage mobile" imageName={props.t("video converter en avs video converter png")}
                      style={{maxWidth: "366px"}} alt="header-image-mobile"/>
        </div>
        <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain"/>
        <ScrollLinks t={props.t} page="avs-free-video-converter"/>

        <PageContentWrapper className="videoConverter">
            <AiPluginsBlock
                id="overview"
                newText={props.t("New")}
                introInline
                intro={
                    <Trans
                        i18nKey="ai_vc_intro"
                        components={[
                            <a key="0" className="aiLink" target="_blank" rel="noreferrer noopener" href="https://avs4you.github.io/" />,
                        ]}
                    />
                }
                features={[
                    { title: props.t("ai_text_to_video_title"), text: props.t("ai_vc_text_to_video_text") },
                    { title: props.t("ai_subtitles_title"), text: props.t("ai_vc_subtitles_text") },
                    { title: props.t("ai_vc_effects_title"), text: props.t("ai_vc_effects_text") },
                    { title: props.t("ai_save_online_title"), text: props.t("ai_vc_save_online_text") },
                ]}
                featureAs="h2"
                note={props.t("ai_save_online_note")}
                imageName={props.t("video converter convert video with ai png")}
                imageAlt={props.t("ai_plugins_title")}
                marketplaceText={props.t("ai_marketplace")}
                marketplaceId="plugins-marketplace_avs-free-video-converter"
            />
            <ContentRowItem
                imgLeft={true}
                asType={props.t("h2")}
                imageName={props.t("video converter convert all key2 jpg")}
                headerText={props.t("Сonvert all key video formats")}
            >
                <StyledContent><Text
                    className="ListItem">{props.t("Encode HD Video, AVI, MP4, DVD, VOB, WMV, Blu-ray, MPEG, MKV, FLV, H 264 codec, H 265 reading only and etc")}</Text>
                    <Text
                        className="ListItem">{props.t("Convert HD-camera recordings AVCHD, MPEG-2 HD, AVI HD, TOD/MOD, M2TS/MTS, etc")}</Text>
                    <Text
                        className="ListItem">{props.t("Convert HD, Full HD, 2K Quad HD, 4K Ultra HD and DCI 4K video using ultra new presets and enjoy high quality video playback")}</Text>
                    <a target="_blank" rel="noreferrer noopener"
                       id="supported-formats_avs-free-video-converter"
                       href={props.t("avs-free-video-converter-onlinehelp-avs4you")}>
                        <Text className="ListItem LinkItem" color={tokens.brandBlueLink} fontWeight={500}
                              fontSize={20}>{props.t("See a full list of all supported formats")}</Text>
                    </a></StyledContent>
            </ContentRowItem>

            <ContentRowItem
                imgLeft={false}
                imageName={props.t("video converter convert video easily3 jpg")}
                headerText={props.t("Convert video easily and fast")}
            >
                <Text
                    className="ListItem">{props.t("Use hardware acceleration for video decoding by means of video cards GPU  Intel HD Graphics or NVIDIA GeForce It is available for H 264 AVC, VC-1, MPEG-2, H 265 HEVC, VP8, VP9 codecs It speeds up preview and conversion processes significantly")}</Text>
                <Text
                    className="ListItem">{props.t("Use hardware Intel® Media decoder with Intel® Quick Sync Video technology only for Intel CPU with integrated Intel Graphics")}</Text>
                <Text
                    className="ListItem">{props.t("Use software Intel® Media decoder for AMD and old Intel processors")}</Text>
                <Text
                    className="ListItem">{props.t("You can use a common software decoder for all processors as an alternative")}</Text>
                <Text
                    className="ListItem">{props.t("Use Auto mode to choose the optimal decoder among common, hardware or software Intel® Media")}</Text>
                <Text
                    className="ListItem">{props.t("You can use NVIDIA CUDA® decoder with NVDEC/NVCUVID technology for NVIDIA video cards")}</Text>
            </ContentRowItem>

            <ContentRowItem
                imgLeft={true}
                imageName={props.t("vc convert a large number jpg")}
                headerText={props.t("Convert a large number of files at once")}
            >
                <Text
                    className="ListItem"><span>{props.t("Command Line Mode")}</span>{props.t("Automate routine work using ready conversion templates without clicking the program buttons manually")}
                </Text>
                <Text
                    className="ListItem"><span>{props.t("Batch Mode")}</span>{props.t("Save your time spent on video conversion by using a batch mode which allows you to convert a large number of video files at once with easy-to-use configurations")}
                </Text>
            </ContentRowItem>

            <ContentRowItem
                imgLeft={false}
                imageName={props.t("video converter edit your videos jpg")}
                headerText={props.t("Edit your videos before conversion")}
            >
                <Text
                    className="ListItem">{props.t("Split your videos into parts, by chapters, size and cut unnecessary scenes")}</Text>
                <Text className="ListItem">{props.t("Merge video files into one")}</Text>
                <Text className="ListItem">{props.t("Change the aspect ratio of your video")}</Text>
                <Text
                    className="ListItem">{props.t("Use basic video editing effects to make your videos more breathtaking")}</Text>
                <Text className="ListItem">{props.t("Convert video files with subtitles")}</Text>
                <Text className="ListItem">{props.t("Export audio and images from your video")}</Text>
                <Text className="ListItem footnote"
                      fontWeight={500}>{props.t("This feature is available in a full version")}</Text>
            </ContentRowItem>

            <ContentRowItem
                imgLeft={true}
                imageName={props.t("video converter slider popup3 jpg")}
                headerText={props.t("Convert and share videos on Web")}
            >
                <Text
                    className="ListItem"><span>{props.t("Save video to any format or modern gadgets")}</span>{props.t("Apple iPhone 11/XS/XR/X/8/7/SE, Apple iPad Pro, 2019, 2018, 2017, iPad Air 2 etc")}
                </Text>
                <Text
                    className="ListItem"><span>{props.t("Create DVD/Blu-ray discs")}</span>{props.t("Convert from to Blu-ray or DVD formats Cut, apply effects, add colorful DVD Blu-ray menus Split your movie into chapters and burn DVD Blu-ray discs")}
                </Text>
                <Text
                    className="ListItem"><span>{props.t("Convert videos for popular social platforms")}</span>{props.t("Use ready presets with most appropriate settings to convert video for YouTube, Facebook, Vimeo, DailyMotion, Telly, Flickr, Dropbox")}
                </Text>
            </ContentRowItem>
        </PageContentWrapper>

        <DownloadScrollButton className="buttonWrapper"
                              id="download-now2_avs-free-video-converter"
                              href="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
                              to="headerContentWrapper" textDownload={props.t("download now")} textGetCoupon={props.t("get 5 coupon code")}/>

        <div className="block-awards" style={{maxWidth: "100%"}}>
            <Text className="awards-title awardsProductPage" fontSize={28} fontWeight={600}
                  color={tokens.textBlack}>{props.t("Reviewed and highly rated by")}</Text>
            <div className="list-awards listAwardsConverter">
                <div className="awards-product-converter" style={{verticalAlign: "middle"}}><img src={awardSoft}/></div>
                <div className="awards-product-converter" style={{verticalAlign: "middle"}}><img src={awardCritical}/>
                </div>
                <div className="awards-product-converter" style={{verticalAlign: "middle"}}><img
                    src={awardSoftChecker}/></div>
                <div className="awards-product-converter" style={{verticalAlign: "middle"}}><img
                    style={{maxWidth: "130px"}} src={awardFDM}/></div>
                <div className="awards-product-converter" style={{verticalAlign: "middle"}}><img src={awardChip}/></div>
                <div className="awards-product-converter" style={{verticalAlign: "middle"}}><img src={awardDownload}/>
                </div>
                <div className="awards-product-converter" style={{verticalAlign: "middle"}}><img src={awardFilebuzz}/>
                </div>
            </div>
        </div>

        <div className="questions-wrapper">

            <Text as="h2" className="common__heading">
                {props.t("Frequently asked questions")}
            </Text>

            <div className="questions-block">
                <PanelCollapse className="panelCollapse" panelName={props.t("What is the best video editor for")}>
                    <div className="collapseContent">
                        <Text
                            className="hiddenText">{props.t("There are plenty of free video converters on the market but many of them are not completely free")}
                        </Text>
                    </div>
                </PanelCollapse>
                <PanelCollapse className="panelCollapse" panelName={props.t("Is AVS Video Converter absolutely free")}>
                    <div className="collapseContent">
                        <Text className="hiddenText">{props.t("Yes it is a free video converter")} <a
                            id="register_avs-free-video-converter"
                            href={props.t("hrefRegister")}>https://www.avs4you.com/register.aspx</a>{props.t("textAfterRegister")}
                        </Text>
                    </div>
                </PanelCollapse>
                <PanelCollapse className="panelCollapse" panelName={props.t("Can I convert HD and 4K video")}>
                    <div className="collapseContent">
                        <Text className="hiddenText">{props.t("AVS Video Converter supports HD")}
                        </Text>
                    </div>
                </PanelCollapse>
                <PanelCollapse className="panelCollapse" panelName={props.t("Can I convert many files at onc")}>
                    <div className="collapseContent">
                        <Text className="hiddenText">{props.t("AVS Video Converter offers batch conversion")} <a
                            id="guides1_avs-free-video-converter"
                            href={props.t("avs4you guides index")}>https://www.avs4you.com/guides/index.aspx</a>
                        </Text>
                    </div>
                </PanelCollapse>
                <PanelCollapse className="panelCollapse"
                               panelName={props.t("Can I define the conversion settings mysel")}>
                    <div className="collapseContent">
                        <Text
                            className="hiddenText">{props.t("If you are a novice we recommend you choosing among ready presets")}
                        </Text>
                    </div>
                </PanelCollapse>
                <PanelCollapse className="panelCollapse"
                               panelName={props.t("Is AVS Video Converter difficult for newbies")}>
                    <div className="collapseContent">
                        <Text className="hiddenText">
                            {props.t("It is really easy and user-friendly")} <a
                                id="guides2_avs-free-video-converter"
                                href={props.t("avs4you guides index")}
                            >
                                {props.t("guides")}
                            </a> {props.t("or find the necessary information in")} <a
                                id="knowledge_avs-free-video-converter"
                                href={props.t("onlinehelpVideoHref")}
                            >{
                                props.t("the knowledge center")}
                            </a>
                            {props.t("endLastQuestionnsConverter")}
                        </Text>
                    </div>
                </PanelCollapse>

            </div>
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
            style={{backgroundColor: tokens.surfaceGreyXs}}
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

        <div id="reviews" className="backgroundWrap" style={{marginTop: "0px;"}}>

            <ReviewScreen reviews={videoConverterReviews} />
            <TrustpilotButton t={props.t} id="review_avs-free-video-converter"/>
        </div>
    </ProductPagesWrapper>
);
