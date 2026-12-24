import React from "react";
import styled from "styled-components";
import Text from "../text";
import tokens from "../../styles/tokens";

const GetStartedSectionStyled = styled.div`
  padding: 112px 0;
  background-color: ${tokens.brandBlueAccent};
  
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  
  * {
    box-sizing: border-box;
  }
  
  .get-started-section__title {
    margin: 0;
    font-size: ${tokens.fontSize32};
    font-style: normal;
    font-weight: ${tokens.fontWeightBold};
    line-height: normal;
    color: ${tokens.textOnDark};
    text-align: center;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    padding-top: 80px;
    padding-bottom: 80px;
  }
  
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    padding: 80px 20px 64px;
    .get-started-section__title {
      font-size: ${tokens.fontSize24};
    }
  }
  
  @media screen and (max-width: 350px) {
    .get-started-section__button {
      width: 100%;
    }
  }
`

const GetStartedSectionButton = styled.a`
  padding: 16px 32px;
  border-radius: ${tokens.radiusSm};
  background: ${tokens.surfaceWhite};
  color: ${tokens.textMuted};
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  border: none;
  text-align: center;
  
  &:hover {
    text-decoration: none;
  }
  
  &:active {
    opacity: 0.8;
  }
`

export const GetStartedSection = () => {
    return (
        <GetStartedSectionStyled>
            <Text className="get-started-section__title">
                Ready to make your own video?
            </Text>
            <GetStartedSectionButton id="get-started_video-editing" className="get-started-section__button" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">
                Get started!
            </GetStartedSectionButton>
        </GetStartedSectionStyled>
    )
}
