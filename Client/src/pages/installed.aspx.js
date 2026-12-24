import React from "react";
import withI18next from "../components/withI18next";
import Text from '../components/text';
import ImageGQL from "../components/image-gql";
import Layout from "../components/layout";
import Slider from "react-slick";
import Link from "../components/link";
import affiliateHref from "../affiliate-href";

import cutOrTrim        from "../images/installed/02.svg";
import applyEffects     from "../images/installed/03.svg";
import addBackground    from "../images/installed/01.svg";
import saveMovie        from "../images/installed/05.svg";
import tokens from "../styles/tokens"; 
import styles from "./installed.module.scss";

const date = new Date();
const currentYear = date.getFullYear();

class Installed extends React.PureComponent {
    constructor(props) {
        super(props);
        this.play = this.play.bind(this);
        this.pause = this.pause.bind(this);

        this.state = {
            hrefUnlim: this.props.t("defaultHrefUnlim") + `&SRC=ThanksInstallation_VE_${this.props.t("en")}`,
            documentLoaded: false,
          };
      }

      componentDidMount(){  
        // The cookies are read after the first render: the built page has the links for everybody, and React
        // changes a link of the built page only when the state changes
        this.setState({
         hrefUnlim: affiliateHref(this.state.hrefUnlim),
         documentLoaded: true
       })
      }

      play() {
        this.slider.slickPlay();
      }
      pause() {
        this.slider.slickPause();
      }
    
