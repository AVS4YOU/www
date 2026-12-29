import React from "react";
import withI18next from "../components/withI18next";
import Link from '../components/link';
import Text from '../components/text';
import Layout from "../components/layout";
import ImageGQL from "../components/image-gql";
import PageContentWrapper from '../components/page-content-wrapper';
import Button from '../components/button';

import ContentRowItem from '../components/content-row-item';

import secureIcon from '../images/avs-special-offer/secure-icon.webp'
import supportIcon from '../images/avs-special-offer/support-icon.webp'
import customersIcon from '../images/avs-special-offer/customers-icon.webp'
import marketIcon from '../images/avs-special-offer/market-icon.webp'
import updatesIcon from '../images/avs-special-offer/updates-icon.webp'
import tokens from "../styles/tokens";
import styles from "./avs-special-offer-halloween.module.scss";

class SpecialOfferHalloween extends React.PureComponent {
render(){
    return (
      <Layout
        headerIsDisabled={true}
        isTinyFooter
        className="special-offer"
        pageContext={this.props.pageContext}
        t={this.props.t}
        title={this.props.t("specialOfferMetaTitle")}
        metaDescription={this.props.t("specialOfferMetaDescription")}
        metaKeywords=""
      >

<div className="headerSpecialOfferHalloween">
<div className="web-halloween"></div>
      <div className="content-header">
      <div className="img-header img-halloween">
        <div className="back-halloween-header"></div>
        <div className="multimedia-header"></div>
            <div className="ghost-one"></div>
            <div className="ghost-two"></div>
            <div className="ghost-three"></div>
            <div className="ghost-four"></div>
      </div>
      <div className="text-header text-header-halloween">
      <div className="avs-logo logo-halloween-offer"></div>
          <div className="text-grab">
          <div className="logo-halloween"></div>
          <Text fontSize={34} fontWeight={700} color={tokens.textOnDark} className="textSpecial">Special Offer</Text>
            <div className={`${styles.saleWrapper} bodyOff`}>
            <Text fontSize={64} fontWeight={700} color={tokens.textOnDark} className="bodyGrab">Grab</Text>
            <Text fontSize={130} fontWeight={700} color={tokens.textOnDark} className="precent-off">70</Text>
              <div className={`${styles.saleWrapper} precent`}>
                <Text fontSize={46} fontWeight={700} color={tokens.textOnDark} className="text-off">%</Text>
                <Text fontSize={46} fontWeight={700} color={tokens.textOnDark} className="letter-off">ff</Text>
              </div>
            </div>
            <div className="text-avs">
              <Text fontSize={24} fontWeight={700} color={tokens.textOnDark} className="text-header-avs">on</Text>
              <Text fontSize={46} fontWeight={700} className="textHeader-halloween">AVS4YOU</Text>
            </div>
            <div className="ghost-five"></div>
            <Text fontSize={46} fontWeight={700} color={tokens.textOnDark} className="textMultiHeader-halloween">Multimedia Suite</Text>
            <div className="button-block">
              <div className="blockButton"></div>
              <Button as="div" className={`${styles.buyButton} headerButtonHalloween`}
                      secondaryText={this.props.secondaryText && this.props.secondaryText}
                      textTransform="uppercase">
                      <Link id="buy-now1_avs-special-offer-halloween" to="/register.aspx" target="_blank" rel="noreferrer noopener" className="style-button"> buy now </Link>
              </Button>
            </div>
            <div className="multimedia-header-halloween-mobile"></div>
      </div>
    </div>
  </div>
</div>
          <div className="bodyWrapper halloweenWrapper">
            <Text fontSize={46} fontWeight={800} className="bodyHeader-halloween" as="h1">AVS4YOU Full Pack</Text>
            <Text fontSize={36} fontWeight={700} className="mainBodyTitle">Get 70% OFF on AVS4YOU Full Pack for <span className="text-orange">$79</span> <span className="text-line-through">$279</span></Text>
            <Text fontSize={24} fontWeight={400} className="mainBodyComment">A complete set of programs for working with video files, slideshows and soundtracks. Manage your video/audio collections, improve their quality and create stunning video projects!</Text>
            <div className="special-buttons">
              <Button as="div" className={`${styles.downloadNowButton} specialButtonHalloween violet button-mobile`}
                      secondaryText={this.props.secondaryText && this.props.secondaryText}
                      // as="div"
                      textTransform="uppercase">
                      <a id="download-now_avs-special-offer-halloween" href="https://downloads.avs4you.com/distributives/AVSInstallPack_x64.exe" className="style-button"> download now </a>
              </Button>
              <div className="blockButton"></div>
              <Button as="div" className={`${styles.buyButton} specialButtonHalloween`}
                         // as="div"
                      secondaryText={this.props.secondaryText && this.props.secondaryText}
                      textTransform="uppercase">
                      <Link id="buy-now2_avs-special-offer-halloween" to="/register.aspx" target="_blank" rel="noreferrer noopener" className="style-button"> buy now </Link>
              </Button>
            </div>
            <ImageGQL className="full-pack" imageName="pack-so-halloween.webp"/>
          </div>
          <PageContentWrapper className="tableProduct">
                <div className={styles.table}>
                      <ContentRowItem
                          disableBG={true}
                          imgLeft={true}
                          imageName={"video-editor-so-halloween.webp"}
                          headerText={this.props.t("AVS Video Editor")}
                          translateButtonLink="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
                          translateButtonLinkId="download-avs-special-offer-halloween_avs-special-offer-halloween"
                      >
                        <Text  className="ListTitle" color={tokens.textBody} fontWeight={600} fontSize={24}>Powerful video editing program for Windows with basic and pro editing tools.</Text>
                          <Text  className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Make stunning videos with music and effects</Text>
                          <Text  className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Record video or capture screen</Text>
                          <Text  className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Turn your photos into vivid slideshows</Text>
                          <Text  className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Enhance the quality of your video</Text>
                          <Text  className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Create engaging video projects, tutorials and demos</Text>
                      </ContentRowItem>

                      <ContentRowItem
                          disableBG={true}
                          imgLeft={false}
                          imageName={"audio-editor-so-halloween.webp"}
                          headerText={this.props.t("AVS Audio Editor")}
                          translateButtonLink="https://downloads.avs4you.com/distributives/AVSAudioEditor_x64.exe"
                          translateButtonLinkId="download-avs-audio-editor_avs-special-offer-halloween"
                      >
                        <Text  className="ListTitle" color={tokens.textBody} fontWeight={600} fontSize={24}>Professional level audio editing and recording software.</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Record audio from microphone, Line In, Vinyl records</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Create an amazing audio mix</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Improve your sound quality</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Remove noise, apply 20+ special effects and filters</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Multitrack audio editing</Text>
                      </ContentRowItem>

                      <ContentRowItem
                          disableBG={true}
                          imgLeft={true}
                          imageName={"video-converter-so-halloween.webp"}
                          headerText={this.props.t("AVS Video Converter")}
                          translateButtonLink="https://downloads.avs4you.com/distributives/AVSVideoConverter_x64.exe"
                          translateButtonLinkId="download-avs-video-converter_avs-special-offer-halloween"
                      >
                        <Text  className="ListTitle" color={tokens.textBody} fontWeight={600} fontSize={24}>All-in-one video converter with basic editing features.</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Convert and compress all key video formats</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Use ready conversion presets for modern gadgets</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Cut, trim, merge video files together</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Export audio from video in MP3/WAV</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Adjust aspect ratio, apply effects</Text>
                      </ContentRowItem>

                      <ContentRowItem
                          disableBG={true}
                          imgLeft={false}
                          imageName={"audio-converter-so-halloween.webp"}
                          headerText={this.props.t("AVS Audio Converter")}
                          translateButtonLink="https://downloads.avs4you.com/distributives/AVSAudioConverter_x64.exe"
                          translateButtonLinkId="download-avs-audio-converter_avs-special-offer-halloween"
                      >
                        <Text  className="ListTitle" color={tokens.textBody} fontWeight={600} fontSize={24}>Feature-rich audio conversion program for Windows.</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Convert audio files to MP3, WAV, WMA, M4A, FLAC, OGG, etc.</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Grab audio from CD disks to store soundtracks on your pc</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Edit audio tags to update metadata and enable tracks grouping</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Create your own audiobooks</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Make customized ringtones for iPhone</Text>
                      </ContentRowItem>

                      <ContentRowItem
                          disableBG={true}
                          imgLeft={true}
                          imageName={"video-remaker-so-halloween.webp"}
                          headerText={this.props.t("AVS Video ReMaker")}
                          translateButtonLink="https://downloads.avs4you.com/distributives/AVSVideoReMaker_x64.exe"
                          translateButtonLinkId="download-avs-video-remaker_avs-special-offer-halloween"
                      >
                        <Text  className="ListTitle" color={tokens.textBody} fontWeight={600} fontSize={24}>A fast video editor to make edits without changing the original video file format.</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Cut and delete unnecessary parts</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Change scene sequence in all popular video formats</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Transfer video from camcorders and video cameras to hard drive</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={400} fontSize={19}>Create home video DVDs or Blu-ray discs</Text>
                      </ContentRowItem>
                </div>
            </PageContentWrapper>

                  <div className="why-choose halloween-choose">
                    <Text fontSize={46} fontWeight={800} className="bodyHeader whyHalloween" as="h1">Why Choose AVS4YOU</Text>
                    <div className="block-choose">
                      <div className="list-choose">
                        <div className="choose-item"><img className="icon-mobile" src={secureIcon}/><Text className="awards-text" color={tokens.textBody} fontSize={24} fontWeight={600}>100% Secure</Text></div>
                        <div className="choose-item"><img className="icon-mobile" src={supportIcon}/><Text className="awards-text" color={tokens.textBody} fontSize={24} fontWeight={600}>Free support</Text></div>
                        <div className="choose-item"><img className="icon-mobile" src={updatesIcon}/><Text className="awards-text" color={tokens.textBody} fontSize={24} fontWeight={600}>Free updates</Text></div>
                        <div className="choose-item"><img className="icon-mobile" src={marketIcon}/><Text className="awards-text" color={tokens.textBody} fontSize={24} fontWeight={600}>15+ years on the market</Text></div>
                        <div className="choose-item"><img className="icon-mobile" src={customersIcon}/><Text className="awards-text" color={tokens.textBody} fontSize={24} fontWeight={600}>20M happy customers</Text></div>
                      </div>
                      </div>
                  </div>
      </Layout>
    );
  }
};
export default withI18next({ ns: "common" })(SpecialOfferHalloween);
