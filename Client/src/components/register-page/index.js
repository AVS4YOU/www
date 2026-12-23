import React from "react";
import { Helmet } from "react-helmet";
import { withPrefix } from "gatsby";
import Cookies from 'universal-cookie';
import Text from '../text';
import Layout from "../layout";
import PanelCollapse from "../panel-collapse";
import Button from "../button";
import ImageGQL from "../image-gql";
import ScrollUpButton from '../scroll-up-button';
import ScreenshotsCarousel from '../screenshot-carousel';
import LastDay, { currentMonth } from '../last-day';
import Link from '../link';
import { UpsellModal, upsellModalStyles } from './upsell-modal';
import tokens from "../../styles/tokens";
import "../../styles/register.less";

import VideoIcon from '../../images/register/register-video-icon.svg';
import GuaranteeIcon from '../../images/register/register-guarantee-icon.svg';
import ManyYearsIcon from '../../images/register/register-many-years-icon.svg';
import SecureIcon from '../../images/register/register-secure-icon.svg';
import SupportIcon from '../../images/register/register-support-icon.svg';
import PeopleIcon from '../../images/register/register-people-icon.svg';

const shareItHrefUnlim = "https://order.shareit.com/cart/add?vendorid=200281390&PRODUCT[300919255]=1";
const shareItHrefOneYear = "https://order.shareit.com/cart/add?vendorid=200281390&PRODUCT[300919254]=1";

const regExp = /=regnow:(.*):/;

// Question, answer; the last answer is followed by the link to the refund policy
const questions = [
  ["What is the difference between 1 Year and Unlimited Subscription types", "1 Year Subscription grants you a full access to all AVS4YOU programs during a year whereas there are no time limitations for using AVS4YOU Unlimited Subscription"],
  ["What happens when 1 year Subscription gets expired?", "All AVS4YOU programs become unregistered and a watermark will be added to the output files"],
  ["What are the limitations of unactivated AVS4YOU software?", "A voice logo is applied to output audio files and in the video programs a watermark is added to the output files throughout the whole video"],
  ["How can I get rid of the annoying voice logo and watermark?", "It is necessary to buy an AVS4YOU subscription and activate the software with the license key"],
  ["May I transfer the license key to a new computer?", "According to AVS4YOU license policy it is not allowed to transfer the license from one computer to another In this case it is necessary to buy an additional subscription"],
  ["May I use AVS4YOU software on multiple computers with the same license key?", "One license key can be used to activate the software on a single computer If you want to use the software on multiple computers you need to buy the appropriate number of subscriptions"],
  ["Is my payment information secure", "Yes, it is All transactions are processed via the 2Checkout payment gateway 2Checkout provides the highest standards of online security and guarantees the safety of your payments and personal information"],
  ["I want a refund How can I get my money back", "If you experience technical or other problems that cannot be solved, you can get a complete refund of your purchase price within 30 days"],
];

const Price = ({ t, oldPrice, price }) => (
  <div className="price-block">
    <Text className="prev-price-text">{t(oldPrice)}</Text>
    <Text className="current-price-text"><span>{t("$")}</span>{t(price)}</Text>
  </div>
);

const FrenchYearPrice = ({ t }) => (
  <div className="price-block french-pricing">
    <Text className="monthly-price-text">
      <span>{t("fr year price in month")}</span>
    </Text>
    <Text className="annual-billing-text">
      {t("fr Facturation annuelle")} <span>{t("fr year price in year")}</span>
    </Text>
  </div>
);

const FrenchUnlimitedPrice = ({ t }) => (
  <div className="price-block french-pricing">
    <Text className="monthly-price-text">{t("fr unlimited price in month")}</Text>
    <Text className="annual-billing-text">
      <span>{t("fr unlimited price in year")}</span> {t("fr facturés")}
    </Text>
    <Text className="payment-type-text">{t("fr Paiement unique")}</Text>
  </div>
);

const Screenshots = ({ t }) => {
  const images = [t("video editor slider2 jpg"), t("video converter edit your videos jpg"), t("video remaker edit video files min jpg"), t("audio editor edit all key jpg"), t("audio converter bath jpg")];

  return (
    <ScreenshotsCarousel
      titleImage={[t("AVS Video Editor"), t("AVS Video Converter"), t("AVS Video ReMaker"), t("AVS Audio Editor"), t("AVS Audio Converter")]}
      descriptionImage={[t("Make your home videos"), t("Easily convert videos"), t("Edit video files"), t("Enhance your audio"), t("Convert your audio")]}
      imageNames={images}
      imageNamesPopup={images}
      altText={["slideCarousel1", "slideCarousel2", "slideCarousel3"]}
    />
  );
};

