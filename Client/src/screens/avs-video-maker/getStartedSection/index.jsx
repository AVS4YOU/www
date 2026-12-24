import React from "react";

import {
    GetStartedSectionContainer,
    GetStartedSectionLink,
    GetStartedSectionStyled,
    GetStartedSectionTitle
} from "./getStartedSection.styled";

export const GetStartedSection = ({t}) => {
    return (
        <GetStartedSectionStyled>
            <GetStartedSectionContainer>
                <GetStartedSectionTitle>
                    {t('Ready to make your own video?')}
                </GetStartedSectionTitle>
                <GetStartedSectionLink>
                    <a id="get-started_avs-video-maker" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">
                        {t('Get started!')}
                    </a>
                </GetStartedSectionLink>
            </GetStartedSectionContainer>
        </GetStartedSectionStyled>
    )
}
