import React from "react";
import PropTypes from "prop-types";
import styled from "styled-components";
import { Trans } from "react-i18next";
import tokens from "../../styles/tokens";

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
        <StyledPL>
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
        </StyledPL>
    );
};

BlackFridayBanner.propTypes = {
    locale: PropTypes.string.isRequired,
    t: PropTypes.func.isRequired,
    onWheelLoaded: PropTypes.func.isRequired,
};

export default BlackFridayBanner;
