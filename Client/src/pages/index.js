import React from "react";
import withI18next from "../components/withI18next";
import Layout from "../components/layout";
import Text from '../components/text';
import PageContentWrapper from '../components/page-content-wrapper';
import ReviewScreen from '../components/review-screen';
import HeaderDownloadButtons from '../components/header-download-buttons';
import ImageGQL from '../components/image-gql';
import ScrollUpButton from '../components/scroll-up-button';
import Button from '../components/button';
import Star from '../images/main-page/icons/star.svg';

import ContentRowItem from '../components/content-row-item';
import ContentSelector from '../components/content-selector';

import awardClean from '../images/main-page/awards/award-clean.webp'
import awardCapterra from '../images/main-page/awards/award-capterra.webp'
import awardChip from '../images/main-page/awards/award-chip.webp'
import awardGetapp from '../images/main-page/awards/award-getapp.webp'
import awardPick from '../images/main-page/awards/award-epick.webp'
import awardSoftonic from '../images/main-page/awards/award-softonic.webp'
import awardSoft from '../images/main-page/awards/softonic-award.webp'
import awardSafety from '../images/main-page/awards/award-safety.webp'
import tokens from "../styles/tokens";
import styles from "./index.module.scss";

class mainPage extends React.PureComponent {

  constructor(props) {
    super(props);
    this.state = {
      device: "",
    };

    this.getDevice = this.getDevice.bind(this);
  }

  getDevice(device){
    this.setState({ device: device });
  }

