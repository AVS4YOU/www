import React from "react";
import PowerSectionBase from "../../../components/power-section";
import * as styled from './powerSection.styled'
import powers from './powerSection.data'

export const PowerSection = ({t}) => (
    <PowerSectionBase
        t={t}
        styled={styled}
        title={t("Harness the power of slideshow")}
        powers={powers}
    >
        <styled.PowerSectionLink id="power-section-try_avs-slideshow-maker" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">{t("Try AVS Slideshow Maker")}</styled.PowerSectionLink>
    </PowerSectionBase>
)
