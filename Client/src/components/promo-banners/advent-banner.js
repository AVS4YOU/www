import React from "react";
import PropTypes from "prop-types";
import Link from "../link";
import AdventBannerGift from "../../images/advent-calendar/2026/days/day-1.svg";
import AdventBannerSanta from "../../images/advent-calendar/2026/days/day-24.svg";
import styles from "./advent-banner.module.scss";

// Top banner "Advent Calendar", switched by SHOW_ADVENT_BANNER.
const AdventBanner = ({ t }) => (
    <div className={styles.banner}>
        <Link id="advent-calendar_banner" to="/advent-calendar.aspx">
          <div className="advent-pl">
              <img className="advent-pl__img advent-pl__img--left" src={AdventBannerGift} alt="" width="48" height="48"/>
              <p className="advent-pl__text">
                  <span className="advent-pl__lead">{t("beginningBannerSpanText1")}{" "}</span>
                  <span className="advent-pl__accent">{t("beginningBannerSpanText2")}</span>{" "}
                  {t("beginningBannerSpanText3")}{" "}
                  <span className="advent-pl__accent advent-pl__nowrap">{t("beginningBannerSpanText4")}</span>
              </p>
              <span className="advent-pl__button">{t("adventBannerButton")}</span>
              <img className="advent-pl__img advent-pl__img--right" src={AdventBannerSanta} alt="" width="48" height="48"/>
          </div>
        </Link>
    </div>
);

AdventBanner.propTypes = {
    t: PropTypes.func.isRequired,
};

export default AdventBanner;
