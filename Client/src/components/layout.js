import React from 'react';
import PropTypes from "prop-types";
import Header from "./header";
import styled from 'styled-components';
import "./layout.css";
import "../styles/common.less"
import Footer from "./footer";
import {TinyFooter} from "./footer/tinyFooter";
import {PageContext} from '../context/page-context';
import Cookies from 'universal-cookie';
import PageHead from "./page-head";
import AnalyticsScripts from "./analytics-scripts";
import CookieMessage from "../components/cookie-message";
import {getCookieConsentValue} from "react-cookie-consent";
import HalloweenSideBanner from "../components/halloween-side-banner";
import {detectInstallerType, getInstallerLink} from "./download-links";
import {
    SHOW_ADVENT_BANNER,
    SHOW_BLACK_FRIDAY,
    SHOW_HALLOWEEN_SIDE_BANNER,
    halloweenBannerLinks,
} from "./promo-banners/campaigns";
import BlackFridayBanner from "./promo-banners/black-friday-banner";
import AdventBanner from "./promo-banners/advent-banner";
import ExitPopup from "./exit-popup";

const StyledLayout = styled.div`
  min-width: 300px;
`;

class Layout extends React.PureComponent {

    constructor(props) {
        super(props);
        this.state = {
            isTablet: false,
            isMobile: false,
            cookiesIsAccepted: false,
            showBlackFriday: false,
            BlackFriday: null,
            userCurrencyEnLocale: 'usd',
        }

        const OriginalPath = this.props.pageContext.originalPath;

        this.pageName = OriginalPath ? this.props.pageContext.originalPath.replace(/\//g, '') : "";
        this.updateWindowDimensions = this.updateWindowDimensions.bind(this);
        this.onCloseBanner = this.onCloseBanner.bind(this)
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

        const queryString = require('query-string');
        const parsed = queryString.parse(document.location.search);
        const cookies = new Cookies();
        if (parsed.SRC) {
            cookies.set('SRC', parsed.SRC, {path: '/'});
        }
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.updateWindowDimensions);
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

    onWheelLoaded = (BlackFriday) => {
        this.setState({
            BlackFriday,
            showBlackFriday: true
        })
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

    render() {
        const BlackFriday = this.state.BlackFriday;
        const bannersAreAllowed = !this.props.headerIsDisabled && !this.props.plNewsIsDisabled;
        return (
            <PageContext.Provider value={this.props.pageContext}>
                <PageHead
                    title={this.props.title}
                    metaDescription={this.props.metaDescription}
                    metaKeywords={this.props.metaKeywords}
                    pageContext={this.props.pageContext}
                />
                <AnalyticsScripts/>

                {bannersAreAllowed && SHOW_ADVENT_BANNER ? <AdventBanner t={this.props.t}/>
                    : bannersAreAllowed && SHOW_BLACK_FRIDAY ? <BlackFridayBanner locale={this.props.pageContext.locale} t={this.props.t} onWheelLoaded={this.onWheelLoaded}/>
                    : <div></div>}

                {!this.props.headerIsDisabled && <Header customBackgroundColor={this.props.customBackgroundColor} isTransparentHeader={this.props.isTransparentHeader} availableLocales={this.props.pageContext.availableLocales}
                                                         locale={this.props.pageContext.locale} t={this.props.t}/>}
                <StyledLayout className={this.props.className}>
                {/* <main>{this.props.children}</main> */}
                {SHOW_BLACK_FRIDAY && this.state.showBlackFriday && !this.state.isMobile && BlackFriday ? <main><BlackFriday locale={this.props.pageContext.locale} t={this.props.t} onCloseBanner={this.onCloseBanner}/></main> : <main>{this.props.children}</main>}

                </StyledLayout>
                <CookieMessage onAcceptClick={this.onAcceptClick} />
                {bannersAreAllowed && SHOW_HALLOWEEN_SIDE_BANNER &&
                    <HalloweenSideBanner
                        locale={this.props.pageContext.locale}
                        href={halloweenBannerLinks[this.props.pageContext.locale] || halloweenBannerLinks.en}
                        t={this.props.t}
                    />
                }
                <ExitPopup pageName={this.pageName} isMobile={this.state.isMobile} t={this.props.t}/>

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