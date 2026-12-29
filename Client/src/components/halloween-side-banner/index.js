import React, { useState } from "react";
import PropTypes from "prop-types";
import classNames from "classnames";
import { Trans } from "react-i18next";
import SideBg from "../../images/halloween-2026/side-bg.svg";
import SideTabBg from "../../images/halloween-2026/side-tab-bg.svg";
import SidePumpkins from "../../images/halloween-2026/side-pumpkins.svg";
import SideLogo from "../../images/halloween-2026/side-logo.svg";
import SideLogoScanlineMask from "../../images/halloween-2026/side-logo-scanline-mask.webp";
import SideLogoSlice from "../../images/halloween-2026/side-logo-slice.webp";
import SideWeb from "../../images/halloween-2026/side-web.svg";
import SideBat from "../../images/halloween-2026/side-bat.svg";
import SideTabPumpkin from "../../images/halloween-2026/side-tab-pumpkin.svg";
import SideChevron from "../../images/halloween-2026/side-chevron.svg";
import SideChevronOpen from "../../images/halloween-2026/side-chevron-open.svg";
import styles from "./halloween-side-banner.module.scss";

// "Tracking displacement" strips of the VHS logo effect (Figma frame "H 40 / logo white — VHS").
const LOGO_STRIPS = [
    { top: 15.903, height: 1.277, x: 5.429, y: -14.903 },
    { top: 32.936, height: 0.852, x: 1.277, y: -31.936 },
    { top: 45.709, height: 1.065, x: 4.471, y: -44.709 },
];

// Images and masks are passed through inline styles.
// The tab always stays flush with the right edge, and the banner opens to its left
// with a 16px gap, as in the Figma "Banner preview" frame.

// Starts closed; a click on the tab opens the banner and the next click closes it again.
const HalloweenSideBanner = ({ locale, href, t }) => {
    const [expanded, setExpanded] = useState(false);

    const toggle = () => setExpanded((value) => !value);

    return (
        <div className={classNames(styles.sideBanner, `${locale}${expanded ? " expanded" : ""}`)}>
            <button
                type="button"
                className="hsb-tab"
                style={{ backgroundImage: `url(${SideTabBg})` }}
                onClick={toggle}
                aria-expanded={expanded}
                aria-label={t("halloweenSideTab")}
            >
                <img className="hsb-chevron" src={expanded ? SideChevronOpen : SideChevron} alt="" />
                <span className="hsb-tab-text">{t("halloweenSideTab")}</span>
                <img className="hsb-tab-pumpkin" src={SideTabPumpkin} alt="" />
            </button>

            <div className="hsb-panel" style={{ backgroundImage: `url(${SideBg})` }}>
                <img className="hsb-pumpkins" src={SidePumpkins} alt="" />

                <div className="hsb-logo">
                    <img className="hsb-logo-img" src={SideLogo} alt="AVS4YOU" />
                    <div
                        className="hsb-logo-scanlines"
                        style={{ WebkitMaskImage: `url(${SideLogoScanlineMask})`, maskImage: `url(${SideLogoScanlineMask})` }}
                    />
                    {LOGO_STRIPS.map((strip) => (
                        <div
                            key={strip.top}
                            className="hsb-logo-strip"
                            style={{
                                top: `${strip.top}px`,
                                height: `${strip.height}px`,
                                backgroundImage: `url(${SideLogoSlice})`,
                                backgroundPosition: `${strip.x}px ${strip.y}px`,
                            }}
                        />
                    ))}
                </div>

                <div className="hsb-content">
                    <div className="hsb-copy">
                        <p className="hsb-title">
                            <Trans i18nKey="halloweenSideTitle" components={[<span className="hsb-accent" />]} />
                        </p>
                        <p className="hsb-text">{t("halloweenSideText")}</p>
                    </div>
                    <a className="hsb-button" href={href}>{t("halloweenSideButton")}</a>
                </div>

                <div className="hsb-decor">
                    <img className="hsb-web" src={SideWeb} alt="" />
                    <div className="hsb-bat">
                        <img src={SideBat} alt="" />
                    </div>
                </div>
            </div>
        </div>
    );
};

HalloweenSideBanner.propTypes = {
    locale: PropTypes.string.isRequired,
    href: PropTypes.string.isRequired,
    t: PropTypes.func.isRequired,
};

export default HalloweenSideBanner;
