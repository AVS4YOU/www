import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import Link from "../link";
import banner from "../../images/banner.png";
import { XClose } from "../../images/icons/xClose";
import tokens from "../../styles/tokens";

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

// The pages where the visitor buys: the pop-up leads to the first of them, so after any of them it is not shown
const REGISTER_PAGES = ['register.aspx', 'register-ac.aspx', 'register-vc.aspx'];

// "70% OFF" pop-up: opens when the mouse leaves the page after the visitor has seen three pages, and not again in
// this tab once it was closed or a register page was visited, in any language. The visited pages are kept in
// sessionStorage ("pages").
class ExitPopup extends React.PureComponent {

    constructor(props) {
        super(props);
        this.state = {
            showBanner: false,
        }

        this.onMouseLeave = this.onMouseLeave.bind(this)
        this.onClosePopup = this.onClosePopup.bind(this)
        this.setItemToSessionStorage = this.setItemToSessionStorage.bind(this)
    }

    componentDidMount() {
        const pages = JSON.parse(sessionStorage.getItem('pages'))
        if (REGISTER_PAGES.includes(this.props.pageName)) {
            this.setItemToSessionStorage({label: 'pages', value: 'visited'})
        } else if (pages && pages !== 'visited') {
            const paresPages = [...pages, window.location.pathname]
            const newPages = [...new Set(paresPages)]
            this.setItemToSessionStorage({label: 'pages', value: newPages})
        } else if (pages !== 'visited') {
            const newPages = [window.location.pathname]
            this.setItemToSessionStorage({label: 'pages', value: newPages})
        }

        document.body.addEventListener('mouseleave', this.onMouseLeave)
    }

    componentWillUnmount() {
        window.removeEventListener('mouseleave', this.onMouseLeave)
    }

    onMouseLeave(event) {
        const pages = JSON.parse(sessionStorage.getItem('pages'))

        if (pages === null || pages === 'visited' || this.props.isMobile) return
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

    render() {
        return (
            this.state.showBanner  && !(this.props.pageName === 'advent-calendar.aspx') &&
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
                                <Link id="get-it-now_popup" to="/register.aspx">{this.props.t("Get It Now")}</Link>
                            </BannerWrapperLinkWrapper>
                        </BannerPaddingBox>
                        <BannerImg src={banner}/>
                    </BannerWrapperContent>
                </BannerWrapper>
        );
    }
}

ExitPopup.propTypes = {
    // name of the page file, e.g. "downloads.aspx"
    pageName: PropTypes.string.isRequired,
    // no pop-up on phones
    isMobile: PropTypes.bool.isRequired,
    t: PropTypes.func.isRequired,
};

export default ExitPopup;
