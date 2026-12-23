import React from 'react';
import PropTypes from "prop-types";
import Header from "./header";
import styled from 'styled-components';
import "./layout.css";
import "../styles/common.less"
import Footer from "./footer";
import {TinyFooter} from "./footer/tinyFooter";
import {PageContext} from '../context/page-context';
import {Helmet} from "react-helmet";
import {withPrefix} from "gatsby";
import Cookies from 'universal-cookie';
import CookieMessage from "../components/cookie-message";
import {getCookieConsentValue} from "react-cookie-consent";
import CustomLink from '../components/link';
import HalloweenSideBanner from "../components/halloween-side-banner";
import {detectInstallerType, getInstallerLink} from "./download-links";

import banner from '../images/banner.png'
import {XClose} from "../images/icons/xClose";
import { Trans } from 'react-i18next';
import AdventBannerGift from "../images/advent-calendar/2026/days/day-1.svg";
import AdventBannerSanta from "../images/advent-calendar/2026/days/day-24.svg";
import { getPageUrl } from "../page-url";
import tokens from "../styles/tokens";

// Advent Calendar 2026 banner on top of every page.
const SHOW_ADVENT_BANNER = true;
// Black Friday "Wheel of Luck" banner and wheel. Hidden until the next Black Friday:
// set to true (and SHOW_ADVENT_BANNER to false) to bring them back.
const SHOW_BLACK_FRIDAY = false;
// Halloween side banner (the tab on the right edge of every page). Hidden until the next Halloween:
// set to true to bring it back (check the coupon in halloweenBannerLinks first).
const SHOW_HALLOWEEN_SIDE_BANNER = false;

// Fonts of the seasonal banners, each loaded only while its switch above is on. The font of the site,
// Open Sans, comes from gatsby-config.js. With all switches off there is no stylesheet to link: null.
const BANNER_FONTS = [
    SHOW_HALLOWEEN_SIDE_BANNER && "family=Creepster",
    SHOW_BLACK_FRIDAY && "family=Sora:wght@700",
    SHOW_BLACK_FRIDAY && "family=Unbounded:wght@300;800",
].filter(Boolean);
const GOOGLE_FONTS_URL = BANNER_FONTS.length > 0
    ? "https://fonts.googleapis.com/css2?" + [...BANNER_FONTS, "display=swap"].join("&")
    : null;

const halloweenBannerLinks = {
    en: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    fr: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=fr&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    de: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=de&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    es: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=es&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    it: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=it&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    jp: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=JPY&LANGUAGES=ja&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    nl: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=nl&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    pt: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=USD&LANGUAGES=pt-br&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    pl: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=pl&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    zh: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=CNY&LANGUAGES=zh&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    da: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=da&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    ko: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=KRW&LANGUAGES=ko&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
};

