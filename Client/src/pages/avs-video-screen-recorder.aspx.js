import React from "react";
import withI18next from "../components/withI18next";
import Text from '../components/text';
import Layout from "../components/layout";
import PageContentWrapper from "../components/page-content-wrapper";
import ProductPagesWrapper from '../components/product-pages-wrapper';
import ScrollUpButton from '../components/scroll-up-button';
import HeaderRowImage from '../images/avs-video-editing-software/header-back-image-avs.png';
import Sliders from '../components/slider-screen-recorder';
import styled from 'styled-components';
import Button from '../components/button';
import { headerRowTextStyles } from '../components/header-row-item';

import BackGroundImage from '../images/avs-video-editor-final/fon-image.png';
import HeaderBackgroundImage from '../images/avs-video-editor-final/background-image-final.jpg';

import Devices from '../images/avs-video-editor-final/cinema-slider/cards-frame/frame8.svg';
import tokens from "../styles/tokens";
import styles from "./avs-video-screen-recorder.module.scss";

// Left until header-row-item gives these rules as a SCSS mixin
const HeaderRowStyles = styled.div`
  ${headerRowTextStyles}
`;

class avsVideoEditorSoftware extends React.PureComponent {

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
      <Layout 
        getDevice={this.getDevice} 
        pageContext={this.props.pageContext} 
        t={this.props.t}
        title={this.props.t("screenRecorderMetaTitle")}
        metaDescription={this.props.t("screenRecorderMetaDescription")}
        metaKeywords=""
      >    
        <ProductPagesWrapper>  
          <div className="headerBackground">
          <div className="headerBackgroundImage">
              <img className="headerBackgroundImageVES" src={HeaderBackgroundImage} alt=""/>
            </div>
            <PageContentWrapper>
              <HeaderRowStyles className={styles.headerMain}>
              <div className="headerAVSVScrRec">
              <div className="tableWrapperHeader">
                <div className="headerTextInfo">
                <Text align="left" className="headerDescription" as="h5" color={tokens.textSlate} fontSize={28} fontWeight={700}>AVS Video Editor</Text>
                  <Text align="left" className="headerText headerTextSoftWare" lineHeight="43px" color={tokens.textSlate} fontSize={42} fontWeight={600} as="h1">{this.props.t("Record your PC screen")}<br/> {this.props.t("and create engaging videos like clockwork")}</Text>
                  <div className="HeaderListItemTable" style={{paddingLeft:"15px", paddingBottom:"10px"}}>
                    <div className="HeaderListItem35">
                      <Text className="ListItem">{this.props.t("All-in-one editor and recorder")}</Text>
                      <Text className="ListItem">{this.props.t("150+ key formats")}</Text>
                      <Text className="ListItem">{this.props.t("Intuitive interface")}</Text>
                    </div>
                    <div className="HeaderListItem">
                      <Text className="ListItem">{this.props.t("GPU acceleration")}</Text>
                      <Text className="ListItem">{this.props.t("300+ modern video effects Exporting")}</Text>
                      <Text className="ListItem">{this.props.t("Exporting & publishing")}</Text>
                    </div>
                  </div>
                  <div className="buttonsWrapper">
                  <Button
                    className="mainButton" 
                    fontSize={18} 
                    padding="16.5px 35px"
                    textTransform="uppercase"
                    id="download-now1_avs-video-screen-recorder"
                    href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">
                      {this.props.t("Download now")}</Button>
                    </div>
                </div>
                </div>
                <div className="hdrBckIMg">
              <img className="headerBackgroundImageROW" src={HeaderRowImage} alt=""/>
            </div>
              </div>
             
              </HeaderRowStyles>                  
            </PageContentWrapper>
          </div>      

        <div className={styles.cardInfo}>
          <div className="body-reseller screen-wrapper">
          <Text as="h2" className="common__heading" fontSize={32}>
          {this.props.t("Work with all formats")}
          </Text>
          <div className="body-reseller__wrapper">
            <div className="common-info-block">
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Record video and capture screen")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("Transfer video from DV/HDV cameras, webcams or VHS cameras Easily capture screen to record presentations, demo videos, tutorials, online calls and more Capture full screen or select an area to be recorded It is possible to record video with sound or disable it if necessary")}
              </Text>
              <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain" />
            </div>

            <div className="common-info-block">
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Real-time drawing")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("Draw on video anything you like, add text annotations, highlight important details with circles, rectangles and arrowed lines")}
              </Text>
            </div>

            <div className="common-info-block">
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Mouse click effect & snapshots")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("Add a mouse click effect and animation while recording Make snapshots in a click and save them to JPEG, PNG, BMP")}
              </Text>
            </div>

