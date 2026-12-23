import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const ReviewsSectionStyled = styled.section`
  padding: 122px 134px 116px 136px;
  border-radius: 50px;
  background: ${tokens.surfaceHeader};
  
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  
  @media screen and (max-width: 900px) {
    padding: 80px 56px;
  }
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    border-radius: 20px;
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
  font-family: "Montserrat", sans-serif;
  color: ${tokens.textOnDark};
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: normal;
  text-align: center;
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    font-size: 20px;
    font-weight: 600;
  }
  
  @media screen and (max-width: ${tokens.bp500}) {
    font-size: 16px;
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
  font-size: 18px;
  font-style: normal;
  font-weight: 600;
  line-height: normal;
  
  span {
    margin-right: 6px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: 16px;
  }
`

export const ReviewsSectionCarouselWrapper = styled.div`
  width: 100%;

  .slick-review {
    width: 93%;
    height: 230px;
    margin: 0 auto;
    border-radius: 20px;
    border: 1px solid var(--text-grey-xs, ${tokens.greyLight});
    background: var(--bg-white, ${tokens.surfaceWhite});
    overflow: hidden;
  }

  @media screen and (max-width: ${tokens.bpDesktop}) {
    .slick-review {
      height: 290px;
    }
  }

  @media screen and (max-width: 1300px) {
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