const StyledPL = styled.div`
position: relative;
text-align: center;
background: #000000;

  @media (max-width: ${tokens.bp750}) {
    display: none;
  }

  .PLnewAvs {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    box-sizing: border-box;
    width: 100%;
    height: 64px;
    padding: 0 24px;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    background:
        linear-gradient(90deg, rgba(191, 199, 207, 0) 0%, rgba(191, 199, 207, 0.35) 50%, rgba(191, 199, 207, 0) 100%) bottom / 100% 1px no-repeat,
        #000000;
    white-space: nowrap;

    @media (max-width: 1249px) {
        gap: 12px;
    }

    @media (max-width: ${tokens.bpTablet}) {
        gap: 10px;
        padding: 0 16px;
    }
  }

  .PL-title {
    display: flex;
    align-items: baseline;
    gap: 0.4em;
    margin: 0;
    font-family: "Unbounded", "Open Sans", sans-serif;
    font-size: ${tokens.fontSize24};
    line-height: normal;
    text-transform: uppercase;

    @media (max-width: 1249px) {
        font-size: ${tokens.fontSize20};
    }

    @media (max-width: ${tokens.bpTablet}) {
        font-size: ${tokens.fontSize16};
    }
  }

  .PL-accent {
    font-weight: 800;
    letter-spacing: -0.01em;
    color: #F1F341;
  }

  .PL-light {
    font-weight: 300;
    letter-spacing: -0.02em;
    color: #F7F8F7;

    /* Narrow screens keep the offer and the button only. */
    @media (max-width: 959px) {
        display: none;
    }
  }

  .PL-text {
    margin: 0;
    font-family: ${tokens.fontSans};
    font-size: ${tokens.fontSize18};
    font-weight: ${tokens.fontWeightRegular};
    line-height: normal;
    letter-spacing: -0.01em;
    color: ${tokens.greyLight};

    b {
        font-weight: ${tokens.fontWeightBold};
        color: #F1F341;
    }

    @media (max-width: 1249px) {
        font-size: ${tokens.fontSize16};
    }

    @media (max-width: ${tokens.bpTablet}) {
        font-size: ${tokens.fontSize14};
    }
  }

  .PL-button {
    flex: none;
    padding: 8px 16px;
    border-radius: ${tokens.radiusSm};
    background: linear-gradient(180deg, #BFC7CF 0%, #E5EBF0 47%, #D0D8DF 100%);
    font-family: ${tokens.fontSans};
    font-size: ${tokens.fontSize14};
    font-weight: ${tokens.fontWeightSemibold};
    line-height: normal;
    text-transform: uppercase;
    color: #172027;
    transition: background 0.2s;

    @media (max-width: ${tokens.bpTablet}) {
        padding: 6px 12px;
        font-size: ${tokens.fontSize12};
    }
  }

  .PLnewAvs:hover .PL-button {
    background: linear-gradient(180deg, #CDD4DB 0%, #F2F6F9 47%, #DDE4EA 100%);
  }
`;

const StyledAdventPL = styled.div`
  position: relative;
  text-align: center;
  background: ${tokens.navyPromo};

  a {
    text-decoration: none;
  }

  .advent-pl {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    box-sizing: border-box;
    width: 100%;
    min-height: 64px;
    padding: 8px 24px;
    background:
        radial-gradient(circle, rgba(255, 255, 255, 0.7) 1.5px, transparent 2px) 0 0 / 120px 40px,
        radial-gradient(circle, rgba(244, 190, 48, 0.8) 1.5px, transparent 2px) 60px 20px / 120px 40px,
        ${tokens.navyPromo};
    font-family: ${tokens.fontSans};
    color: ${tokens.textOnDark};

    @media (max-width: ${tokens.bp750}) {
        gap: 12px;
        padding: 8px 16px;
    }
  }

  .advent-pl__img {
    flex: none;
    width: 48px;
    height: 48px;
    border-radius: ${tokens.radiusLg};
    box-shadow: 3px 4px 8px rgba(0, 0, 0, 0.35);
    transition: transform 0.3s;

    @media (max-width: ${tokens.bpPhoneL}) {
        display: none;
    }
  }

  .advent-pl__img--left {
    transform: rotate(-6deg);
  }

  .advent-pl__img--right {
    transform: rotate(6deg);
  }

  a:hover .advent-pl__img--left {
    transform: rotate(-12deg) scale(1.05);
  }

  a:hover .advent-pl__img--right {
    transform: rotate(12deg) scale(1.05);
  }

  .advent-pl__text {
    margin: 0;
    font-size: ${tokens.fontSize20};
    font-weight: ${tokens.fontWeightSemibold};
    line-height: 1.3;
    color: ${tokens.textOnDark};

    @media (max-width: ${tokens.bpTablet}) {
        font-size: ${tokens.fontSize16};
    }

    @media (max-width: ${tokens.bp750}) {
        font-size: ${tokens.fontSize14};
    }
  }

  .advent-pl__accent {
    font-weight: ${tokens.fontWeightBold};
    color: ${tokens.goldPromo};
  }

  .advent-pl__nowrap {
    white-space: nowrap;
  }

  /* Phones keep the call to action only, so the banner stays within two lines. */
  .advent-pl__lead {
    @media (max-width: ${tokens.bpPhoneL}) {
        display: none;
    }
  }

  .advent-pl__button {
    flex: none;
    padding: 8px 16px;
    border-radius: ${tokens.radiusLg};
    background: ${tokens.brandOrange};
    font-size: ${tokens.fontSize14};
    font-weight: ${tokens.fontWeightSemibold};
    line-height: normal;
    text-transform: uppercase;
    color: #FEFEFE;
    transition: background 0.2s;

    @media (max-width: ${tokens.bp750}) {
        display: none;
    }
  }

  a:hover .advent-pl__button {
    background: #F07D1A;
  }
`;