// The purchase page: register.aspx, and register-ac.aspx and register-vc.aspx for the visitors of the audio and video
// converters.
//   name                  end of the ids of the links
//   oneYearButtonId       id of the button "Buy now" of the 1 year subscription
//   refundHref            address of the refund policy
//   saleTextSign          text after the month in "70% OFF! In December only!"
//   hasFrenchPrices       monthly prices on the French page
//   hasScreenshots        the slider with the five programs
//   upsellModalPhoneTop   place of the window "Upgrade now" on a phone
class RegisterPage extends React.PureComponent {

  constructor(props){
    super(props);
    this.cookies = new Cookies();

    this.affiliateID = "";
    this.siteTrasingCookie = this.cookies.get("Site_Tracing");

    if(this.siteTrasingCookie){
      this.affiliateID = this.siteTrasingCookie.match(regExp)[1];
    };

    this.state = {
      hrefUnlim: this.siteTrasingCookie ? shareItHrefUnlim + `&languageid=1&currency=USD&affiliate=${this.affiliateID}` : this.props.t("defaultHrefUnlim"),
      hrefOneYear: this.siteTrasingCookie ? shareItHrefOneYear + `&languageid=1&currency=USD&affiliate=${this.affiliateID}` : this.props.t("defaultHrefOneYear"),
      documentLoaded: false,
    };
  }

  componentDidMount(){
    const SRCParam = new Cookies().get('SRC');

    if(SRCParam){
      this.setState({
        hrefUnlim: this.state.hrefUnlim+"&SRC="+SRCParam,
        hrefOneYear: this.state.hrefOneYear+"&SRC="+SRCParam,
      })
    }

    this.setState({
      documentLoaded: true
    })
  }

