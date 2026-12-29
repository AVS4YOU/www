import React from "react";
import withI18next from "../components/withI18next";
import Text from '../components/text';
import Layout from "../components/layout";
import Button from "../components/button";
import ImageGQL from "../components/image-gql";
import ScrollUpButton from '../components/scroll-up-button';
import ScrollArea from "../components/scroll-area";
import tokens from "../styles/tokens";
import styles from "./moneyback.module.scss";

class Moneyback extends React.PureComponent {

render(){
    return (
      <div className={styles.moneyback}>
      <Layout 
        className="moneyback" 
        pageContext={this.props.pageContext} 
        t={this.props.t}
        title={this.props.t("moneybackMetaTitle")}
        metaDescription={this.props.t("moneybackMetaDescription")}
        metaKeywords=""
      >
        <div className="header">
            <ImageGQL className="headerBackgroundImage" imageName="moneyback_main_back.webp" style={{position: "absolute"}}/>
            <div className="header__background-gradient">
              <div className="header__body">
                <div className="header__body-wrapper">
                  <Text as="h1" className="header__heading">{this.props.t("30 Days")}<span className="colorMoneyback" color={tokens.orangeCheck}>{this.props.t("Moneyback")}</span>{this.props.t("Guarantee")}</Text>
                  <Text as="h3" className="header__subtitle">{this.props.t("In case you are not satisfied with the software bought from the wwwavs4youcom web site, you can have your money back within 30 days since the purchase")}</Text>
               
                  <ScrollArea id="scroll-to-down_moneyback" to="choose-program__info" spy={true} smooth={true} offset={0} duration={700} className="scrollToButton download">
                  <Button className="header__button" textClassName="header__button-text" href="">{this.props.t("Learn more")}</Button>
                </ScrollArea>
                </div>
              </div>
            </div>
        </div>
        <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain" />
        <div className="body-reasons screen-wrapper">
            <div className="choose-program">
                <div className="choose-program__wrapper" id="choose-program__info">
                <div className="choose-program__round-wrapper-wp">
                </div>
                  <Text as="h2" className="common__heading">
                  {this.props.t("Moneyback rules")}
                  </Text>
                  <Text className="choose-program__list">
                    {this.props.t("The moneyback is applicable for all the subscription types (at the moment this includes the unlimited and the one-year subscription types)")}
                  </Text>
                  <Text className="choose-program__list">
                   {this.props.t("We reserve the right to suspend moneyback service at any moment Nevertheless all the requests for moneyback before this date will be accepted")}
                  </Text>
                </div>
                </div>       
        </div>
        <div className="choose-program screen-wrapper">
        <div className="body-reasons screen-wrapper-wp">
        <div className="choose-program__round-wrapper-wp-st">
                </div>
        <Text as="h2" className="common__heading">
                  {this.props.t("Moneyback procedure")}
                  </Text>
          <div className="body-reasons__wrapper">
            <div className="common-info-block">
            <div className="choose-program__round-wrapper">
                <Text as="h3" className="round-and-number">
                    01
                </Text>
            </div>
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Download application")}
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("Please")} <a target="_blank" rel="noreferrer noopener" id="download_moneyback" href="https://onlinehelpstaticcontents.avs4you.com/downloads/documents/avslicenseremoval.exe" className="hrefMoneyback">{this.props.t("download")}</a> {this.props.t("a small application here and run it on the computer where the AVS4YOU programs have been installed This program will delete all the registration information from the computer and the AVS4YOU programs status will turn to 'Non-activated'")}
              </Text>
            </div>

            <div className="common-info-block">
            <div className="choose-program__round-wrapper">
                <Text as="h3" className="round-and-number">
                    02
                </Text>
            </div>
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Send form")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("After that download our")}<a target="_blank" rel="noreferrer noopener" id="refund-form_moneyback" href={this.props.t("refund")} className="hrefMoneyback">{this.props.t("refund form")}</a>{this.props.t("and print it When you correctly fill in and sign this document, send it to the + 44 207 182 6722 fax number Its electronic copy can also be sent via")}<a target="_blank" rel="noreferrer noopener" id="support-form_moneyback" href={this.props.t("about-us-support-avs4you-login")} className="hrefMoneyback">{this.props.t("support form")}</a>{this.props.t("as an attachment")}
              </Text>
            </div>

            <div className="common-info-block">
            <div className="choose-program__round-wrapper">
                <Text as="h3" className="round-and-number">
                    03
                </Text>
            </div>
              <Text as="h4" className="common-info-block__headline">
              {this.props.t("Get moneyback")} 
              </Text>
              <Text className="common-info-block__text">
                {this.props.t("The moneyback will be performed the same way the purchase was done For instance, if you paid using a credit card, the money will be returned to the credit card bank account used")}
              </Text>
            </div>

          </div>
        </div>
        </div>
      </Layout>
      </div>
    );
  }
};
export default withI18next({ ns: "common" })(Moneyback);
