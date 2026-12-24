import React from "react";
import PowerSectionBase from "../../../components/power-section";
import powers from './powerSection.data'
import styles from "./powerSection.module.scss";

const imagesSettings = {
    centerPadding: '0px',
    responsive: [
        {
            breakpoint: 600,
            settings: {
                slidesToShow: 1,
                centerMode: false,
                initialSlide: 0,
            }
        }
    ]
}

export const PowerSection = ({t}) => (
    <PowerSectionBase
        t={t}
        styles={styles}
        title={t("Easy Video Maker for Everyone")}
        powers={powers}
        imagesSettings={imagesSettings}
        imageClassName="slick"
    />
)
