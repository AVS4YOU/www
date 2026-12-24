import React from "react";
import Link from "../link";
import Text from "../text";
import Logo from "../../images/common/logo.svg";
import facebook from "../../images/common/social/facebook.svg";
import youtube from "../../images/common/social/youtube.svg";
import twitter from "../../images/common/social/twitter.svg";
import pinterest from "../../images/common/social/pinterest.svg";
import classNames from "classnames";
import styles from "./tiny-footer.module.scss";

const date = new Date();
const currentYear = date.getFullYear();

export const TinyFooter = (props) => {
    return (
        <footer className={classNames(styles.footerWrapper, props.hideLine && styles.withoutLine)}>
            <div className={styles.footerBox}>
                <ul className={styles.footerNavList}>
                    <Link to="/about-us.aspx" id="about-us_footer">
                        <Text className="footer-link-text">{props.t("About AVS4YOU")}</Text>
                    </Link>
                    <Link to="/about-us.aspx#contact-us" id="about-us-contact_footer">
                        <Text className="footer-link-text">{props.t("Contact us")}</Text>
                    </Link>
                    <Link to="/privacy.aspx" id="privacy_footer">
                        <Text className="footer-link-text">{props.t("Privacy")}</Text>
                    </Link>
                    <Link to="/license-agreement.aspx" id="license-agreement_footer">
                        <Text className="footer-link-text">{props.t("EULA")}</Text>
                    </Link>
                    <a href="https://www.avs4you.com/blog/" id="blog_footer" target="_blank" rel="noreferrer noopener">
                        <Text className="footer-link-text">{props.t("Blog")}</Text>
                    </a>
                </ul>
                <Link className="footerLogoLink" to="/" id="home_footer">
                    <img src={Logo} className="footerLogo" alt="avs4you logo"/>
                </Link>
                <ul className={styles.footerSocialsList}>
                    <li>
                        <a className="footerSocial" href="https://www.facebook.com/people/Avs4you-Software/61567521382681/" id="facebook_footer">
                            <img src={facebook} className="footerSocialIcon" alt="facebook"/>
                        </a>
                    </li>
                    <li>
                        <a className="footerSocial" href="https://www.youtube.com/user/avs4you" id="youtube_footer">
                            <img src={youtube} className="footerSocialIcon" alt="youtube"/>
                        </a>
                    </li>
                    <li>
                        <a className="footerSocial" href="https://www.twitter.com/avs4you" id="twitter_footer">
                            <img src={twitter} className="footerSocialIcon" alt="twitter"/>
                        </a>
                    </li>
                    <li>
                        <a className="footerSocial" href="https://pinterest.com/avs4you/" id="pinterest_footer">
                            <img src={pinterest} className="footerSocialIcon" alt="pinterest"/>
                        </a>
                    </li>
                </ul>
            </div>
            <p className={styles.footerDesc}><a id="home2_footer" href="/">{props.t("Ascensio System SIA")}</a> {currentYear} {props.t("All rights reserved")}</p>
        </footer>
    )
}
