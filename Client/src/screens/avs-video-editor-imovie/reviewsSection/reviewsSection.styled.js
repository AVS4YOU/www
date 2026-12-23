import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const ReviewsSectionStyled = styled.section`
  padding: 112px 96px;
  background: ${tokens.surfaceGreyXs};
  
  * {
    box-sizing: border-box;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    padding: 88px 96px;
  }
  
  @media screen and (max-width: ${tokens.bp500}) {
    padding: 48px 16px;
  }
`

export const ReviewsSectionContainer = styled.div`
  max-width: 1162px;
  margin: 0 auto;
  
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  
  @media screen and (max-width: ${tokens.bp800}) {
    gap: 0;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    gap: 16px;
  }
`

export const ReviewsSectionTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  
  @media screen and (max-width: ${tokens.bp800}) {
    gap: 23px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    gap: 16px;
  }
`
export const ReviewsSectionDesc = styled.p`
  margin: 0 0 40px 0;
  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize28};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp800}) {
    margin-bottom: 56px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    margin-bottom: 24px;
  }
`

export const ReviewsSectionTitle = styled.h2`
  margin: 0;
  color: var(--text-black, #1E272E);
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

export const ReviewsSectionUsers = styled.img`
  @media only screen and (max-width: ${tokens.bp800}) and (min-width: 401px) {
    margin: 13px 0 2px 0;
  }
`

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
    width: 100%;
    height: 240px;
    margin: 0 auto;
    border: 1px solid var(--text-grey-xs, ${tokens.greyLight});
    background: var(--bg-white, ${tokens.surfaceWhite});
    overflow: hidden;
  }
  
  .carousel-item {
    padding: 0 15px;
  }
  
  .slick-list {
    margin: 0 -15px;
  }
  
  .slick-dots {
    bottom: -43px;
  }
  
  path {
    fill: #E2E2E2;
  }

  @media screen and (max-width: ${tokens.bpDesktop}) {
    max-width: 950px;
    margin: 0 auto;
    .slick-review {
      height: 270px;
    }
  }
  
  @media screen and (max-width: ${tokens.bp1100}) {
    max-width: 570px;
    
    .slick-review {
      height: 235px;
    }
  }
  
  @media screen and (max-width: ${tokens.bp750}) {
    max-width: 450px;
    
    .slick-review {
      height: 180px;
    }
  }
  
  @media screen and (max-width: ${tokens.bp650}) {
    max-width: 256px;
    
    .slick-review {
      width: 100%;
      height: 240px;
    }
    .quotes {
      display: none;
    }
    
    .carousel-wrapper {
      padding-top: 24px;
      padding-right: 0;
      padding-left: 0;
    }
  }
`

