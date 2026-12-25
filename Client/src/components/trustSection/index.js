import React from "react";
import styled from "styled-components";
import { Star} from "../../images/video-editing/icons";
import users from '../../images/video-editing/users.png'
import Text from "../text";
import {TrustSectionCarousel} from "../trustSectionCarousel";
import { SHOW_GARTNER_REVIEWS } from "../gartner-snippet";
import tokens from "../../styles/tokens";



const TrustSectionStyled = styled.section`
  background-color: ${tokens.surfaceHeader};
  
  * {
    box-sizing: border-box;
  }

  @media screen and (max-width: ${tokens.bpTablet}) {
    .trust-section__title {
      font-size: ${tokens.fontSize20};
    }
  }
`

const TrustSectionContainer = styled.div`
  max-width: 1162px;
  padding: 112px 0;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  
  @media screen and (max-width: ${tokens.bp800}) {
    gap: 0;
    padding: 80px 0;
  }

  @media screen and (max-width: ${tokens.bpTabletS}) {
    gap: 16px;
    padding: 48px 16px 68px;
    
    .trust-section__title {
      font-size: ${tokens.fontSize16};
    }

    .trust-section__reviews {
      font-size: ${tokens.fontSize16};
      margin-bottom: 24px;
    }
  }
`

const TrustSectionUsers = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;

  @media screen and (max-width: ${tokens.bp800}) {
    margin-bottom: 13px;
  }

  @media screen and (max-width: ${tokens.bpTabletS}) {
    margin-bottom: 0;
    gap: 16px;
  }
`

const TrustSectionStars = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`
const TrustSectionImg = styled.img`

  @media screen and (max-width: ${tokens.bp800}) {
    margin-bottom: 2px;
  }

  @media screen and (max-width: ${tokens.bpTabletS}) {
    margin-bottom: 0;
  }
`


export const TrustSection = () => {
    return (
        <TrustSectionStyled className="trust-section">
            <TrustSectionContainer className="trust-section__container">
                <TrustSectionUsers>
                    <TrustSectionStars>
                        <Star/>
                        <Star/>
                        <Star/>
                        <Star/>
                        <Star/>
                    </TrustSectionStars>
                    <div style={{textAlign: 'center'}}>
                        <Text
                            display="inline"
                            fontSize={24}
                            fontWeight={700}
                            color={tokens.textOnDark}
                            className="trust-section__title"
                        >Trusted by </Text>
                        <Text
                            display="inline"
                            fontSize={24}
                            fontWeight={700}
                            color={tokens.brandOrange}
                            className="trust-section__title"
                        >20,000,000 </Text>
                        <Text
                            display="inline"
                            fontSize={24}
                            fontWeight={700}
                            color={tokens.textOnDark}
                            className="trust-section__title"
                        >happy users</Text>
                    </div>
                </TrustSectionUsers>
                <TrustSectionImg src={users}/>
                <Text
                    fontSize={18}
                    fontWeight={600}
                    color={tokens.textMuted}
                    className="trust-section__reviews"
                >421937 Reviews</Text>
                {SHOW_GARTNER_REVIEWS && <TrustSectionCarousel />}
            </TrustSectionContainer>
        </TrustSectionStyled>
    )
}
