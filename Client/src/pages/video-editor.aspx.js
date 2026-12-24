import React from "react";
import withI18next from "../components/withI18next";
import Text from '../components/text';
import Layout from "../components/layout";
import ProductPagesWrapper from '../components/product-pages-wrapper';
import HeaderDownloadButtons from '../components/header-download-buttons';
import Star from '../images/main-page/icons/star.svg';
import NextLink from 'next/link';
import Button from '../components/button';

import tokens from "../styles/tokens";
import styles from "./video-editor.module.scss";

class avsVideoEditor extends React.PureComponent {

  constructor(props) {
    super(props);
    this.state = {
      device: "",
    };

    this.getDevice = this.getDevice.bind(this);

  }

  getDevice(device) {
    this.setState({ device: device });
  }

  render() {

    return (
      <Layout
        headerIsDisabled={true}
        getDevice={this.getDevice}
        pageContext={this.props.pageContext}
        t={this.props.t}
        title={this.props.t("AVS Video Editor - easy video editing software for Windows")}
        metaDescription={this.props.t("AVS Video Editor is an easy video editing program Create, edit video, capture video make a video slideshow cut, merge, trim video files save to any format")}
       >
        <div className={styles.video}>
          <ProductPagesWrapper>
            <div className="headerBackground">
              <div className="headerBackgroundImage"> </div>
              <div className="landingImageMobile"></div>
                <div id="IDheaderContentWrapper" className="headerContentWrapper" >
                  <div className="textLanding">
                  <div className="headerBlock">
                  <NextLink id="home_video-editor" className="avs-logo" href="/" prefetch={false}></NextLink>
                  <Text color={tokens.textBlack} align="left" className="headerText" id="IdheaderText" lineHeight="76px" fontSize={68} fontWeight={600} as="h1">{this.props.t("AVS Video Editor")}</Text>
                  <Text color={tokens.textBlack} align="left" className="headerDescription" lineHeight="32px" fontSize={24} fontWeight={400} as="h5">{this.props.t("Simple Video Editor for Windows")}</Text>

                          <Text className="ListItem" color={tokens.textBlack} fontWeight={500}>{this.props.t("Cut, trim, crop, merge, rotate video files")}</Text>
                          <Text className="ListItem" color={tokens.textBlack} fontWeight={500}>{this.props.t("Capture screen, record video from webcams")}</Text>
                          <Text className="ListItem" color={tokens.textBlack} fontWeight={500}>{this.props.t("Super fast with GPU acceleration")}</Text>
                          <Text className="ListItem" color={tokens.textBlack} fontWeight={500}>{this.props.t("150+ Supported formats")}</Text>
                          <Text className="ListItem" color={tokens.textBlack} fontWeight={500}>{this.props.t("300+ Effects and transitions")}</Text>
                      </div>
                      <div>
                        <div className={styles.button}>
                          <Button style={{padding:"15px 40px"}}
                            href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe"
                            secondaryText="Windows 11/10/8/7"
                            backgroundColor="orange"
                            textTransform="uppercase"
                                  id="download-now_video-editor"
                          >
                            {this.props.t("dwnld")}
                          </Button>
                        </div>
                    </div>

                    <Text color={tokens.textBlack} align="left" className="titleDescription" lineHeight="32px" fontSize={18} fontWeight={700} as="h5">{this.props.t("Trusted by 10 000 000 users worldwide")}</Text>
                    <div className="tableUsers">
                      <div className="tableName">
                        <div className="imgWrapper">
                            <img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/>
                        </div>
                        <Text color="#737373" style={{paddingLeft:"5px"}} align="left" lineHeight="12px" fontSize={12} fontWeight={400}>{this.props.t("Mike W.")}</Text>
                      </div>
                      <div className="tableText">
                        <Text color={tokens.textInk} align="left" lineHeight="22px" fontSize={14} fontWeight={400}>{this.props.t("I like AVS Video Editor because of the simplicity of making seamless videos from a variety of formats into one cohesive video")}.</Text>
                      </div>
                      </div>

                      <div className="tableUsers">
                      <div className="tableName">
                        <div className="imgWrapper">
                            <img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/>
                        </div>
                        <Text color="#737373" style={{paddingLeft:"5px"}} align="left" lineHeight="12px" fontSize={12} fontWeight={400}>{this.props.t("Dean S.")}</Text>
                      </div>
                      <div className="tableText">
                        <Text color={tokens.textInk} align="left" lineHeight="22px" fontSize={14} fontWeight={400}>{this.props.t("I enjoy how easy it is to manipulate the video to fit the screen by rotating-zooming-trimming and changing the speed")}.</Text>
                      </div>
                      </div>

                      <div className="tableUsers">
                      <div className="tableName">
                        <div className="imgWrapper">
                            <img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/>
                        </div>
                        <Text color="#737373" style={{paddingLeft:"5px"}} align="left" lineHeight="12px" fontSize={12} fontWeight={400}>{this.props.t("Dann H.")}</Text>
                      </div>
                      <div className="tableText">
                        <Text color={tokens.textInk} align="left" lineHeight="22px" fontSize={14} fontWeight={400}>{this.props.t("AVS4You is the easiest and fastest way that will provide a more professional presentation of what I want")}.</Text>
                      </div>
                      </div>

                      <div className="tableUsers">
                      <div className="tableName">
                        <div className="imgWrapper">
                            <img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/><img src={Star} alt="star"/>
                        </div>
                        <Text color="#737373" style={{paddingLeft:"5px"}} align="left" lineHeight="12px" fontSize={12} fontWeight={400}>{this.props.t("Devon R.")}</Text>
                      </div>
                      <div className="tableText">
                        <Text color={tokens.textInk} align="left" lineHeight="22px" fontSize={14} fontWeight={400}>{this.props.t("I will recommend AVS to everyone I know because it's reliable and easy to understand and get the work done")}.</Text>
                      </div>
                    </div>
                    
                    <div className="block-awards">
                        <div>
                          <div className="awards-item item-1"></div>
                          <div className="awards-item item-2"></div>
                          <div className="awards-item item-3"></div>
                          <div className="awards-item item-4"></div>
                          <div className="awards-item item-5"></div>
                        </div>
                    </div> 
                    </div>
                    <div className="landingImage"></div>
                </div> 
              </div>
          </ProductPagesWrapper>
        </div>
      </Layout>
    );
  }
};
export default withI18next({ ns: "common" })(avsVideoEditor);
