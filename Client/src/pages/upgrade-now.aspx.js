import React from "react";
import withI18next from "../components/withI18next";
import Text from '../components/text';
import ImageGQL from "../components/image-gql";
import Layout from "../components/layout";
import "../styles/upgrade-now.less";
import { Link as GatsbyLink } from 'gatsby';
import styled from 'styled-components';
import ContentSelector from '../components/content-selector';
import Button from "../components/button";
import IndicatorCross from '../images/upgrade-now/indicator.svg';
import IndicatorCheck from '../images/upgrade-now/indicator-check.svg';

import videoIcon from '../images/main-page/icons/video_icon_grey.svg'
import videoIconWhite from '../images/main-page/icons/video_icon_for_slider.svg'
import audioIcon from '../images/main-page/icons/audio_icon_grey.svg'
import audioIconWhite from '../images/main-page/icons/audio_icon_white.svg'
import allSoftIcon from '../images/upgrade-now/all-software.svg'
import discountIcon from '../images/upgrade-now/icon-discount.svg'
import { currentMonth } from "../components/last-day";
import tokens from "../styles/tokens";

const date = new Date();
const currentYear = date.getFullYear();
const currentDay = date.getDay();

const LogoWrapper = styled.div`
    width: 69px;
    height: 0px;
    display: table;
    &>img{
        position: absolute;
        top: 0;
        bottom: 0;
        margin: auto;
    }
    `;

    const StyledMainContentWrapper = styled.div`
    display:block;
    padding-bottom: 100px;
    .top-selector-buttons-wrapper{
        width: 100%;
        box-sizing: border-box;
        
        .top-button{
            position:relative;
            padding: 0 10px;
            .selectorText{
                display: inline-block;
                padding-left: 25px;
            }
            .selectorText:before{
                display:block;
                content: '';
                height:29px;
                width:29px;
                left: 10%;
                background-position: 0;
                background-repeat: no-repeat;
                position: absolute;  
                top: 0;
                bottom: 0;
                margin: auto;   
            }
            &:nth-child(1) .selectorText:before{
              background-image: url(${allSoftIcon});
          }
            &:nth-child(2) .selectorText:before{
                background-image: url(${videoIcon});
            }
            &:nth-child(3) .selectorText:before{
                background-image: url(${audioIcon});  
            }
            &:nth-child(4) .selectorText:before{
                background-image: url(${videoIcon});
            }
            &:nth-child(5) .selectorText:before{
                background-image: url(${audioIcon});  
            }
            &:nth-child(6) .selectorText:before{
              background-image: url(${videoIcon});
          }
            &.selected{
              &:nth-child(1) .selectorText:before{
                background-image: url(${allSoftIcon});
            }
                &:nth-child(2) .selectorText:before{
                    background-image: url(${videoIconWhite});
                }
                &:nth-child(3) .selectorText:before{
                    background-image: url(${audioIconWhite});  
                }
                &:nth-child(4) .selectorText:before{
                  background-image: url(${videoIconWhite});
              }
              &:nth-child(5) .selectorText:before{
                  background-image: url(${audioIconWhite});  
              }
              &:nth-child(6) .selectorText:before{
                background-image: url(${videoIconWhite});
            }
          }
            @media (max-width: ${tokens.bp1300}) {
          .selectorText:before{
          display: none;
          }
        }
                `;

const productId = {
  videoConverter: 1,
  audioConverter: 2,
  videoEditor: 3,
  audioEditor: 4,
  videoRemaker: 5
}

const scrollToRef = (ref) => window.scrollTo(0, ref.current.offsetTop) 

const upgradeHref = "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CURRENCY=USD&DCURRENCY=USD&LANG=en&LANGUAGES=en,de,fr,es,it,ja,nl,da,ko,pl,zh&CART=1&CARD=2&CLEAN_CART=ALL&SHORT_FORM=1&AUTO_PREFILL=1&_ga=2.190376299.1567942970.1598170647-942264271.1594810360";

const Check = () => <td><center><img src={IndicatorCheck} className="checkIndicator" alt=""/> </center> </td>;
const Cross = () => <td><center><img src={IndicatorCross} className="indicatorCross" alt=""/> </center></td>;

