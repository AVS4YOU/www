import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const ReviewsSectionStyled = styled.section`
  padding: 122px 134px 116px 136px;
  border-radius: ${tokens.radius50};
  background: ${tokens.surfaceHeader};
  
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  
  @media screen and (max-width: 900px) {
    padding: 80px 56px;
  }
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    border-radius: ${tokens.radius20};
  }
  
  @media screen and (max-width: ${tokens.bp500}) {
    padding: 48px 16px 36px 16px;
  }
  * {
    box-sizing: border-box;
  }
`

export const ReviewsSectionTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  
  @media screen and (max-width: ${tokens.bp400}) {
    gap: 16px;
  }
`

export const ReviewsSectionTitle = styled.h2`
  margin: 0;
  font-family: ${tokens.fontLanding};
  color: ${tokens.textOnDark};
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  text-align: center;
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    font-size: ${tokens.fontSize20};
    font-weight: ${tokens.fontWeightSemibold};
  }
  
  @media screen and (max-width: ${tokens.bp500}) {
    font-size: ${tokens.fontSize16};
  }
`

export const ReviewsSectionTitleBlock = styled.span`
  color: ${tokens.brandOrange};
  margin: 0 8px;
`

export const ReviewsSectionStars = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
`

export const ReviewsSectionUsers = styled.img``

export const ReviewsSectionCount = styled.p`
  margin: 0;
  color: ${tokens.textMuted};
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  
  span {
    margin-right: 6px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
  }
`

export const ReviewsSectionCarouselWrapper = styled.div`
  width: 100%;

  .slick-review {
    width: 93%;
    height: 230px;
    margin: 0 auto;
    border-radius: ${tokens.radius20};
    border: 1px solid var(--text-grey-xs, ${tokens.greyLight});
    background: var(--bg-white, ${tokens.surfaceWhite});
    overflow: hidden;
  }

  @media screen and (max-width: ${tokens.bpDesktop}) {
    .slick-review {
      height: 290px;
    }
  }

  @media screen and (max-width: ${tokens.bp1300}) {
    .slick-review {
      height: 260px;
    }
  }

  @media screen and (max-width: ${tokens.bpLaptop}) {
    .slick-review {
      height: 225px;
    }
  }
  
  @media screen and (max-width: ${tokens.bp1100}) {
    max-width: 570px;
    margin: 0 auto;
    
    .slick-review {
      border-radius: 0;
    }
  }
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    max-width: 450px;
    
    .slick-review {
      height: 170px;
    }
  }
  
  @media screen and (max-width: ${tokens.bp650}) {
    max-width: 300px;
    
    .slick-review {
      width: 100%;
      height: 270px;
    }
    .quotes {
      display: none;
    }
    
    .carousel-wrapper {
      padding-top: 18px;
      padding-right: 0;
      padding-left: 0;
    }
  }
  
`
