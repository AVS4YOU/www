import React from "react";
import withI18next from "../components/withI18next";
import Link from '../components/link';
import Text from '../components/text';
import FreeFlag from '../components/free-flag';
import Layout from "../components/layout";
import PageContentWrapper from "../components/page-content-wrapper";
import ContentRowItem from '../components/content-row-item';
import AiPluginsBlock from '../components/ai-plugins-block';
import ReviewScreen from '../components/review-screen';
import ScreenshotsCarousel from '../components/screenshot-carousel';
import ProductPagesWrapper from '../components/product-pages-wrapper';
import { ProductHeader, ScrollLinks, TrustpilotButton, DownloadInfo, ProductDownloadButton, TechnicalSpecification } from "../components/product-page-blocks";
import {AudioConverter, shortVersion} from '../../static/products-info';

import AvatarJohn from '../images/avs-audio-converter/john.png';
import AvatarJacky from '../images/avs-audio-converter/jacky.png';

// languages that have the AI plugins block copy
const aiLang = ['en', 'de', 'es', 'fr', 'it', 'jp'];
const isAiLang = (currentLang) => aiLang.includes(currentLang);


class avsAudioConverter extends React.PureComponent {

  constructor(props) {
    super(props);
    this.state = {
      device: "",
      isModalOpen: false,
      isInnerModalOpen: false,
      hrefButton: this.props.t("hrefButtonEasterButtonAudioConverter")
    };

    this.getDevice = this.getDevice.bind(this);
    this.closeModal = this.closeModal.bind(this);
    this.openModal = this.openModal.bind(this); 
  }

  getDevice(device){
    this.setState({ device: device });
  }
    closeModal() {
      this.setState({
        isModalOpen: false
      });
    }
  
