import React from "react";
import PowerSectionBase from "../../../components/power-section";
import * as styled from './powerSection.styled'
import powers from './powerSection.data'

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
        styled={styled}
        title={t("Easy Video Maker for Everyone")}
        powers={powers}
        imagesSettings={imagesSettings}
        imageClassName="slick"
    />
)
