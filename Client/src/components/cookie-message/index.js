import React from 'react';
import CookieConsent from "react-cookie-consent";
import styled from 'styled-components';
import Link from '../link';
import { useTranslation } from "react-i18next";
import tokens from "../../styles/tokens";

const CookieStyle = styled.div`
    a{
        color: ${tokens.blueSky};
        cursor: pointer;
        text-decoration: underline;
        font-size: ${tokens.fontSize14};
    }
    .CookieText{
        font-family: ${tokens.fontSans};
        color: ${tokens.textOnDark};
        font-size: ${tokens.fontSize14};
    }
    .alert-warning{
        align-items: center;
        background: ${tokens.surfaceHeader};
        color: ${tokens.textOnDark};
        display: flex;
        flex-wrap: nowrap;
        justify-content: center;
        left: 0px;
        position: fixed;
        width: 100%;
        z-index: 999;
        bottom: 0px;
        padding: 7px 0;
    }
    .btn-primary{
        background: ${tokens.controlNeutral};
        color: ${tokens.textOnDark};
        border: 0px;
        border-radius: 0px;
        box-shadow: none;
        cursor: pointer;
        height: 36px;
    }
    .btnWrapperClasses{
        position: relative;
        margin-right: 16px;
        color: ${tokens.textOnDark};
    }
    .text-capitalize{
        position: relative;
        padding: 0 16px;
    }

    @media only screen and (max-width: ${tokens.bpPhoneL}) {
        .CookieText{
            font-size: ${tokens.fontSize12};
        }
        a{
            font-size: ${tokens.fontSize12};
        }
        .btnWrapperClasses{
            position: relative;
        }
        .text-capitalize{
            position: relative;
        }
    }
`;

const CookieMessange = props => {

    const { t } = useTranslation('common');
    const onAccept = () => {
        props.onAcceptClick()
    }

    return(
        <CookieStyle>
            <CookieConsent
                buttonText={t("I Agree")}
                cookieName="AVSUsersCookieMessages"
                disableStyles={true}
                expires={365} // days save cookie
                buttonClasses="btn-primary"
                containerClasses="alert-warning"
                contentClasses="text-capitalize"
                buttonWrapperClasses="btnWrapperClasses"
                onAccept={onAccept}
                >
                <span className="CookieText">{t("This site uses cookies By continuing to browse the site you agree to our")}
                <Link to="/privacy.aspx">{t("privacy policy")}</Link>{t("pointeCookie")}</span>
            </CookieConsent>
        </CookieStyle>
    )
}

export default CookieMessange;