    openModal() {
      this.setState({
        isModalOpen: true
      });
    }

render(){

    return (
      <Layout 
        getDevice={this.getDevice} 
        pageContext={this.props.pageContext} 
        t={this.props.t}
        title={this.props.t("AVS Free Audio Converter - Convert all key audio formats")}
        metaDescription={this.props.t("Free Audio Converter - Convert MP3, WAV, WMA, M4A, OGG, FLAC, AMR, AAC for free and losslessly Download AVS Free Audio Converter")}
        metaKeywords={this.props.t("avs audio converter, avs song converter, avs  music converter, music converter, convert music, convert music mp3, audio converter, audio converter mp3, convert audio,song converter, mp3 song converter, mp3 converter, wav converter, wav mp3 converter, video to audio converter, mp4 to mp3 converter, mp4 to mp3, wma converter, mp4 wma converter, wma mp3, convert m4a, m4a to mp3, flac converter, flac to mp3 converter, amr converter")}
      >
        <ProductPagesWrapper>
          <ProductHeader
              t={this.props.t}
              flag={<FreeFlag>{this.props.t("Free")}</FreeFlag>}
              title={this.props.t("AVS Audio Converter")}
              description={this.props.t("Convert audio between popular formats Apply effects, customize output parameters, use batch mode")}
              descriptionAs="h2"
              backgroundImage="pink_background_main.jpg"
              image={this.props.t("audio converter header png")}
              downloadHref="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
              downloadId="download-now1_avs-free-audio-converter"
          />
          <ScrollLinks t={this.props.t} page="avs-free-audio-converter"/>

          <PageContentWrapper>
            <ContentRowItem 
                id="overview"
                asType={this.props.t("h2")}
                imgLeft={true}
                imageName={this.props.t("audio converter slider2 jpg")}
                headerText={this.props.t("Convert and edit all key audio formats")}
            >
              <Text className="ListItem">{this.props.t("Convert MP3, WMA, WAV, M4A, AMR, OGG, ALAC, FLAC, AC3, MP2, etc")}</Text>
              <Text className="ListItem">{this.props.t("Trim, delete unnecessary parts, merge files, apply effects (Fade in, Fade out, Normalize)")} *</Text>
              <Text className="ListItem">{this.props.t("Modify audio file information Title, Author, Artist and Album cover")}</Text>
              <Text className="ListItem footnote" fontWeight={500}>{this.props.t("This feature is available in a full version")}</Text>
            </ContentRowItem>

            {isAiLang(this.props.locale)
              ? <AiPluginsBlock
                  newText={this.props.t("New")}
                  title={this.props.t("ai_ac_title")}
                  intro={this.props.t("ai_ac_text")}
                  imageName="ai_plugins_audio_converter.jpg"
                  marketplaceText={this.props.t("ai_marketplace")}
                  marketplaceId="plugins-marketplace_avs-free-audio-converter"
                />
              : <ContentRowItem
                  imgLeft={false}
                  imageName={this.props.t("audio converter slider3 jpg")}
                  headerText={this.props.t("Create audio files for any purpose")}
                >
                  <Text className="ListItem">{this.props.t("Create Audiobooks Convert your audio tracks to M4B format, divide them into chapters and add bookmarks")} *</Text>
                  <Text className="ListItem">{this.props.t("Create ringtones Edit an audio file and save it to M4R format for iPhone")}</Text>
                  <Text className="ListItem">{this.props.t("Export audio from video files DVD, MPEG, MP4, AVI, MOV, WMV, FLV, etc")}</Text>
                  <Text className="ListItem footnote" fontWeight={500}>{this.props.t("This feature is available in a full version")}</Text>
                </ContentRowItem>
            }

            <ContentRowItem 
              imgLeft={true}
              imageName={this.props.t("audio converter bath jpg")}
              headerText={this.props.t("Convert audio files in bulk")}    
            >
              <Text className="ListItem">{this.props.t("Use a batch mode to convert or compress a large number of audio files at once")}</Text>
              <Text className="ListItem">{this.props.t("Create your own conversion patterns, set favorite presets and schedule an automatic conversion process using a command-line mode")} *</Text>
              <Text className="ListItem footnote" fontWeight={500}>{this.props.t("This feature is available in a full version")}</Text>
            </ContentRowItem>

          </PageContentWrapper>
          <div id="reviews" className="backgroundWrapper">
            <ReviewScreen
              reviews={[
                { name: "John Woffod", avatar: AvatarJohn, text: "For the Holidays I had the need to convert audio files for my wife and kids After using your app I saw immediately that it was well written, straight forward, easy to use, fast and very detail oriented so far have run many dozens of M4A to WMA and MP3 conversions" },
                { name: "Jacky Lui", avatar: AvatarJacky, text: "The software AVS Audio Converter is a very great and very pleasant to work with The software is a must and that for a very attractive price I am very happy with the AVS Audio Converter software" },
              ]}
            />
            <TrustpilotButton t={this.props.t} id="review_avs-free-audio-converter"/>
          </div>
          <Text id="screenshotsCarousel" className="carouselHeader" as="h2">AVS Audio Converter {shortVersion(AudioConverter.version)}</Text>
          <ScreenshotsCarousel 
            imageNames={[this.props.t("audio converter slider1 jpg"), this.props.t("audio converter slider2 jpg"), this.props.t("audio converter slider3 jpg"), this.props.t("audio converter bath jpg") ]}
            imageNamesPopup={[this.props.t("audio converter slider1 jpg"), this.props.t("audio converter slider2 jpg"), this.props.t("audio converter slider3 jpg"), this.props.t("audio converter bath jpg")]}
            altText={["slideCarousel1", "slideCarousel2", "slideCarousel3", "slideCarousel4"]}
            
          />
          <PageContentWrapper>
            <DownloadInfo
                t={this.props.t}
                size={<>{AudioConverter.size} MB</>}
                version={AudioConverter.version}
                xpLink={<Link id="xp-vista-downloads_avs-free-audio-converter" to="/downloads.aspx">Windows XP / Vista</Link>}
            />
            <ProductDownloadButton
                t={this.props.t}
                id="download-now2_avs-free-audio-converter"
                href="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
                licenseId="license-agreement_avs-free-audio-converter"
            />
          </PageContentWrapper>
          <TechnicalSpecification
              t={this.props.t}
              headingAs={this.props.t("h3")}
              minimum={[
                  [this.props.t("Processor"), this.props.t("Intel / AMD compatible at 186 GHz or higher")],
                  [this.props.t("RAM"), this.props.t("1 GB or higher")],
                  [this.props.t("Sound"), this.props.t("Windows compatible sound card")],
                  [this.props.t("CD recorder"), this.props.t("for importing from CD")],
                  [this.props.t("DirectX"), this.props.t("Microsoft DirectX 90c or later")],
              ]}
              recommended={[
                  [this.props.t("Operating system"), this.props.t("Windows 11/Windows 10/Windows 8.x/Windows 7")],
                  [this.props.t("Processor"), this.props.t("Dual core (Intel Core i3 series or AMD equivalent)")],
                  [this.props.t("RAM"), this.props.t("3 GB or higher")],
                  [this.props.t("Video"), this.props.t("Windows 10/Windows 8x/Windows 7 compatible video card")],
                  [this.props.t("Sound"), this.props.t("Windows 10/Windows 8x/Windows 7 compatible sound card")],
              ]}
          />
        </ProductPagesWrapper>
      </Layout>
    );
  }
};
export default withI18next({ ns: "common" })(avsAudioConverter);