// What the free and the full version of a program can do. A row is [feature, free, full].
const ProgramTable = ({ t, name, rows, downloadId, downloadHref, upgradeId }) => (
  <>
    <Text as="h2" className="common__heading__table">{name}</Text>
    <table className="tableProgram">
      <tr>
        <th><Text className="choose-program__list"><b>{t("Features")}</b></Text></th>
        <th><Text className="choose-program__list"><center><b>{t("Free Version")}</b></center></Text></th>
        <th><Text className="choose-program__list"><center><b>{t("Full Version")}</b></center></Text></th>
      </tr>
      {rows.map(([feature, free, full], i) => (
        <tr key={i}>
          <td><Text className="choose-program__list">{feature}</Text></td>
          {free ? <Check /> : <Cross />}
          {full ? <Check /> : <Cross />}
        </tr>
      ))}
    </table>
    <div className="choose-program__buttons-wrapper">
      <Button id={downloadId} href={downloadHref} textClassName="choose-program__button-text" className="choose-program__button-white">
        {t("Download now")}
      </Button>
      <Button id={upgradeId} href={upgradeHref} textClassName="choose-program__button-text" className="choose-program__button-blue">
        {t("Upgrade now")}
      </Button>
    </div>
  </>
);

class upgradeNow extends React.PureComponent {
 
  constructor(){
    super();
    this.myRef = React.createRef();
  
    this.state = {
      product: "",
      currentContentIndex: 0
    };
  }