            <div className="common-info-block">
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Schedule recording")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("Split the recording by file size or duration Stop recording automatically by setting the time limit or maximum file size")}
              </Text>
            </div>
          </div>
        </div>
        </div>

        <Sliders 
        headerDescription = {this.props.t("Make quick edits")}

        headerDescriptionSliderTCSJR = {this.props.t("Trim, crop, split and join, rotate")}
        descriptionSliderTCSJR = {this.props.t("Adjust video to the perfect length by deleting unnecessary scenes with Trim and MultiTrim options Change the video aspect ratio and get rid of the black bars with Crop Scale Just drag clips to the timeline in order to join them Rotate video 90, 180 or 270 degrees and easily correct footage filmed upside down")}
        btn1SliderTCSJR = {this.props.t("Trim")}
        btn2SliderTCSJR = {this.props.t("Crop")}
        btn3SliderTCSJR = {this.props.t("Split & Join")}
        btn4SliderTCSJR = {this.props.t("Rotate")}

        headerDescriptionSliderAV = {this.props.t("Audio and video overlays")}
        descriptionSliderAV = {this.props.t("Record voice and add your favourite audio tracks Fine-tune sound applying different effects Amplify, Noise Removal, Equalizer, Normalize, Compressor, Pitch Shift Make a picture in picture effect easily")}
        btn1SliderAV = {this.props.t("Video Overlay")}
        btn2SliderAV = {this.props.t("Audio Overlay")}

        headerDescriptionSliderMake = {this.props.t("Make your videos shine")}
        descriptionSliderMake = {this.props.t("Bring your story, be it a wedding, a birthday party, a love story or a trip, to life with amazing effects and transitions Easily improve video quality with advanced editing tools such as video stabilization, speed control, color correction and others")}
        btn1SliderMake = {this.props.t("Special Effects")}
        btn2SliderMake = {this.props.t("Stabilization")}
        btn3SliderMake = {this.props.t("Speed control")}
        btn4SliderMake = {this.props.t("Color correction")}

        headerDescriptionSliderOther = {this.props.t("Other cool effects")}
        btn1SliderOther = {this.props.t("Pan and zoom")}
        btn2SliderOther = {this.props.t("Picture in picture")}
        btn3SliderOther = {this.props.t("Chromakey")}
        btn4SliderOther = {this.props.t("Animated captions")}
        btn5SliderOther = {this.props.t("Tilt shift")}
        btn6SliderOther = {this.props.t("Slow motion")}
        />

        <div className={styles.cardInfoFooter}>
          <div className="body-reseller screen-wrapper">
          <Text as="h2" className="common__heading_recorder">
          {this.props.t("Share your story the way you like")}
          </Text>
          <Text className="common__heading_recorder_p">
          {this.props.t("Save the ready video project onto your computer hard disk drive, upload it to modern gadgets, share online on popular web hostings or replenish your video collection with a new DVD/Blu-ray disc")}
          </Text>

          <div className="body-reseller__wrapper">
            <div className="common-info-block">
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Standard/")}<br/>
              {this.props.t("HDV video file")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("MP4, AVI, DVD, MOV, MPEG, WMV, MKV, M2TS, etc")}
              </Text>
              <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain" />
            </div>

            <div className="common-info-block">
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Devices")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("Apple iPhone, iPad, Samsung, Sony PSP, BlackBerry")}
              </Text>
            </div>

            <div className="common-info-block">
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Save to Disc")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("Create a DVD-video or Blu-ray disc with a menu")}
              </Text>
            </div>

            <div className="common-info-block">
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Save for Web")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("Upload to YouTube, Facebook, Telly, Dropbox")}
              </Text>
            </div>

          </div>
        </div>
        </div>

        <div className={styles.mainPageWrapper}>
        <div className="headerBackground">
        <div className="fonImageTelo">
            <img className="fonImageT" src={BackGroundImage} alt=""/>
        </div> 
          <PageContentWrapper>
            <div id="headerCoupon" className="headerContentWrapper">   
              <Text align="left" color={tokens.textSlate} fontWeight={600} className="headerDescription" as="h5" fontSize={30}>{this.props.t("Become an expert in video editing right now")}</Text>
              <div className="buttonsWrapper">
                  <Button
                    className="mainButton" 
                    fontSize={18} 
                    padding="16px 43px"
                    style={{backgroundColor:tokens.orangeRed}}
                    textTransform="uppercase"
                    id="download-now2_avs-video-screen-recorder"
                    href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">
                      {this.props.t("Download now")}</Button>
                    </div>
            </div>
          </PageContentWrapper>
        </div>
        </div>
        </ProductPagesWrapper>
      </Layout>
    );
  }
};
export default withI18next({ ns: "common" })(avsVideoEditorSoftware);
