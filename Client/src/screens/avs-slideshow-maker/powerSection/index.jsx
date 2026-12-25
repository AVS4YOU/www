import React from "react";
import PowerSectionBase from "../../../components/power-section";
import powers from './powerSection.data'
import styles from "./powerSection.module.scss";

export const PowerSection = ({t}) => (
    <PowerSectionBase
        t={t}
        styles={styles}
        title={t("Harness the power of slideshow")}
        powers={powers}
    >
        <a className={styles.powerSectionLink} id="power-section-try_avs-slideshow-maker" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">{t("Try AVS Slideshow Maker")}</a>
    </PowerSectionBase>
)