    state = {
        slideIndex: 0,
        updateCount: 0
      };
render(){
    const settings = {
        dots: false,
        dotsClass: "slick-dots",
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        vertical: true,
        verticalSwiping: false,
        arrows: false,
        autoplay: true,
        autoplaySpeed: 2000,
        beforeChange: (current, next) => this.setState({ activeSlide: next }),
      };
      const SlidesImage = [{
        nameSlide:"1.webp",  
      },{
        nameSlide:"2.webp",  
      },{
        nameSlide:"3.webp",  
      },{
        nameSlide:"4.webp",  
      },{
        nameSlide:"5.webp",  
      },
    ]
      const Slides = () =>  
      SlidesImage.map(num => (
          <div className="Slides" key={num.nameSlide}>
            <ImageGQL imageName={num.nameSlide} className={num.nameSlide}/>
          </div>    
        ));  
    return (
      <Layout 
        headerIsDisabled={true}
        footerIsDisabled={true}
        className="installed-page" 
        pageContext={this.props.pageContext} 
        t={this.props.t}
        title={this.props.t("AVS4YOU best software for processing video audio image")}
        metaDescription={this.props.t("installedMetaDescription")}
        metaKeywords=""
      >
          
<div className={styles.footer}>
         <div id="centerall">   
        <div className="landing-first-block">
            <div className="landing-first-block-narrow">
                <Link id="main_installed" className="lfb-logo" to="/"></Link>
                <div className="lfb-language">
                    <ul className="top-menu">
                        <li><Link id="buy-now_installed" to="/register.aspx">{this.props.t("Buy now")}</Link></li>
                        <li><a id="support_installed" target="_blank" rel="noreferrer noopener" href={this.props.t("installed-support-avs4you-login")} >{this.props.t("Support")}</a></li>
                        <li><Link id="privacy_installed" to="/privacy.aspx">{this.props.t("Privacy")}</Link></li>
                    </ul>
                </div>
                <div className="lfb-header-title">
                    <h1>{this.props.t("Thank you")} <span>{this.props.t("for installing")} <b>{this.props.t("AVS Video Editor!")}</b></span>
                    <span style={{fontSize:tokens.fontSize28}}>{this.props.t("JP for installing")}</span>
                    <span style={{fontSize:tokens.fontSize55, color:"#0f5b59"}}>{this.props.t("JP Thank you")}</span>
                    </h1>
                </div>
                <span>
                <div className="lfb-offer">
                    <a id="landingPage_lndingInside_ctl03_ctl00_AVSPaySystemDispatcherControl1 exclusive-offer-only-today_installed"
                    href={this.props.t(`${this.state.hrefUnlim}`)}
                       style={{paddingTop: '16px'}}
                    ><span>{this.props.t("Exclusive Offer Only Today ")}</span></a>
                </div>                                    
                </span>
            </div>
        </div>
        <div className="landing-one-half-block">
            <div className="landing-one-half-block-narrow">
            <ImageGQL className="lohbn-image-block" imageName={this.props.t("lohbn-image-block-en-webp")} />
                <div className="lohbn-text-block">  
                    <p className="lohbn-text">{this.props.t("Save 70% on the full version and ")} <br />{this.props.t("get extra 10 multimedia programs as a gift!")}</p>
                    <p className="lohbn-price"><span className="price-currency">{this.props.t("$")}</span>{this.props.t("59 ")}<span className="price-currency"></span></p>
                    <p className="lohbn-regular-price">{this.props.t("Regularly")} <span className="lohbn-rp"><span className="price-currency">{this.props.t("$")}</span>{this.props.t("199 ")}</span></p>
                    <span><a id="landingPage_landingInside_ctl01_ctl00_psdc3 buy-now-main_installed"
                    href={this.state.hrefUnlim}
                    ><b className="lohbn-buy-button buy-button-bottom" style={{paddingTop: '7px'}}       >{this.props.t("Buy now!")}</b></a></span>
                </div>
            </div>
        </div>
        <div className="landing-second-block">
            <div className="landing-second-block-narrow">
                <h2>{this.props.t("Just")}<b>{this.props.t("Just a few clicks –")} </b> {this.props.t("and you will have")} <br />{this.props.t("a stunning video made")}</h2>
                <div className="lsbn-subheader">{this.props.t("JP easy steps")}<b> {this.props.t(" 5 ")}</b> {this.props.t("easy steps to create a movie")}</div>
                
                <div className={styles.slider}>
                    <ul className="slick-dots" id="slick-steps">
                        <li aria-hidden="true" onClick={() => this.slider.slickGoTo(0)}><div className="landing-soft-feature1"><Text className="landing-soft-feature-text" style={{height: 'calc(100% - 24px)', paddingTop: '24px'}}>{this.props.t("Upload media files")}</Text></div></li>
                        <li aria-hidden="true" onClick={() => this.slider.slickGoTo(1)}><div className="landing-soft-feature2"><Text className="landing-soft-feature-text" style={{height: 'calc(100% - 24px)', paddingTop: '24px'}}>{this.props.t("Cut or trim videos")}</Text></div></li>
                        <li aria-hidden="true" onClick={() => this.slider.slickGoTo(2)}><div className="landing-soft-feature3"><Text className="landing-soft-feature-text" style={{height: 'calc(100% - 24px)', paddingTop: '24px'}}>{this.props.t("Apply effects and transitions")}</Text></div></li>
                        <li aria-hidden="true" onClick={() => this.slider.slickGoTo(3)}><div className="landing-soft-feature4"><Text className="landing-soft-feature-text" style={{height: 'calc(100% - 24px)', paddingTop: '24px'}}>{this.props.t("Add background audio and text")}</Text></div></li>
                        <li aria-hidden="true" onClick={() => this.slider.slickGoTo(4)}><div className="landing-soft-feature5"><Text className="landing-soft-feature-text" style={{height: 'calc(100% - 24px)', paddingTop: '24px'}}>{this.props.t("Save your movie and share")}</Text></div></li>
                    </ul>
                    <Slider ref={slider => (this.slider = slider)} {...settings}>  
                        {Slides()}
                    </Slider>
                </div>

            </div>
        </div>
        <div className="landing-last-block">
            <div className="landing-last-block-narrow">
                <div className="llbn-howto-blocks">
                    <div className="llbn-ht-block llbnht-block1"><a id="how-to-use-item_installed" target="_blank" rel="noreferrer noopener" href={this.props.t("installed-avs4you-guides-how-to-use-the-chromakey-effect-in-avs-video-editor")} >{this.props.t("How to use the")} <b>{this.props.t("Chroma Key effect")}</b></a></div>
                    <div className="llbn-ht-block llbnht-block2"><a id="impressive-slideshow-item_installed" target="_blank" rel="noreferrer noopener" href={this.props.t("installed-avs4you-guides-create-video-slideshow")} >{this.props.t("How to create an")} <b>{this.props.t("impressive slideshow")}</b></a>{this.props.t("im AVS Video Editor?")}</div>
                    <div className="llbn-ht-block llbnht-block3"><a id="featured-guides-item_installed" target="_blank" rel="noreferrer noopener" href={this.props.t("installed-avs4you-guides-how-to-start-working-with-video-editor")} >{this.props.t("lang Featured guides")}<b>{this.props.t("Featured guides")}</b> {this.props.t("to work with AVS Video Editor efficiently effortlessly")}</a></div>
                    <div className="llbn-ht-block llbnht-block4"><a id="help-center-item_installed" target="_blank" rel="noreferrer noopener" href={this.props.t("installed-onlinehelp-avs4you-avs-video-editor")} >{this.props.t("Any questions on how to buy, activate, or use the program? Visit online")} <b>{this.props.t("Help Center")}</b></a>{this.props.t("lang Help Center")}</div>
                </div>
                <span><a id="landingPage_landingInside_ctl02_ctl00_psdc3 buy-now-second_installed"
                href={this.state.hrefUnlim}
                ><b className="lohbn-buy-button buy-button-bottom" style={{paddingTop: '8'}}>{this.props.t("Buy now!")}</b></a></span>
            </div>
        </div>
        <div className="landing-footer">
            <div className="landing-footer-narrow">
                <ul>
                    <li><Link id="buy-now2_installed" to="/register.aspx">{this.props.t("Buy now")}</Link></li>
                    <li><a id="support2_installed" target="_blank" rel="noreferrer noopener" href="https://support.avs4you.com/">{this.props.t("Support")}</a></li>
                    <li><Link id="affiliates_installed" to="/affiliates.aspx">{this.props.t("Affiliates")}</Link></li>
                    <li><Link id="education_installed" to="/education.aspx">{this.props.t("Education")}</Link></li>
                    <li><Link id="partners_installed" to="/partners.aspx">{this.props.t("Partners")}</Link></li>
                    <li><Link id="eula_installed" to="/license-agreement.aspx">{this.props.t("EULA")}</Link></li>
                    <li><Link id="privacy_installed" to="/privacy.aspx">{this.props.t("Privacy")}</Link></li>
                </ul>
                <div className="lfn-copyright" style={{paddingLeft: "15px;"}}><Link id="home-footer_installed" to="/" ><Text color={tokens.textOnDark} fontSize={16}>{this.props.t("Ascensio System SIA")}</Text></Link>&nbsp;&nbsp;&nbsp;<Text color={tokens.textOnDark} fontSize={16}> {currentYear} {this.props.t("All rights reserved")}</Text></div>
            </div>
        </div>
        </div>
        </div>
</Layout>

    );
  }
};
export default withI18next({ ns: "common" })(Installed);
