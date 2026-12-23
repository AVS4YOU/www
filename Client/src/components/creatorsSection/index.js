import React from "react";
import styled from "styled-components";
import {SectionTitle} from "../sectionTitle";
import {CreatorsSectionCarousel} from "../creatorsSectionCarousel";
import tokens from "../../styles/tokens";

const CreatorsSectionStyled = styled.section`
  background-color: ${tokens.surfaceGreyXs};
  padding-top: 112px;
  
  .creators-section__header {
    padding-bottom: 72px;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    padding-top: 80px;
    
    .creators-section__header {
      padding-bottom: 56px;
    }
  }

  @media screen and (max-width: ${tokens.bp500}) {
    padding: 48px 0 0;

    .creators-section__header {
      padding-bottom: 24px;
    }
  }
`

export const CreatorsSection = () => {
    return (
        <CreatorsSectionStyled>
            <SectionTitle title="Video Maker for All Creators" color={tokens.textBlack} className="creators-section__header" />
            <CreatorsSectionCarousel />
        </CreatorsSectionStyled>
    )
}
