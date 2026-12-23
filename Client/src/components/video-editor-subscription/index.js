import React from "react";
import styled from 'styled-components';
import Text from '../text';
import Layout from "../layout";
import PageContentWrapper from "../page-content-wrapper";
import ProductPagesWrapper from '../product-pages-wrapper';
import ScrollUpButton from '../scroll-up-button';
import HeaderRowItem from '../header-row-item';
import Button from '../button';
import { BecomeAnExpert, KeyFeatures, VideoEditorFeatures, mainPageStyles, videoEditorDownloadHref } from '../video-editor-blocks';
import tokens from "../../styles/tokens";

const MainPageWrapper = styled.div`
  ${mainPageStyles("50px")}

  footerInfoAVS35 {
    font-family:${tokens.fontSans};
    .headerDescriptionTitleAVS {
      padding-top: 15px;
      padding-left: 33%;
      padding-right: 33%;
      padding-bottom: 40px;
    }
  }

  @media (max-width: ${tokens.bp1500}) {
    .headerBackground .footerInfoAVS35 .headerDescriptionTitleAVS {
      padding-left: 25%;
      padding-right: 25%;
    }
  }

  @media (max-width: 1290px) {
    .headerBackground .footerInfoAVS35 .headerDescriptionTitleAVS {
      padding-left: 20%;
      padding-right: 20%;
    }
  }
`;

// A page that sells one subscription of AVS Video Editor: avs-video-editor-year.aspx, avs-video-editor-unlimited.aspx.
//   name                 name of the page, the end of the ids of its buttons
//   children             texts under the page about the terms of the subscription
//   the other props      the texts and the shop address of this subscription
const VideoEditorSubscription = ({ t, pageContext, name, title, metaDescription, license, price, buyHref, transformationText, children }) => (
  <Layout
    pageContext={pageContext}
    t={t}
    title={title}
    metaDescription={metaDescription}
    metaKeywords=""
  >
    <ProductPagesWrapper>
      <div className="headerBackground" style={{marginBottom:"2%", marginTop:"1%"}}>
        <PageContentWrapper>
          <HeaderRowItem
            className="flexWrapper"
            imgLeft={true}
            imageName="ve.png"
          >
            <div className="tableWrapperHeader35">
              <Text className="headerDescription" as="h5" color={tokens.textSlate} fontSize={45} fontWeight={700}>AVS Video Editor</Text>
              <Text className="headerText" lineHeight="45px" color={tokens.textSlate} fontSize={14} fontWeight={600} as="h1">{license}</Text>
              <Text className="headerText" lineHeight="25px" color={tokens.textSlate} fontSize={25} fontWeight={600} as="h1">{t("Create impressive videos - no experience required")}</Text>
              <Text className="headerDescription" lineHeight="10px" color={tokens.textSlate} style={{paddingBottom:"10px"}} fontSize={18} fontWeight={600} as="h5">{t("Key features")}</Text>
              <KeyFeatures t={t} style={{paddingLeft:"15px"}} />
              <Text className="headerDescription" lineHeight="50px" color={tokens.textSlate} fontSize={14} fontWeight={600} as="h5">{t("Platforms Windows 10, 81, 8, 7, XP, 2003, Vista")}</Text>
              <Text className="headerDescription" color={tokens.textSlate} fontSize={14} as="h5">{t("In stock")}</Text>
              <Text className="headerDescription" as="h5" color={tokens.textSlate} fontSize={35} fontWeight={900}>{price}</Text>
              <div className="buttonsWrapper" style={{display:"flex"}}>
                <div className="HeaderListItem35">
                  <Button
                    className="mainButton"
                    fontSize={18}
                    padding="16.5px 92.5px"
                    textTransform="uppercase"
                    id={`buy_${name}`}
                    href={buyHref}>
                      {t("Buy")}</Button>
                </div>
                <div className="HeaderListItem" style={{marginLeft:"115px"}}>
                  <Button
                    className="secondaryButton"
                    fontSize={18}
                    padding="15px 28.5px"
                    textTransform="uppercase"
                    id={`download-now1_${name}`}
                    href={videoEditorDownloadHref}>
                      {t("Download now")}</Button>
                </div>
              </div>
            </div>
          </HeaderRowItem>
        </PageContentWrapper>
      </div>

      <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain" />

      <VideoEditorFeatures t={t} transformationText={transformationText} />

      <MainPageWrapper>
        <BecomeAnExpert t={t} buttonId={`download-now2_${name}`} />
        <div className="footerInfoAVS35">
          {children}
        </div>
      </MainPageWrapper>
    </ProductPagesWrapper>
  </Layout>
);

export default VideoEditorSubscription;
