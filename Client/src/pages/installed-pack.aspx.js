import React from "react";
import withI18next from "../components/withI18next";
import Text from '../components/text';
import SingleCell from "../components/single-cell";
import ImageGQL from "../components/image-gql";
import { InstalledPage, HelpfulResources } from "../components/installed-page";
import ScrollTools from '../components/scroll-tools';
import "../styles/installed-pack.less";
import BenefitsCarousel from '../components/benefits-carousel';
import NextLink from 'next/link';
import styled from 'styled-components';
import bg from '../images/installed-pack/button.png'
import tokens from "../styles/tokens";

const LogoWrapper = styled.div`
    width: 69px;
    height: 60px;
    display: table;
`;

const GetItNowLink = styled.a`
  padding: 10px;
  font-size: ${tokens.fontSize20};
  font-weight: ${tokens.fontWeightRegular};
  
  text-transform: none;
  line-height: normal;
  background: url(${bg}) no-repeat;
  background-color: transparent;
  background-position: 50% 0;
  color: ${tokens.textOnDark};
  
  box-sizing: border-box;
  
  width: 215px;
  display: block;
  margin: 40px auto 0;
  
  &:hover {
    text-decoration: none;
  }
`

const installedPack = ({ t, pageContext }) => (
  <InstalledPage
    t={t}
    pageContext={pageContext}
    name="pack"
    source="Pack"
    title={t("AVS4YOU best software for processing video audio image")}
  >
    {(hrefUnlim) => (
      <>
        <div className="header">
          <ImageGQL className="headerBackgroundImage" imageName="installed-pack-header.jpg" style={{position: "absolute", height: "665px"}}/>
            <div className="header__body">
            <div className="avs-logo">
          <NextLink className="headerLogo" href="/" prefetch={false} id="main_installed-pack">
              <LogoWrapper href="/">
              </LogoWrapper>
          </NextLink>
          </div>
              <Text as="h1" className="header__heading installed">{t("Thank you for installing AVS4YOU Installation Package")}</Text>
                <div className="landing-block"><div className="landing-one-offer-block"><Text className="text-landing-box-gray">{t("AVS4YOU Unlimited Subscription")}</Text>
                <div className="after-text-box"></div>
                <Text className="text-info-landing-box-gray">{t("Timelimited offer")}</Text>
                <Text className="header__old__price">{t("199")}</Text>
                <div className="header__buy__gray" style={{boxSizing: 'border-box'}}><Text as="h2" className="header__buy__now">{t("Buy")}</Text></div>
                <div className="landing-one-offer-block-cross"></div>
                </div>
                <div className="landing-two-offer-block"><Text as="h3" className="text-landing-box">{t("AVS4YOU Unlimited Subscription")}</Text>
                <div className="after-text-box"></div>
                <Text as="h4" className="text-info-landing-box">{t("24hour exclusive offer")}</Text>
                <Text as="h4" className="header__new__price">{t("59")}</Text>
                    <table style={{margin: '0 auto'}}>
                        <SingleCell>
                            <GetItNowLink id="get-it-now_installed-pack" href={t(hrefUnlim)}>
                                {t("Get It Now")}
                            </GetItNowLink>
                        </SingleCell>
                    </table>
                </div></div>
            </div>
        </div>
        <div className="body-company">
          <Text as="h2" className="common__heading">{t("Why you will love AVS4YOU")}</Text>
          <BenefitsCarousel infinity className="benefitsCarousel" centerSlide={3}>
          <div  className="carouselItem export">
              <Text>{t("100% secure adfree virusfree")}</Text>
            </div>
            <div  className="carouselItem support">
              <Text>{t("5 professional multimedia programs in 1 package")}</Text>
            </div>
            <div className="carouselItem unlimited">
              <Text>{t("Unlimited access to the program")}</Text>
            </div>
            <div  className="carouselItem noWatermark">
              <Text>{t("No watermark")}</Text>
            </div>
            <div  className="carouselItem free">
              <Text>{t("Free upgrades")}</Text>
              </div>
            <div  className="carouselItem cut">
              <Text>{t("Free technical support")}</Text>
            </div>
          </BenefitsCarousel >
        </div>

        <div className="contact-body">
          <div className="contact-body__max-width">
            <Text as="h2" className="common__heading">
            {t("Get 5 professional multimedia tools for audio and video processing")}
            </Text>
            <div className="contact-body__wrapper">
            </div>
          </div>
        </div>
        <div className="contact-body">

          <ScrollTools className="scrollTools">
            <div className="leftSide">
                <div className="scrollItem">
                    <div className="trigger" id="trigger" />
                    <div className="textItem">
                        <Text as="h3" className="textItem__heading">AVS Video Editor</Text>
                        <Text className="textItem__paragraph">{t("Make your home videos look professional with a full set of video editing tools")}.</Text>
                        <Text className="textItem__paragraph">{t("Play with 300 effects and transitions")}.</Text>
                    </div>
                </div>
                <div id="trigger1" />
                <div className="scrollItem">
                    <div className="textItem">
                        <Text as="h3" className="textItem__heading">AVS Video Converter</Text>
                        <Text className="textItem__paragraph">{t("Easily convert videos to all key formats MP4 MPEG DVD WMV AVI HDV 60 more")}.</Text>
                        <Text className="textItem__paragraph">{t("Use customized profiles for video playback on any device")}.</Text>
                    </div>
                </div>
                <div id="trigger2" />
                <div className="scrollItem">
                    <div className="textItem">
                        <Text as="h3" className="textItem__heading">AVS Video ReMaker</Text>
                        <Text className="textItem__paragraph">{t("Edit video files without reencoding and quality loss Cut delete unwanted parts change scene sequence")}.</Text>
                        <Text className="textItem__paragraph">{t("Burn video to DVD or Blu discs")}.</Text>
                    </div>
                </div>
                <div id="trigger3" />
                <div className="scrollItem">
                    <div className="textItem">
                        <Text as="h3" className="textItem__heading">AVS Audio Converter</Text>
                        <Text className="textItem__paragraph">{t("Convert your audio files between various formats MP3 WAV WMA M4A FLAC and others")}.</Text>
                        <Text className="textItem__paragraph">{t("Create your own audiobooks")}.</Text>
                    </div>
                </div>
                <div id="trigger4" />
                <div className="scrollItem">
                <div className="trigger" id="trigger5" />
                    <div className="textItem">
                        <Text as="h3" className="textItem__heading">AVS Audio Editor</Text>
                        <Text className="textItem__paragraph">{t("Enhance your audio with special effects and filters Record audio data from various inputs")}.</Text>
                        <Text className="textItem__paragraph">{t("Save audio files to popular audio formats")}.</Text>
                    </div>
                </div>
            </div>
          </ScrollTools>

        </div>

        <HelpfulResources
          t={t}
          name="pack"
          tipsId="tips_installed-packr"
          knowledgeHref="https://onlinehelp.avs4you.com/index.aspx"
          tipsHref="https://www.avs4you.com/guides/index.aspx"
          supportHref="https://support.avs4you.com/login.aspx?_ga=2.17915129.1345987683.1595154508-193195073.1594635509"
        />
      </>
    )}
  </InstalledPage>
);

export default withI18next({ ns: "common" })(installedPack);