  componentDidMount(){
    const urlParams = new URLSearchParams(window.location.search)
    let product = ""
    if(urlParams) product = urlParams.get("product");

    let currentContentIndex = "";
    if(product){
      currentContentIndex = productId[product]
    }

    if(product){
      this.setState({
        product: product,
        currentContentIndex: currentContentIndex
      })
    }
  }

render(){

  if(this.state.currentContentIndex){
    scrollToRef(this.myRef)
  }

    const videoConverter = (
      <ProgramTable
        t={this.props.t}
        name="AVS Video Converter"
        downloadId="download-now-vc_upgrade-now"
        downloadHref="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
        upgradeId="upgrade-now-vc_upgrade-now"
        rows={[
          [this.props.t("Convert all key video formats, Full HD, 2K QHD and 4K UHD"), true, true],
          [this.props.t("Cut, trim, apply video and audio effects"), false, true],
          [this.props.t("Merge video files"), false, true],
          [this.props.t("Split videos by length, size, chapters"), false, true],
          [this.props.t("Correct aspect ratio. Crop scale"), false, true],
          [this.props.t("Create stylish DVD/Blu-ray menus"), false, true],
          [this.props.t("Export audio from video in MP3"), false, true],
          [this.props.t("Command-line conversion"), false, true],
          [this.props.t("Watermark in output videos with edits"), true, false],
        ]}
      />
    );

    const audioConverter = (
      <ProgramTable
        t={this.props.t}
        name="AVS Audio Converter"
        downloadId="download-now-ac_upgrade-now"
        downloadHref="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
        upgradeId="upgrade-now-ac_upgrade-now"
        rows={[
          [this.props.t("Convert all key audio formats"), true, true],
          [this.props.t("Cut, trim, apply audio effects"), false, true],
          [this.props.t("Merge audio files"), false, true],
          [this.props.t("Use multi-thread conversion"), false, true],
          [this.props.t("Create audiobooks"), false, true],
          [this.props.t("Create ringtones"), true, true],
          [this.props.t("Command-line conversion"), false, true],
          [this.props.t("Voice logo in output audio with edits"), true, false],
        ]}
      />
    );

    const videoEditor = (
      <ProgramTable
        t={this.props.t}
        name="AVS Video Editor"
        downloadId="download-now-ve_upgrade-now"
        downloadHref="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
        upgradeId="upgrade-now-ve_upgrade-now"
        rows={[
          [this.props.t("Edit all key video formats, Full HD, 2K QHD and 4K UHD"), true, true],
          [this.props.t("Screen capture and record video"), true, true],
          [this.props.t("Trim, crop, split and join videos"), true, true],
          [this.props.t("Apply effects, transitions, overlay"), true, true],
          [this.props.t("Video stabilization"), true, true],
          [this.props.t("Chroma key"), true, true],
          [this.props.t("Colour correction"), true, true],
          [this.props.t("Freeze frame. Playback speed"), true, true],
          [this.props.t("Rotate, shift, mirror or zoom"), true, true],
          [this.props.t("Create stylish DVD/Blu-ray menus"), true, true],
          [this.props.t("Save to HDD, devices, for web"), true, true],
          [this.props.t("Watermark in output videos with edits"), true, false],
        ]}
      />
    );

    const audioEditor = (
      <ProgramTable
        t={this.props.t}
        name="AVS Audio Editor"
        downloadId="download-now-ae_upgrade-now"
        downloadHref="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
        upgradeId="upgrade-now-ae_upgrade-now"
        rows={[
          [this.props.t("Edit all key audio formats"), true, true],
          [this.props.t("Record audio"), true, true],
          [this.props.t("Cut, trim, join, mix"), true, true],
          [this.props.t("Apply audio effects/filters"), true, true],
          [this.props.t("Generate sounds"), true, true],
          [this.props.t("Multitrack editing"), true, true],
          [this.props.t("Voice logo in output audio with edits"), true, false],
        ]}
      />
    );

    const videoRemaker = (
      <ProgramTable
        t={this.props.t}
        name="AVS Video ReMaker"
        downloadId="download-now-vr_upgrade-now"
        downloadHref="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
        upgradeId="upgrade-now-vr_upgrade-now"
        rows={[
          [this.props.t("Edit all key video formats without changing the original format"), true, true],
          [this.props.t("Capture screen and record video"), true, true],
          [this.props.t("Cut, trim, split and merge videos"), true, true],
          [this.props.t("Add transitions"), true, true],
          [this.props.t("Change clip sequence"), true, true],
          [this.props.t("Create DVD/Blu-ray menus"), true, true],
          [this.props.t("Watermark in output videos with edits"), true, false],
        ]}
      />
    );

    return (
      <Layout 
        className="upgrade-now-page" 
        pageContext={this.props.pageContext} 
        t={this.props.t}
        title={this.props.t("AVS4YOU is the home of ultimate multimedia editing family. Learn more about our company, its history, who we are and what we value.")}
        metaDescription={this.props.t("upgradeNowMetaDescription")}
        metaKeywords=""
      >
        <div className="header">
          <GatsbyLink>
              <LogoWrapper>
              </LogoWrapper>
          </GatsbyLink>


            <div className="header__body">

            <ImageGQL className="upgradeImageHeader" imageName="upgrade-now.png" style={{position: "absolute"}}/> 
              <div className="header__text"><Text as="h2" className="header__heading upgrade"> {this.props.t("Upgrade now")} </Text>
              <Text as="h2" className="header__heading get">{this.props.t("and get access to all AVS4YOU programs")} </Text>
              <Button id="upgrade-now1_upgrade-now" href={upgradeHref} textClassName="upgrade-now-buttom-text" className="upgrade-now-buttom">
              {this.props.t("Upgrade now")}
                    </Button></div>

              <div className="allSoftaware"><Text as="h2" className="title-discover"> {this.props.t("Discover the difference between")} <span className="title-discover-orange">{this.props.t("Free and Full")}</span> {this.props.t("versions")} </Text></div>

              <StyledMainContentWrapper>
              <div ref={this.myRef}></div>
              <ContentSelector
                currentContentIndex={this.state.currentContentIndex}
                className="choose-program__content-wrapper"
                buttonNames={[this.props.t("All softaware"),this.props.t("Video Converter"),this.props.t("Audio Converter"),this.props.t("Video Editor"),this.props.t("Audio Editor"),this.props.t("Video ReMaker")]}
            >
                <div className="choose-program__item">
                  {videoConverter}
                  {audioConverter}
                  {videoEditor}
                  {audioEditor}
                  {videoRemaker}
                </div>
                <div className="choose-program__item">{videoConverter}</div>
                <div className="choose-program__item">{audioConverter}</div>
                <div className="choose-program__item">{videoEditor}</div>
                <div className="choose-program__item">{audioEditor}</div>
                <div className="choose-program__item">{videoRemaker}</div>
            </ContentSelector>
            </StyledMainContentWrapper>

                  <div className="availableDiscount">
          <img  src={discountIcon} alt=""/>
        </div>

            <div className="allSoftaware"><Text as="h2" className="title-discover"> {this.props.t("Buy now at the")} <span className="title-discover-orange">{this.props.t("best price")}!</span> <br />{this.props.t("In")} {currentMonth} {this.props.t("only")}!</Text></div>
                <div className="landing-block"><div className="landing-one-offer-block">
                <Text className="text-landing-box">{this.props.t("1 year")}</Text>
                <Text className="text-landing-sub">{this.props.t("subscription")}</Text>
                <Text className="text-landing-time">{this.props.t("1 year access")}</Text>
                <Text className="text-landing-now-for">{this.props.t("Subscribe now for")}</Text>
                <Text className="text-landing-old-price">$69.00</Text>
                <Text className="text-landing-new-price"><sup>$</sup>39.00</Text>
                <Text className="text-landing-limited">{this.props.t("Time limited offer prices valid till ")}{currentMonth} {currentDay}, {currentYear}</Text>
                <table className="header__buy__gray"><Text as="h2" className="header__buy__now"><a id="buy-now1_upgrade-now" href="https://store.avs4you.com/order/checkout.php?PRODS=604110&QTY=1&CURRENCY=USD&DCURRENCY=USD&LANG=en&LANGUAGES=en,de,fr,es,it,ja,nl,da,ko,pl,zh&CART=1&CARD=2&CLEAN_CART=ALL&SHORT_FORM=1&AUTO_PREFILL=1&_ga=2.190376299.1567942970.1598170647-942264271.1594810360" style={{color: tokens.textOnDark}}>{this.props.t("Buy now")}</a></Text></table>
                </div>
                <div className="landing-two-offer-block"><div className="landing-bestseller">
                <Text className="text-bestseller">{this.props.t("Bestseller")}
                </Text></div><Text as="h3" className="text-landing-box">{this.props.t("Unlimited")}</Text>
                <Text className="text-landing-sub">{this.props.t("subscription")}</Text>
                <Text className="text-landing-time">{this.props.t("Unlimited access")}</Text>
                <Text className="text-landing-now-for">{this.props.t("Subscribe now for")}</Text>
                <Text className="text-landing-old-price">$199.00</Text>
                <Text className="text-landing-new-price"><sup>$</sup>59.00</Text>
                <Text className="text-landing-limited">{this.props.t("Time limited offer prices valid till")} {currentMonth} {currentDay}, {currentYear}</Text>
                <table className="header__buy__gray"><Text as="h2" className="header__buy__now"><a id="buy-now2_upgrade-now" href="https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CURRENCY=USD&DCURRENCY=USD&LANG=en&LANGUAGES=en,de,fr,es,it,ja,nl,da,ko,pl,zh&CART=1&CARD=2&CLEAN_CART=ALL&SHORT_FORM=1&AUTO_PREFILL=1&_ga=2.143321461.1567942970.1598170647-942264271.1594810360" style={{color: tokens.textOnDark}}>{this.props.t("Buy now")}</a></Text></table></div></div>

                <div className="availableCarts">
            <ImageGQL imageName="register-available-carts.png"/>
          </div>

        <div className="allSoftaware"><Text as="h2" className="title-version"> {this.props.t("Want to get the full version for")} <span className="title-discover-orange">{this.props.t("free?")}</span> </Text></div>
        <div className="want-to-get-container">
            <div className="full-for-free"></div>
          <div className="spread-text"> {this.props.t("Spread the word and get a free license key for AVS Video Editor or AVS Video ReMaker 1 year subscription. To do it,")}
                <li style={{color: tokens.brandBlueLink}}><span style={{color: tokens.textBody}}>{this.props.t("Write an article about AVS4YOU programs, publish it in your blog or website, or")}</span></li>
                <li style={{color: tokens.brandBlueLink}}><span style={{color: tokens.textBody}}>{this.props.t("Make a video and post it on your YouTube channel, or")}</span></li>
                <li style={{color: tokens.brandBlueLink}}><span style={{color: tokens.textBody}}>{this.props.t("Share AVS4YOUcom in 3 different social networks")}.</span></li>
             {this.props.t("Once done, contact us at")} <a id="sales_upgrade-now" href="mailto:sales@avs4you.com">sales@avs4you.com</a> {this.props.t("with links provided")}.
             <br />{this.props.t("The free license key gives you an annual access to the chosen program with all paid features included")}.</div>
    </div>
    </div>
    </div>

</Layout>
    );
  }
};
export default withI18next({ ns: "common" })(upgradeNow);
