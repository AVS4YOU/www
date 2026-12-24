import React from "react";
import styled from 'styled-components';
import withI18next from "../components/withI18next";
import Text from '../components/text';
import Layout from "../components/layout";
import PageContentWrapper from "../components/page-content-wrapper";
import ProductPagesWrapper from '../components/product-pages-wrapper';
import ScrollUpButton from '../components/scroll-up-button';
import HeaderRowItem from '../components/header-row-item';
import Button from '../components/button';
import { BecomeAnExpert, KeyFeatures, VideoEditorFeatures, mainPageStyles, videoEditorDownloadHref } from '../components/video-editor-blocks';
import HeaderBackgroundImage from '../images/avs-video-editor-final/background-image-final.jpg';
import tokens from "../styles/tokens";
import styles from "./video-editing-software.module.scss";

// Left until video-editor-blocks gives these rules as a SCSS mixin
const MainPageStyles = styled.div`
  ${mainPageStyles("150px")}
`;

const AvsVideoEditorSoftware = ({ t, pageContext }) => (
  <Layout
    pageContext={pageContext}
    t={t}
    title={t("AVS Video Editor - easy video editing software for Windows")}
    metaDescription={t("AVS Video Editor is an easy video editing program Create, edit video, capture video make a video slideshow cut, merge, trim video files save to any format")}
    metaKeywords=""
    headerIsDisabled
  >
    <ProductPagesWrapper>
      <MainPageStyles className={styles.mainPageWrapper}>
        <div className="headerBackground">
          <div className="headerBackgroundImage">
            <img className="headerBackgroundImageVES" src={HeaderBackgroundImage} alt=""/>
          </div>
          <PageContentWrapper>
            <HeaderRowItem
              style={{paddingLeft:"77px"}}
              className="flexWrapper"
              imgLeft={false}
              imageName="header-back-image-avs.png"
            >
              <div className="tableWrapperHeader">
                <Text align="left" className="headerDescription" as="h5" color={tokens.textSlate} fontSize={28} fontWeight={700}>AVS Video Editor</Text>
                <Text align="left" className="headerText headerTextSoftWare" lineHeight="45px" color={tokens.textSlate} fontSize={45} fontWeight={600} as="h1">{t("Create impressive videos - no experience required")}</Text>
                <KeyFeatures t={t} style={{paddingLeft:"15px", paddingBottom:"10px"}} />
                <div className="buttonsWrapper">
                  <Button
                    className="mainButton"
                    fontSize={18}
                    padding="16.5px 35px"
                    textTransform="uppercase"
                    id="download-now1_video-editing-software"
                    href={videoEditorDownloadHref}>
                      {t("Download now")}</Button>
                </div>
              </div>
            </HeaderRowItem>
          </PageContentWrapper>
        </div>

        <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain" />

        <VideoEditorFeatures
          t={t}
          transformationText={t("Rotation, shift, mirror or zoom Reproduce the entire image or a part of it")}
          saveIconsAreSwapped
        />

        <BecomeAnExpert t={t} buttonId="download-now2_video-editing-software" />
      </MainPageStyles>
    </ProductPagesWrapper>
  </Layout>
);

export default withI18next({ ns: "common" })(AvsVideoEditorSoftware);
