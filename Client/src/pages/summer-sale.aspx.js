import React from "react";
import withI18next from "../components/withI18next";
import Link from '../components/link';
import Text from '../components/text';
import Layout from "../components/layout";
import Button from '../components/button';

import ContentRowItem from '../components/content-row-item';

import summerYear from '../images/summer-sale/2025.webp';
import tokens from "../styles/tokens";
import styles from "./summer-sale.module.scss";

class SummerSale extends React.PureComponent {
    constructor(props) {
    super(props);
    this.scrollToBuy = this.scrollToBuy.bind(this);
  }

  scrollToBuy(e) {
    e.preventDefault();
    const target = document.getElementById("buy");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

render(){
    return (
      <Layout
        headerIsDisabled={true}
        isTinyFooter
        className="summer-sale"
        pageContext={this.props.pageContext}
        t={this.props.t}
        title={this.props.t("summerSaleMetaTitle")}
        metaDescription={this.props.t("summerSaleMetaDescription")}
        metaKeywords=""
      >

              <div className={`${styles.hero} summer-first-block`}>
                <div>
                    <div className="head">
                      <Text fontSize={32} fontWeight={600} color={"#D14200"} as="h1">AVS4YOU</Text>
                      <img src={summerYear}></img>
                    </div>
                    <Text fontSize={32} fontWeight={600} color={"#D14200"} as="h2">Mega Summer Sale</Text>
                    <Text fontSize={42} fontWeight={700} color={"#005BD0"} as="h4">Make your summer projects shine with AVS4YOU. Choose your favourite bundle and save up to 30% on our bestsellers.</Text>
                    <Text fontSize={32} fontWeight={600} color={"#D14200"} as="h5">In July Only!</Text>
                    <Button className={`${styles.buyButton} mainButton`} textTransform="uppercase" onClick={this.scrollToBuy}>
                      <span className="style-button">Enjoy 30% Off now</span>
                    </Button>
                </div>
                <div className="enjoy">
                  <Text fontSize={42} fontWeight={700} as="h3">Enjoy</Text><Text fontSize={42} fontWeight={700} as="h4">30% off</Text><Text fontSize={42} fontWeight={700} as="h3">on our bestseller</Text>
                </div>
              </div>

                <div className={styles.table} id="buy">
                  <div className="bg">
                      <ContentRowItem
                          disableBG={true}
                          imgLeft={true}
                          imageName={"avs_video_editor_summer.webp"}
                          headerText={this.props.t("AVS Video Editor")}
                          getButtonLink="https://store.avs4you.com/order/checkout.php?PRODS=4602803&QTY=1&CART=1&CARD=2&&DESIGN_TYPE=2&SHORT_FORM=1&ORDERSTYLE=nLW0m5S5iLk=&COUPON=VE30Sun&CLEAN_CART=ALL"
                          getButtonLinkId="get-it-now-ve_summer-sale"
                      >
                        <div className="blockList oneBlock">
                          <Text className="blue dark" color={tokens.textInk} fontSize={16} fontWeight={700}>Unlimited license</Text>
                        </div>
                          <Text className="ListItem one" color={tokens.textBody} fontWeight={400}>Make stunning videos with music and effects</Text>
                          <Text className="ListItem one" color={tokens.textBody} fontWeight={400}>Record video or capture screen</Text>
                          <Text className="ListItem one" color={tokens.textBody} fontWeight={400}>Turn your photos into vivid slideshows</Text>
                          <Text className="ListItem one" color={tokens.textBody} fontWeight={400}>Enhance the quality of your video</Text>
                          <Text className="ListItem one" color={tokens.textBody} fontWeight={400}>Create engaging video projects, tutorials and demos</Text>
                          <div className="priceList">
                            <Text className="new" color="#005BD0">$55.30</Text>
                            <Text className="old" color="#646161">$ 79.00</Text>
                          </div>
                      </ContentRowItem>
                    </div>

                      <ContentRowItem
                          disableBG={true}
                          imgLeft={false}
                          imageName={"avs_audio_editor_video_editor.webp"}
                          headerText={this.props.t("AVS Audio Editor + AVS Video Editor")}
                          buyButtonLink="https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&DESIGN_TYPE=2&SHORT_FORM=1&ORDERSTYLE=nLW0m5S5iLk=&COUPON=AVEditors30&CLEAN_CART=ALL"
                          buyButtonLinkId="buy-ae-ve_summer-sale"
                      >
                        <div className="blockList">
                          <Text className="red" color={tokens.textInk} fontSize={16} fontWeight={700}>Most popular</Text>
                          <Text className="blue" color={tokens.textInk} fontSize={16} fontWeight={700}>Unlimited license</Text>
                        </div>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={700} fontSize={24}>AVS Video Editor </Text>
                          <Text color={tokens.textBody} fontWeight={400} fontSize={22}>All-in-one video editing and recording software! Craft stunning videos with precision and style without special skills. Record, capture screen, trim, merge, apply effects, add audio and text overlays.</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={700}>AVS Audio Editor</Text>
                          <Text color={tokens.textBody} fontWeight={400} fontSize={22}>A complete audio toolkit for clear, polished sound! Cut, merge, and enhance audio with ease. Apply filters, remove noise, and fine-tune tracks for podcasts, music, or voiceovers.</Text>
                          <div className="priceList">
                            <Text className="new" color="#005BD0">$59.00</Text>
                            <Text className="old" color="#646161">$ 179.00</Text>
                        </div>
                      </ContentRowItem>

                      <ContentRowItem
                          disableBG={true}
                          imgLeft={true}
                          imageName={"avs_video_converter_video_editor.webp"}
                          headerText={this.props.t("AVS Video Converter + AVS Video Editor")}
                          buyButtonLink="https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&DESIGN_TYPE=2&SHORT_FORM=1&ORDERSTYLE=nLW0m5S5iLk=&COUPON=V25Suite&CLEAN_CART=ALL"
                          buyButtonLinkId="buy-vc-ve_summer-sale"
                      >
                        <div className="blockList">
                          <Text className="red" color={tokens.textInk} fontSize={16} fontWeight={700}>Video Suite</Text>
                          <Text className="blue" color={tokens.textInk} fontSize={16} fontWeight={700}>Unlimited license</Text>
                        </div>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={700} fontSize={24}>AVS Video Converter</Text>
                          <Text color={tokens.textBody} fontWeight={400} fontSize={22}>Convert, compress, resize, basic editing, over 100 formats, including 5K/6K/8K videos. Fast batch processing.</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={700} fontSize={24}>AVS Video Editor</Text>
                          <Text color={tokens.textBody} fontWeight={400} fontSize={22}>Edit, enhance, create video! Trim, merge, add 300+ visual effects, smooth transitions, text, and green screen. Enjoy 4K/HD support and ultra-fast rendering.</Text>
                          <div className="priceList">
                            <Text className="new" color="#005BD0">$59.00</Text>
                            <Text className="old" color="#646161">$ 179.00</Text>
                          </div>
                      </ContentRowItem>

                      <ContentRowItem
                          disableBG={true}
                          imgLeft={false}
                          imageName={"avs_audio_converter_audio_editor.webp"}
                          headerText={this.props.t("AVS Audio Converter + AVS Audio Editor")}
                          buyButtonLink="https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&DESIGN_TYPE=2&SHORT_FORM=1&ORDERSTYLE=nLW0m5S5iLk=&COUPON=30ASuite&CLEAN_CART=ALL"
                          buyButtonLinkId="buy-ac-ae_summer-sale"
                      >
                        <div className="blockList">
                          <Text className="red" color={tokens.textInk} fontSize={16} fontWeight={700}>Audio Suite</Text>
                          <Text className="blue" color={tokens.textInk} fontSize={16} fontWeight={700}>Unlimited license</Text>
                        </div>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={700} fontSize={24}>AVS Audio Editor</Text>
                          <Text color={tokens.textBody} fontWeight={400} fontSize={22}>Record audio from any input source, create audio mixes, remove noise, polish your recordings with special effects and filters, and more.</Text>
                          <Text className="ListItem" color={tokens.textBody} fontWeight={700} fontSize={24}>AVS Audio Converter</Text>
                          <Text color={tokens.textBody} fontWeight={400} fontSize={22}>Convert, compress, edit audio tags, create your audio books. Batch processing.</Text>
                        <div className="priceList">
                          <Text className="new" color="#005BD0">$55.30</Text>
                          <Text className="old" color="#646161">$ 79.00</Text>
                        </div>
                      </ContentRowItem>

                      <ContentRowItem
                          disableBG={true}
                          imgLeft={true}
                          imageName={"avs_audio_converter_video_converter.webp"}
                          headerText={this.props.t("AVS Audio Converter + AVS Video Converter")}
                          buyButtonLink="https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&DESIGN_TYPE=2&SHORT_FORM=1&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Conv25SuiT&CLEAN_CART=ALL"
                          buyButtonLinkId="buy-ac-vc_summer-sale"
                      >
                        <div className="blockList oneBlock">
                          <Text className="red" color={tokens.textInk} fontSize={16} fontWeight={700}>Ultimate converter bundle</Text>
                          <Text className="blue" color={tokens.textInk} fontSize={16} fontWeight={700}>Unlimited license</Text>
                        </div>
                        <Text color={tokens.textBody} fontWeight={400} fontSize={22}>All you need to make your audio and video files compatible with mobile devices, gadgets, popular video platforms and social media.</Text>
                        <div className="priceList">
                          <Text className="new" color="#005BD0">$55.30</Text>
                          <Text className="old" color="#646161">$ 79.00</Text>
                        </div>
                      </ContentRowItem>
                </div>

            <div className={`${styles.bottom} summer-last-block`}>
              <Text fontSize={42} fontWeight={700} color={"#005BD0"} className="bodyHeader whyHalloween" as="h1">Limited-time summer offer: get AVS4YOU tools you need at a price you'll love!</Text>
              <Text fontSize={32} fontWeight={600} color={"#D14200"} className="bodyHeader whyHalloween" as="h2">Start creating and saving today!</Text>
              <Button className={`${styles.buyButton} mainButton`} textTransform="uppercase" onClick={this.scrollToBuy}>
                  <span className="style-button">buy now</span>
              </Button>
          </div>
      </Layout>
    );
  }
};
export default withI18next({ ns: "common" })(SummerSale);
