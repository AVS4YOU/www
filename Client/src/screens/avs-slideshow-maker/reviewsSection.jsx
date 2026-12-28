import React from "react";
import styled from "styled-components";
import ReviewsCarousel from "../../components/reviewsCarousel";
import { SHOW_GARTNER_REVIEWS } from "../../components/gartner-snippet";
import {Star} from "../../images/video-editing/icons";
import users from "../../images/video-editing/users.png";
import tokens from "../../styles/tokens";

const ReviewsSectionStyled = styled.section`
  padding: 110px 0;
  background: radial-gradient(116.94% 116.94% at 50% -52.7%, #A33B00 0%, ${tokens.surfaceHeader} 100%);

  * {
    box-sizing: border-box;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    padding: 48px 0;
  }
`

const ReviewsSectionContainer = styled.div`
  max-width: 1222px;
  padding: 0 30px;
  margin: 0 auto;
  
  @media screen and (max-width: ${tokens.bp400}) {
    padding: 0 10px;
  }
`

const ReviewsSectionStars = styled.div`
  display: flex;
  justify-content: center;
  gap: 7px;
  margin-bottom: 24px;
`

const ReviewsSectionBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
`

const ReviewsSectionTitle = styled.h2`
  margin: 0;
  color: ${tokens.textOnDark};
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
  }
`

const ReviewsSectionUsers = styled.img``

const ReviewsSectionReviews = styled.p`
  margin: 0;
  color: ${tokens.textMuted};
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
  }
`

const ReviewsSectionCarouselWrapper = styled.div`
  iframe {
    height: 258px;
    width: 100%;
  }
  
  @media screen and (max-width: ${tokens.bpLaptop}) {
    max-width: 880px;
    margin: 0 auto;
  }

  @media screen and (max-width: 950px) {
    max-width: 610px;
    margin: 0 auto;
    
    iframe {
      height: 240px;
    }
    
    .carousel-box {
      padding: 0 25px;
    }
  }

  @media screen and (max-width: ${tokens.bpTabletS}) {
    max-width: 400px;
    margin: 0 auto;

    iframe {
      height: 320px;
      width: 100%;
    }

    .carousel-box {
      padding: 0;
    }
  }
  
  @media screen and (max-width: ${tokens.bpPhone}) {
    max-width: 300px;
    iframe {
      height: 230px;
      width: 100%;
    }
  }
`

export const ReviewsSection = ({t}) => {
    const settings = {
        arrows: false,
        slidesToShow: 4,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 950,
                settings: {
                    slidesToShow: 2,
                    arrows: true,
                }
            },
            {
                breakpoint: 700,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    }

    return (
        <ReviewsSectionStyled>
            <ReviewsSectionContainer>
                <ReviewsSectionStars>
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                </ReviewsSectionStars>
                <ReviewsSectionBox>
                    <ReviewsSectionTitle>{t("Why users love AVS4YOU")}</ReviewsSectionTitle>
                    <ReviewsSectionUsers src={users} />
                    <ReviewsSectionReviews>421937 {t("Reviews")}</ReviewsSectionReviews>
                </ReviewsSectionBox>
                {SHOW_GARTNER_REVIEWS && <ReviewsSectionCarouselWrapper>
                    <ReviewsCarousel settings={settings}/>
                </ReviewsSectionCarouselWrapper>}
            </ReviewsSectionContainer>
        </ReviewsSectionStyled>
    )
}
