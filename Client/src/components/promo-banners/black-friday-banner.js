import React from "react";
import PropTypes from "prop-types";
import { Trans } from "react-i18next";
import styles from "./black-friday-banner.module.scss";

// The Black Friday wheel is loaded on demand: its images are too heavy for the bundle of every page.
const loadBlackFriday = () => import("../black-friday");

// Top banner "Black Friday Wheel of Luck", switched by SHOW_BLACK_FRIDAY. A click loads the wheel and hands it
// to onWheelLoaded; layout.js shows it in place of the page content.
const BlackFridayBanner = ({ locale, t, onWheelLoaded }) => {
    const openWheel = (e) => {
        e.stopPropagation();
        loadBlackFriday().then(({ BlackFriday }) => onWheelLoaded(BlackFriday));
    };

    const onKeyDown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openWheel(e);
        }
    };

    return (
        <div className={styles.banner}>
            <a onClick={openWheel} onKeyDown={onKeyDown} onMouseEnter={loadBlackFriday} role="button" tabIndex={0} style={{textDecoration: 'none'}}>
              <div className={`PLnewAvs ${locale}`}>
                  <p className="PL-title">
                      <span className="PL-accent">{t("Black Friday")}</span>
                      <span className="PL-light">{t("Wheel of Luck")}</span>
                  </p>
                  <p className="PL-text">
                      <Trans i18nKey="bfBannerText" components={[<b />]} />
                  </p>
                  <span className="PL-button">{t("Spin the wheel")}</span>
              </div>
            </a>
        </div>
    );
};

BlackFridayBanner.propTypes = {
    locale: PropTypes.string.isRequired,
    t: PropTypes.func.isRequired,
    onWheelLoaded: PropTypes.func.isRequired,
};

export default BlackFridayBanner;