const StyledLayout = styled.div`
  min-width: 300px;
`;

const BannerWrapper = styled.div`
  position: fixed;
  width: 100%;
  height: 100vh;
  z-index: 1000000;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
`

const BannerPaddingBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 13px 20px 24px 20px;
`

const BannerWrapperContent = styled.div`
  background: ${tokens.surfaceWhite};
  box-shadow: 0 4px 9px 0 rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  max-width: 387px;
  width: 100%;
  font-family: ${tokens.fontSans};
  @media screen and (max-width: ${tokens.bpPhone}) {
    width: calc(100% - 40px);
  }
`

const BannerWrapperCloseButton = styled.button`
  margin: 0 0 7px auto;
  padding: 0;
  display: flex;
  width: max-content;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  border: none;
  cursor: pointer;
`

const BannerWrapperToday = styled.p`
  margin: 7px 0 2px 0;
  height: 38px;
  color: #F07D1A;
  font-size: ${tokens.fontSize16};
  font-weight: ${tokens.fontWeightBold};
  text-align: center;
  text-transform: uppercase;
`

const BannerWrapperLinkWrapper = styled.span`
  display: flex;
  justify-content: center;

  a {
    background: #F07D1A;
    width: 176px;
    color: ${tokens.textOnDark};
    text-align: center;
    font-size: ${tokens.fontSize16};
    font-weight: ${tokens.fontWeightRegular};
    text-decoration: none;
    padding: 7.5px 0;
  }
`

const BannerWrapperBox = styled.div`
  min-height: 134px;
  max-width: 256px;
  display: flex;
  flex-direction: column;
  color: #232730;
  margin-bottom: 12px;
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    min-height: 90px;
  }
`

const BannerWrapperSale = styled.h4`
  margin: 0;
  text-align: center;
  font-size: ${tokens.fontSize48};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  text-transform: uppercase;
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    font-size: ${tokens.fontSize40};
  }
`

const BannerWrapperSaleDesc = styled.p`
  margin: 0;
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  text-align: center;
`

const BannerImg = styled.img`
    margin-bottom: -3px;