  render(){
    const { t, pageContext, name, oneYearButtonId, refundHref, saleTextSign, hasFrenchPrices, hasScreenshots, upsellModalPhoneTop } = this.props;
    const pricesAreFrench = hasFrenchPrices && pageContext.locale === 'fr';

    return (
      <Layout
        className="register"
        pageContext={pageContext}
        t={t}
        title={t("AVS4YOU Get professionals multimedia tools")}
        metaDescription={t("registerMetaDescription")}
        metaKeywords=""
      >
        <Helmet>
          {<script type='text/javascript'>{`
                  window._vwo_code = window._vwo_code || (function(){
                  var account_id=279977,
                  settings_tolerance=5000,
                  library_tolerance=5000,
                  use_existing_jquery=false,
                  is_spa=1,
                  hide_element='body',

                  /* DO NOT EDIT BELOW THIS LINE */
                  f=false,d=document,code={use_existing_jquery:function(){return use_existing_jquery;},library_tolerance:function(){return library_tolerance;},finish:function(){if(!f){f=true;var a=d.getElementById('_vis_opt_path_hides');if(a)a.parentNode.removeChild(a);}},finished:function(){return f;},load:function(a){var b=d.createElement('script');b.src=a;b.type='text/javascript';b.innerText;b.onerror=function(){_vwo_code.finish();};d.getElementsByTagName('head')[0].appendChild(b);},init:function(){
                  window.settings_timer=setTimeout(function () {_vwo_code.finish() },settings_tolerance);var a=d.createElement('style'),b=hide_element?hide_element+'{opacity:0 !important;filter:alpha(opacity=0) !important;background:none !important;}':'',h=d.getElementsByTagName('head')[0];a.setAttribute('id','_vis_opt_path_hides');a.setAttribute('type','text/css');if(a.styleSheet)a.styleSheet.cssText=b;else a.appendChild(d.createTextNode(b));h.appendChild(a);this.load('https://dev.visualwebsiteoptimizer.com/j.php?a='+account_id+'&u='+encodeURIComponent(d.URL)+'&f='+(+is_spa)+'&r='+Math.random());return settings_timer; }};window._vwo_settings_timer = code.init(); return code; }());
              `}
          </script>}
          {this.state.documentLoaded && <script src={withPrefix('impact-affiliates-run.js')} type="text/javascript" />}
          <style>{upsellModalStyles(upsellModalPhoneTop)}</style>
          <script type='text/javascript' src='https://secure.2checkout.com/checkout/client/twoCoInlineCart.js' />
        </Helmet>

        <div className="screen-wrapper first">
          <Text className="get-tools-text" as="h5" style={{marginTop:"5px"}}>{t("Get 5 professional multimedia programs in 1 package + Free upgrades + Free support")}</Text>
          <div className="sale-text">
            <Text as="h1">{t("70% OFF!")} <br className="mobile-br"/> {t("In")} {t(currentMonth)}{saleTextSign} {t("only!")}</Text>
          </div>
          <Text className="get-tools-text" as="h5">{t("AVS4YOU Multimedia Suite for Windows")}</Text>
          <div className="buy-block-wrapper">
            <div className="buy-block">
              <Text className="subscription-time-text" as="h3">{t("1 year")}</Text>
              <Text className="access-sub-text">{t("subscription_rc")}</Text>
              <Text className="access-limit">{t("1 year access_rc")}</Text>
              <Text className="sub-now-text">{t("Subscribe now for")}</Text>
              {pricesAreFrench ? <FrenchYearPrice t={t} /> : <Price t={t} oldPrice="$69/00" price="39/00" />}
              <Text className="limited-offer-text">{t("Time limited offer")}</Text>
              <LastDay />
              <Button
                backgroundColor="orange"
                color={tokens.textOnDark}
                href={this.state.hrefOneYear}
                className="buy-block-button"
                id={oneYearButtonId}
              >
                {t("Buy now")}
              </Button>
            </div>
            <div className="buy-block unlimited-block">
              <div className="popular-banner">
                <Text as="p">{t("Most popular")}</Text>
              </div>
              <div className="unlimited-block-content">
                <Text className="subscription-time-text" as="h3">{t("Unlimited_rc")}</Text>
                <Text className="access-sub-text">{t("subscription_rc")}</Text>
                <Text className="access-limit">{t("Unlimited access_rc")}</Text>
                <Text className="sub-now-text">{t("Subscribe now for")}</Text>
                {pricesAreFrench ? <FrenchUnlimitedPrice t={t} /> : <Price t={t} oldPrice="$199/00" price="59/00" />}
                <Text className="limited-offer-text">{t("Time limited offer")}</Text>
                <LastDay />
                <Button
                  href={this.state.hrefUnlim}
                  backgroundColor="orange"
                  color={tokens.textOnDark}
                  className="buy-block-button"
                  id="unlimited_button"
                >
                  {t("Buy now")}
                </Button>
              </div>
            </div>
          </div>
          <div className="availableCarts">
            <ImageGQL imageName="register-available-carts.png"/>
          </div>
          <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain" />
        </div>
        {hasScreenshots && <Screenshots t={t} />}
        <div className="screen-wrapper">
          <Text as="h2" className="common__heading">
            {t("Why choose AVS4YOU?")}
          </Text>
          <div className="why-choose-wrapper">
            <tr className="first-tr">
              <div className="why-choose-item">
                <img src={VideoIcon} className="icon" alt="Video Icon"/>
                <Text className="text">{t("5 multimedia programs in 1 package")}</Text>
              </div>
              <div className="why-choose-item">
                <img src={SecureIcon} className="icon" alt="Secure Icon"/>
                <Text className="text">{t("100% secure, ad-free, virus-free")}</Text>
                <Text className="text" style={{paddingTop:"0px"}}>{t("ad-free, virus-free")}</Text>
              </div>
              <div className="why-choose-item">
                <img src={GuaranteeIcon} className="icon" alt="Guarantee Icon"/>
                <Text className="text" id="text_link">
                  <Link to="/moneyback.aspx" id={`moneyback_${name}`}>
                    {t("30-day Money-back guarantee")}
                  </Link>
                </Text>
              </div>
            </tr>

            <tr>
              <div className="why-choose-item">
                <img src={ManyYearsIcon} className="icon" alt="Many Years Icon"/>
                <Text className="text">{t("No watermark")}</Text>
              </div>
              <div className="why-choose-item">
                <img src={SupportIcon} className="icon" alt="Support Icon"/>
                <Text className="text">{t("Free support, free updates")}</Text>
              </div>
              <div className="why-choose-item">
                <img src={PeopleIcon} className="icon" alt="People Icon"/>
                <Text className="text">{t("20M happy users worldwides")}</Text>
              </div>
            </tr>
          </div>
        </div>
        <div>
          <div className="questions-wrapper">
            <Text as="h2" className="common__heading">
              {t("Frequently asked questions")}
            </Text>
            <div className="questions-block">
              {questions.map(([question, answer], index) => (
                <PanelCollapse key={question} className="panelCollapse" panelName={t(question)}>
                  <div className="collapseContent">
                    <Text className="hiddenText">
                      {t(answer)}
                      {index === questions.length - 1 &&
                        <> <a id={`refund_${name}`} href={refundHref} target="_blank" rel="noreferrer noopener">{t("Check our Refund Policy")}</a> {t("to find out if you are eligible for a full refund")}</>
                      }
                    </Text>
                  </div>
                </PanelCollapse>
              ))}
            </div>
          </div>
        </div>
        <UpsellModal />
      </Layout>
    );
  }
};

export default RegisterPage;