  render(){
  return (
    <Layout getDevice={this.getDevice} 
            pageContext={this.props.pageContext} 
            t={this.props.t}
            title={this.props.t("AVS4YOU best software for processing video, audio, image")}
            metaDescription={this.props.t("AVS4YOU is a suite of 5 professional multimedia programs to convert, edit and create audio and video Use AVS4YOU freeware to work with image & document files")}
            metaKeywords={this.props.t("avs video converter, avs4you, avs, avs converter, avs4u, video to mp3, video converter, mp4 converter, dvd converter, avi converter, wmv converter, avs video editor, avs editor, avs movie editor, video editor, video editing software, avs image converter, avs photo converter, image converter, image size converter, avs audio converter, audio converter, video to audio converter, m4a converter, mp3 converter, wav converter, avs audio editor, audio editor, audio editing software, omp3 editor, music editor, audio cutter")}
    >

     <div className={styles.mainPageWrapper}>
     <div className="headerBackground">
        <ImageGQL className="headerBackgroundImage" imageName="main-page-header-image.webp"/>
          <PageContentWrapper>
            <div id="headerCoupon" className="headerContentWrapper" >
              <Text color={tokens.textOnDark} className="headerText" lineHeight="65px" fontSize={55} fontWeight={600} as="h1"><b className="avs4you">{this.props.t("avs4you")}</b> — {this.props.t("Ultimate multimedia editing family")}</Text>
              <Text color={tokens.textOnDark} className="headerDescription" as="h5" fontSize={24} style={{maxWidth:"700px"}}>{this.props.t("Produce spectacular video, audio content and even more, without any limitations")}</Text>
              <HeaderDownloadButtons
                  id="download-now_main-header"
                t={this.props.t}
                mainHref="https://downloads.avs4you.com/distributives/AVSInstallPack_x64.exe"
                scrollTo="mainBodyHeader"
                className="headerDownloadButtons"
                  secondButtonId="learn-more_main"
              />
            </div>
          </PageContentWrapper>
        </div>

        <div className={styles.mainContentWrapper}>
          <PageContentWrapper>
              <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain" />
              <Text fontSize={46} fontWeight={600} id="mainBodyHeader" className="bodyHeader">{this.props.t("Turn your ideas into exciting content")}</Text>
              
              <ContentSelector
                  className="content-wrapper"
                  buttonIds={['video-tab_main', 'audio-tab_main']}
                  buttonNames={[this.props.t("Video"),this.props.t("Audio")]}
                  disableArrows={true}
              >
                  <div className={styles.contentWrapper}>
                      <ContentRowItem 
                          imgLeft={false}
                          imageName={this.props.t("slider video converter jpg")}
                          headerText={this.props.t("AVS Video Converter")}
                          free={true}
                          blueButtonLink="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
                          smallButtonLink="/avs-free-video-converter.aspx"
                          blueButtonLinkId="download-now_main-avs-vc"
                          smallButtonLinkId="learn-more_main-avs-vc"
                          scrollTo="headerCoupon"
                      >
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Convert all key video formats and file sizes")}</Text>
                          <Text  className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Smart conversion presets")}</Text>
                          <Text  className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("GPU conversion acceleration")}</Text>
                      </ContentRowItem>

                      <ContentRowItem 
                          imgLeft={true}
                          imageName={this.props.t("slider video editor jpg")}
                          headerText={this.props.t("AVS Video Editor")}
                          free={false}
                          blueButtonLink="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
                          smallButtonLink="/avs-video-editor.aspx"
                          blueButtonLinkId="download-now_main-avs-ve"
                          smallButtonLinkId="learn-more_main-avs-ve"
                          scrollTo="headerCoupon"    
                      >
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Edit all key video formats")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Cut, trim, join video files")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Apply effects and transitions")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Add audio, comments, subtitles")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Capture PC screen")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Use Chroma key, Slow Motion")}</Text>
                      </ContentRowItem>

                      <ContentRowItem 
                          imgLeft={false}
                          imageName={this.props.t("slider video remaker jpg")}
                          headerText={this.props.t("AVS Video ReMaker")}
                          free={false}
                          blueButtonLink="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
                          smallButtonLink="/avs-video-remaker.aspx"
                          blueButtonLinkId="download-now_main-avs-vr"
                          smallButtonLinkId="learn-more_main-avs-vr"
                          scrollTo="headerCoupon"   
                      >
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Edit video files without reconversion")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Support of all key video formats")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Cut, trim, join video files")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Transfer video from camcorders and video cameras")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Capture PC screen")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Create DVD and Blu-ray menus and discs")}</Text>
                      </ContentRowItem>
                      <ContentRowItem 
                          imgLeft={true}
                          imageName={this.props.t("media player formats2x jpg")}
                          headerText={this.props.t("AVS Media Player")}
                          free={true}
                          blueButtonLink="https://downloads.avs4you.com/distributives/AVSMediaPlayer_x64.exe"
                          smallButtonLink="/avs-free-media-player.aspx"
                          blueButtonLinkId="download-now_main-avs-mp"
                          smallButtonLinkId="learn-more_main-avs-mp"
                          scrollTo="headerCoupon"   
                      >
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Open and watch videos in all popular formats")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Listen to your favourite music")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("View images as a slideshow")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Create personal playlists")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Take snapshots")}</Text>
                      </ContentRowItem>
                  </div>

                  <div className={styles.contentWrapper}>
                      <ContentRowItem 
                          imgLeft={false}
                          imageName={this.props.t("slider audio editor jpg")}
                          headerText={this.props.t("AVS Audio Editor")}
                          free={false}
                          blueButtonLink="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
                          smallButtonLink="/avs-audio-editor.aspx"
                          blueButtonLinkId="download-now_main-avs-ae"
                          smallButtonLinkId="learn-more_main-avs-ae"
                          scrollTo="headerCoupon"    
                      >
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Record audio data")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Cut, trim, join and mix audio files")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Improve sound quality")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Remove noise")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Text to Speech")}</Text>
                      </ContentRowItem>

                      <ContentRowItem 
                          imgLeft={true}
                          imageName={this.props.t("slider audio converter jpg")}
                          headerText={this.props.t("AVS Audio Converter")}
                          free={true}
                          blueButtonLink="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
                          smallButtonLink="/avs-free-audio-converter.aspx"
                          blueButtonLinkId="download-now_main-avs-ac"
                          smallButtonLinkId="learn-more_main-avs-ac"
                          scrollTo="headerCoupon"   
                      >
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Convert all key audio formats")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Cut, trim, join and mix audio files")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Modify audio file information")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Create audiobooks and ringtones")}</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={500}>{this.props.t("Export audio from video")}</Text>
                      </ContentRowItem>
                  </div>
              </ContentSelector>
          </PageContentWrapper>
        </div>

        <div className="block-awards">
            <Text className="awards-title" fontSize={28} fontWeight={600} color={tokens.textBlack}>{this.props.t("AVS4YOU Awards and Ratings")}</Text>
            <div className="list-awards">
              <div className="awards-item"><div className="award-img"><img src={awardClean}/></div><Text className="awards-text" color={tokens.textBody} fontSize={14} fontWeight={400}>Informer Clean Award</Text></div>
              <div className="awards-item"><div className="award-img"><img src={awardPick}/></div><Text className="awards-text" color={tokens.textBody} fontSize={14} fontWeight={400}>Informer Rating: Excellent</Text></div>
              <div className="awards-item"><div className="award-img"><img src={awardSoftonic}/></div><Text className="awards-text" color={tokens.textBody} fontSize={14} fontWeight={400}>Softonic clean award</Text></div>
              <div className="awards-item"><div className="award-img"><img src={awardSafety}/></div><Text className="awards-text" color={tokens.textBody} fontSize={14} fontWeight={400}>Safety Award</Text></div>
              <div className="awards-item"><div className="award-img-center"><img src={awardSoft}/></div><Text className="awards-text" color={tokens.textBody} fontSize={14} fontWeight={400}>Softonic Rating: Very good</Text></div>
              <div className="awards-item"><div className="award-img"><img src={awardChip}/></div><Text className="awards-text" color={tokens.textBody} fontSize={14} fontWeight={400}>chip.de First Impression: Very Good</Text></div>
              <div className="awards-item"><div className="award-img"><img src={awardGetapp}/></div><Text className="awards-text" color={tokens.textBody} fontSize={14} fontWeight={400}>GetApp: Very Good</Text></div>
              <div className="awards-item"><div className="award-img-center"><img src={awardCapterra}/></div><Text className="awards-text" color={tokens.textBody} fontSize={14} fontWeight={400}>Capterra: Very Good</Text></div>
            </div>
        </div>  

        <div className="background-color">
          <ReviewScreen />
          <Button className="trustButton"
                  id="review-us-on-trustpilot_main"
                    href="https://www.trustpilot.com/review/www.avs4you.com"
                    color={tokens.textOnDark}>
                    {this.props.t("Review us on")} <img src={Star} alt="star" style={{filter: "brightness(5)"}}/> Trustpilot
            </Button>
        </div>
        
      </div>
    </Layout>
  );
  }
};
export default withI18next({ ns: "common" })(mainPage);
