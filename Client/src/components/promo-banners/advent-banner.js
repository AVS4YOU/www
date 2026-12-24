import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import Link from "../link";
import AdventBannerGift from "../../images/advent-calendar/2026/days/day-1.svg";
import AdventBannerSanta from "../../images/advent-calendar/2026/days/day-24.svg";
import tokens from "../../styles/tokens";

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

// Top banner "Advent Calendar", switched by SHOW_ADVENT_BANNER.
const AdventBanner = ({ t }) => (
    <StyledAdventPL>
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
    </StyledAdventPL>
);

AdventBanner.propTypes = {
    t: PropTypes.func.isRequired,
};

export default AdventBanner;
