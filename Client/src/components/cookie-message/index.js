import React from 'react';
import CookieConsent from "react-cookie-consent";
import Link from '../link';
import { useTranslation } from "react-i18next";
import styles from "./cookie-message.module.scss";

const CookieMessange = props => {

    const { t } = useTranslation('common');
    const onAccept = () => {
        props.onAcceptClick()
    }

    return(
        <div className={styles.cookie}>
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
        </div>
    )
}

export default CookieMessange;