`

class Layout extends React.PureComponent {

    constructor(props) {
        super(props);
        this.state = {
            isTablet: false,
            isMobile: false,
            showBanner: false,
            cookiesIsAccepted: false,
            showBlackFriday: false,
            BlackFriday: null,
            userCurrencyEnLocale: 'usd',
        }

        const OriginalPath = this.props.pageContext.originalPath;

        this.pageName = OriginalPath ? this.props.pageContext.originalPath.replace(/\//g, '') : "";
        this.updateWindowDimensions = this.updateWindowDimensions.bind(this);
        this.onMouseLeave = this.onMouseLeave.bind(this)
        this.onOpenBanner = this.onOpenBanner.bind(this)
        this.onCloseBanner = this.onCloseBanner.bind(this)
        this.onClosePopup = this.onClosePopup.bind(this)
        this.setItemToSessionStorage = this.setItemToSessionStorage.bind(this)
    }

    componentDidMount() {
        this.detectUserCurrency();

        // Download buttons point to the x64 installers; 32-bit Windows gets x86, XP / Vista gets the classic installer.
        if (!this.props.installerAutoSelectIsDisabled) {
            detectInstallerType().then((type) => { this.installerType = type; });
            document.addEventListener('click', this.onInstallerLinkClick, true);
            document.addEventListener('auxclick', this.onInstallerLinkClick, true);
        }

        this.updateWindowDimensions();
        const pages = JSON.parse(sessionStorage.getItem('pages'))
        if (window.location.pathname === '/register.aspx') {
            this.setItemToSessionStorage({label: 'pages', value: 'visited'})
        } else if (pages && pages !== 'visited') {
            const paresPages = [...pages, window.location.pathname]
            const newPages = [...new Set(paresPages)]
            this.setItemToSessionStorage({label: 'pages', value: newPages})
        } else if (pages !== 'visited') {
            const newPages = [window.location.pathname]
            this.setItemToSessionStorage({label: 'pages', value: newPages})
        }
        if (this.props.getDevice) {

            if (this.state.isMobile === true) {
                this.props.getDevice("Mobile");
            } else if (this.state.isTablet === true) {
                this.props.getDevice("Tablet");
            } else {
                this.props.getDevice("Desktop");
            }
        }

        const excludedPaths = [
            "/register.aspx",
            "/uninstall-offer.aspx",
            "/video-editor.aspx",
            "/video-editing-software.aspx",
            "/special-offer.aspx",
            "/avs-video-editor-year.aspx",
            "/avs-video-editor-unlimited.aspx",
            "/avs-video-remaker-giveaway.aspx",
            "/avs-editor.aspx",
            "/avs-special-offer.aspx"
          ];

        if (this.props.pageContext.locale === 'en' && !excludedPaths.some(path => path === window.location.pathname)) {
            const observer = new MutationObserver((mutations) => {
                const scrollTopElement = document.querySelector('.ScrollTopMain');
                if (scrollTopElement) {
                    scrollTopElement.style.cssText = 'bottom: 50px';
                    observer.disconnect();
                }

                if (scrollTopElement && !getCookieConsentValue("AVSUsersCookieMessages")) {
                    scrollTopElement.style.cssText = 'bottom: 80px';
                    observer.disconnect();
                }
            });
            
            observer.observe(document.body, {
                childList: true,
                subtree: true
            });
        }

        // if (this.props.pageContext.locale === 'en' && !excludedPaths.some(path => path === window.location.pathname)) {
        //     if (!document.querySelector('#rf-script')) {
        //         const popupScript = document.createElement('script');
        //         popupScript.id = 'rf-script';
        //         popupScript.src = 'https://referral-factory.com/assets/js/widget.js?code=cd5TPKTj';
        //         document.body.appendChild(popupScript);
        //     }
            
        //     if (!getCookieConsentValue("AVSUsersCookieMessages")) {
        //         const style = document.createElement('style');
        //         style.innerHTML = `
        //             .rf-widget-launch {
        //                 bottom: 70px !important;
        //             }
        //         `;
        //         document.head.appendChild(style);
        //     } else {
        //         const style = document.createElement('style');
        //         style.innerHTML = `
        //             .rf-widget-launch {
        //                 bottom: 30px !important;
        //             }
        //         `;
        //         document.head.appendChild(style);
        //     }

        //     const style = document.createElement('style');
        //         style.innerHTML = `
        //         @media screen and (max-width: 768px) {
        //             .rf-widget-launch {
        //                 right: 15px !important;
        //             }
        //         }`;
        //         document.head.appendChild(style);
        // } else if (excludedPaths.some(path => path === window.location.pathname)) {
        //     const existingScript = document.querySelector('#rf-script');
        //     const existingWidget = document.querySelector('.rf-widget-launch');
        
        //     if (existingScript) {
        //         document.body.removeChild(existingScript);
        //     }
        
        //     if (existingWidget) {
        //         existingWidget.remove(); 
        //     }
        // }

        document.body.addEventListener('resize', this.updateWindowDimensions);

        document.body.addEventListener('mouseleave', this.onMouseLeave)

        const queryString = require('query-string');
        const parsed = queryString.parse(document.location.search);
        const cookies = new Cookies();
        if (parsed.SRC) {
            cookies.set('SRC', parsed.SRC, {path: '/'});
        }
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.updateWindowDimensions);
        window.removeEventListener('mouseleave', this.onMouseLeave)
        document.removeEventListener('click', this.onInstallerLinkClick, true);
        document.removeEventListener('auxclick', this.onInstallerLinkClick, true);
        if (this.script) {
            document.body.removeChild(this.script);
        }
    }

    // Swaps the x64 installer link for the one that suits the visitor's Windows right before the browser follows it.
    onInstallerLinkClick = (e) => {
        if (!this.installerType || this.installerType === 'x64') return;
        const link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!link) return;
        const href = getInstallerLink(link.href, this.installerType);
        if (href && href !== link.href) {
            link.href = href;
        }
    }

    updateWindowDimensions() {
        this.setState({
            isTablet: window.innerWidth <= 1050,
            isMobile: window.innerWidth <= 750
        })
    }

    onAcceptClick = () => {
        this.setState({
            cookiesIsAccepted: true
        })
    }

    onMouseLeave(event) {
        const pages = JSON.parse(sessionStorage.getItem('pages'))

        if (pages === null || pages === 'visited' || this.state.isMobile) return
        if (Array.isArray(pages) && pages.length < 3) return;

        event.preventDefault()
        event.returnValue = ''
        this.setState({
            showBanner: true
        })
    }

    setItemToSessionStorage = ({label, value}) => {
        sessionStorage.setItem(String(label), JSON.stringify(value))
    }

    setItemToSessionStorage(key, value) {
    try {
        sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.warn("SessionStorage error:", e);
        }
    }

    onClosePopup = (e) => {
        e.stopPropagation();
        this.setState({
            showBanner: false,
        })
        this.setItemToSessionStorage({label: 'pages', value: 'visited'})
    }

    // The Black Friday wheel is loaded on demand: its images are too heavy for the bundle of every page.
    loadBlackFriday = () => import("../components/black-friday")

    onOpenBanner = (e) => {
      e.stopPropagation();
      this.loadBlackFriday().then(({BlackFriday}) => {
        this.setState({
          BlackFriday,
          showBlackFriday: true
        })
      })
    }

    onBannerKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.onOpenBanner(e);
      }
    }

    onCloseBanner = (e) => {
        e.stopPropagation();
        this.setState({
            showBlackFriday: false
        });
    }

    detectUserCurrency = async () => {
        const cachedCurrency = sessionStorage.getItem('userCurrencyEnLocale');
        if (cachedCurrency) {
            this.setState({ userCurrencyEnLocale: cachedCurrency });
            return;
        }

        try {
            const response = await fetch('https://ipapi.co/json/');
            const data = await response.json();
            const currency = data.country_code === 'GB' ? 'gbp' : 'usd';
            // console.log('Detected country:', data.country_code, 'Currency:', currency);
            sessionStorage.setItem('userCurrencyEnLocale', currency);

            this.setState({ userCurrencyEnLocale: currency });
        } catch (error) {
            console.error('Error detecting currency:', error);
            this.setState({ userCurrencyEnLocale: 'usd' });
        }
    }

    getPurchaseLink = () => {
        const locale = this.props.pageContext.locale;

        if (locale === 'en') {
            const currency = this.state.userCurrencyEnLocale || 'usd';

            console.log('Purchase link currency:', currency);

            return currency === 'gbp'
                ? this.props.t("avs pl link gbp")
                : this.props.t("avs pl link");
        }

        return this.props.t("avs pl link");
    }

    componentDidUpdate() {
        if (this.state.cookiesIsAccepted) {
            const style = document.createElement('style');
            style.innerHTML = `
                .rf-widget-launch {
                    bottom: 30px !important;
                }
            `;
            document.head.appendChild(style);

            const scrollTopElement = document.querySelector('.ScrollTopMain');
            if (scrollTopElement) {
                scrollTopElement.style.cssText = 'bottom: 40px';
            }
        }

        if (this.props.getDevice) {

            if (this.state.isMobile === true) {
                this.props.getDevice("Mobile");
            } else if (this.state.isTablet === true) {
                this.props.getDevice("Tablet");
            } else {
                this.props.getDevice("Desktop");
            }
        }
    }

    // Address of this page in a locale: the same one for the canonical link and the hreflang links
    getPageUrl(locale) {
        return getPageUrl(this.props.pageContext.siteUrl, locale, this.props.pageContext.originalPath);
    }

    render() {
        const BlackFriday = this.state.BlackFriday;
        return (
            <PageContext.Provider value={this.props.pageContext}>
                <Helmet>
                    <title>{this.props.title}</title>
                    <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"></meta>
                    <meta httpEquiv="Cache-Control" content="no-store, no-cache, must-revalidate, max-age=0" />
                    <meta httpEquiv="Pragma" content="no-cache" />
                    <meta httpEquiv="Expires" content="0" />
                    {this.props.metaDescription && <meta name="description" content={this.props.metaDescription}/>}
                    {this.props.metaKeywords && <meta name="keywords" content={this.props.metaKeywords}/>}
                    {this.props.pageContext.originalPath}
                    <link rel="canonical" href={this.getPageUrl(this.props.pageContext.locale)}></link>
                    <link rel="preconnect" href="https://fonts.googleapis.com"></link>
                    <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin></link>

                    {GOOGLE_FONTS_URL && <link rel="preload" as="style" href={GOOGLE_FONTS_URL}></link>}
                    {GOOGLE_FONTS_URL && <link href={GOOGLE_FONTS_URL} rel="stylesheet" media="all" onLoad="this.media='all'"></link>}
                    <script src="https://secure.avangate.com/content/check_affiliate_v2.js"></script>
                    {this.props.pageContext.availableLocales.map(({ value, hreflang }) => (
                        <link rel="alternate" key={hreflang} href={this.getPageUrl(value)} hrefLang={hreflang}></link>
                    ))}
                    <link rel="alternate" href={this.getPageUrl("en")} hrefLang="x-default"></link>

                    <script>
                        {`window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'UA-1338774-7');
            `}
                    </script>

                    <script>
                        {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-WMB2TZX');
            `}
                    </script>

                    <script>
                        {`
            (function(w,d,t,r,u){var f,n,i;w[u]=w[u]||[],
            f=function(){var o={ti:"4024645"};o.q=w[u],w[u]=new UET(o),w[u].push("pageLoad")}
            ,n=d.createElement(t),n.src=r,n.async=1,n.onload=n.onreadystatechange=function()
            {var s=this.readyState;s&&s!=="loaded"&&s!=="complete"||(f(),n.onload=n.onreadystatechange=null)}
            ,i=d.getElementsByTagName(t)[0],i.parentNode.insertBefore(n,i)})
            (window,document,"script","//bat.bing.com/bat.js","uetq");
            `}
                    </script>

                    <script src={withPrefix('impact-write-cookie.js')} type="text/javascript"/>
                </Helmet>

                {!this.props.headerIsDisabled && !this.props.plNewsIsDisabled && SHOW_ADVENT_BANNER ? <StyledAdventPL>
                  <CustomLink id="advent-calendar_banner" to="/advent-calendar.aspx">
                    <div className="advent-pl">
                        <img className="advent-pl__img advent-pl__img--left" src={AdventBannerGift} alt="" width="48" height="48"/>
                        <p className="advent-pl__text">
                            <span className="advent-pl__lead">{this.props.t("beginningBannerSpanText1")}{" "}</span>
                            <span className="advent-pl__accent">{this.props.t("beginningBannerSpanText2")}</span>{" "}
                            {this.props.t("beginningBannerSpanText3")}{" "}
                            <span className="advent-pl__accent advent-pl__nowrap">{this.props.t("beginningBannerSpanText4")}</span>
                        </p>
                        <span className="advent-pl__button">{this.props.t("adventBannerButton")}</span>
                        <img className="advent-pl__img advent-pl__img--right" src={AdventBannerSanta} alt="" width="48" height="48"/>
                    </div>
                  </CustomLink>
                </StyledAdventPL> : !this.props.headerIsDisabled && !this.props.plNewsIsDisabled && SHOW_BLACK_FRIDAY ? <StyledPL>

                  {/* <a href={halloweenBannerLinks[this.props.pageContext.locale] || halloweenBannerLinks.en} style={{textDecoration: 'none'}}> */}
                  <a onClick={this.onOpenBanner} onKeyDown={this.onBannerKeyDown} onMouseEnter={this.loadBlackFriday} role="button" tabIndex={0} style={{textDecoration: 'none'}}>
                  {/* <a href={this.getPurchaseLink()} target="_blank" style={{textDecoration: 'none'}}> */}
                    <div className={`PLnewAvs ${this.props.pageContext.locale}`}>
                        <p className="PL-title">
                            <span className="PL-accent">{this.props.t("Black Friday")}</span>
                            <span className="PL-light">{this.props.t("Wheel of Luck")}</span>
                        </p>
                        <p className="PL-text">
                            <Trans i18nKey="bfBannerText" components={[<b />]} />
                        </p>
                        <span className="PL-button">{this.props.t("Spin the wheel")}</span>
                    </div>
                  </a>
                </StyledPL> : <div></div>}



                {!this.props.headerIsDisabled && <Header customBackgroundColor={this.props.customBackgroundColor} isTransparentHeader={this.props.isTransparentHeader} availableLocales={this.props.pageContext.availableLocales}
                                                         locale={this.props.pageContext.locale} t={this.props.t}/>}
                <StyledLayout className={this.props.className}>
                {/* <main>{this.props.children}</main> */}
                {SHOW_BLACK_FRIDAY && this.state.showBlackFriday && !this.state.isMobile && BlackFriday ? <main><BlackFriday locale={this.props.pageContext.locale} t={this.props.t} onCloseBanner={this.onCloseBanner}/></main> : <main>{this.props.children}</main>}

                </StyledLayout>
                <CookieMessage onAcceptClick={this.onAcceptClick} />
                {SHOW_HALLOWEEN_SIDE_BANNER && !this.props.headerIsDisabled && !this.props.plNewsIsDisabled &&
                    <HalloweenSideBanner
                        locale={this.props.pageContext.locale}
                        href={halloweenBannerLinks[this.props.pageContext.locale] || halloweenBannerLinks.en}
                        t={this.props.t}
                    />
                }
                {this.state.showBanner  && !(this.pageName === 'advent-calendar.aspx') && 
                    <BannerWrapper onClick={this.onClosePopup}>
                        <BannerWrapperContent id="banner_popup" onClick={(event) => event.stopPropagation()}>
                            <BannerPaddingBox>
                                <BannerWrapperCloseButton onClick={this.onClosePopup}>
                                    <XClose/>
                                </BannerWrapperCloseButton>
                                <BannerWrapperToday>{this.props.t('Only today')}</BannerWrapperToday>
                                <BannerWrapperBox>
                                    <BannerWrapperSale>{this.props.t("70% OFF!")}</BannerWrapperSale>
                                    <BannerWrapperSaleDesc>
                                        {this.props.t("5 tools in 1 package")}
                                    </BannerWrapperSaleDesc>
                                </BannerWrapperBox>
                                <BannerWrapperLinkWrapper>
                                    <CustomLink id="get-it-now_popup" to="/register.aspx">{this.props.t("Get It Now")}</CustomLink>
                                </BannerWrapperLinkWrapper>
                            </BannerPaddingBox>
                            <BannerImg src={banner}/>
                        </BannerWrapperContent>
                    </BannerWrapper>
                }

                {!this.props.footerIsDisabled && (this.props.isTinyFooter ? <TinyFooter hideLine={this.pageName === 'avs-slideshow-maker.aspx'} t={this.props.t} /> :<Footer locale={this.props.pageContext.locale} t={this.props.t}/>)}
            </PageContext.Provider>
        )
    }
}

Layout.propTypes = {
    children: PropTypes.node.isRequired,
    // true on pages where the visitor picks the installer explicitly (downloads.aspx)
    installerAutoSelectIsDisabled: PropTypes.bool,
}

Layout.defaultProps = {
    title: "",
    metaDescription: "",
    metaKeywords: "",
}

export default Layout