import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const PowerSectionStyled = styled.section`
  padding: 112px 0;

  display: flex;
  flex-direction: column;
  gap: 37px;
  width: 100%;
  
  * {
    box-sizing: border-box;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    padding: 80px 0;
  }

  @media screen and (max-width: ${tokens.bp400}) {
    padding: 48px 0;
    gap: 32px;
  }
`

export const PowerSectionContainer = styled.div`
  max-width: 596px;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  gap: 72px;
  padding-bottom: 40px;

  @media screen and (max-width: ${tokens.bpPhoneL}) {
    padding-left: 16px;
    padding-right: 16px;
    width: 100%;
    gap: 48px;
  }
`

export const PowerSectionTitle = styled.h2`
  margin: 0;
  color: ${tokens.textBlack};
  text-align: center;
  font-size: ${tokens.fontSize32};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize24};
  }
`

export const PowerSectionMiniCarouselWrapper = styled.div`
  .slick-slider {
    margin: 0 90px;
  }
  .slick-dots {
    bottom: -40px;
    li {
      width: max-content;
      height: max-content;
      button {
        &:before {
          content: none;
        }
        background: ${tokens.controlDot};
        height: 10px;
        width: 10px;
        border-radius: ${tokens.radiusRound};
      }
    }

    .slick-active button {
      background: ${tokens.brandOrange};
    }

    li:not(:last-child) {
      margin-right: 7px;
    }
  }

  .slick-arrow {
    width: 38px;
    height: 38px;
    box-shadow: 0px 3px 8px 0px rgba(34,60,80,0.2);
    border-radius: ${tokens.radiusRound};

    &.slick-disabled {
      box-shadow: none;
      
      circle {
        stroke: none;
      }
    }
    &.slick-next {
      right: -70px;
    }

    &.slick-prev {
      left: -70px;
    }
  }
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    width: 100%;
    .slick-slider {
      margin: 0;
    }
  }
`

export const PowerSectionMiniCarouselItem = styled.div`
`

export const PowerSectionMiniCarouselItemBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const PowerSectionMiniCarouselItemTitle = styled.h3`
  margin: 0;
  color: var(--text-black, ${tokens.textBlack});
  text-align: center;
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;


  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
  }
`

export const PowerSectionMiniCarouselItemDesc = styled.p`
  margin: 0;
  text-align: center;
  font-family: Montserrat, sans-serif;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: 28px; /* 175% */

  @media screen and (max-width: ${tokens.bp400}) {
    line-height: normal;
  }
`

export const PowerSectionLargeCarouselWrapper = styled.div`
  box-shadow: 0px 4px 16px 0px rgba(0, 0, 0, 0.16);
  padding: 24px 0;
`

export const PowerSectionLargeCarouselItem = styled.div`
  padding: 0 16px;

  @media screen and (max-width: ${tokens.bpTabletS}) {
    padding: 0 4px;
  }
`

export const PowerSectionLargeCarouselItemImg = styled.img`
  width: 100%;
  object-fit: cover;
  
  @media screen and (max-width: ${tokens.bp1000}) {
    max-height: 265px;
  }

  @media screen and (max-width: ${tokens.bpTabletS}) {
    max-height: 164px;
  }
`

export const PowerSectionLink = styled.a`
  border-radius: ${tokens.radiusSm};
  background: ${tokens.brandBlueAccent};
  padding: 16px 32px;
  color: ${tokens.textOnDark};
  text-decoration: none;
  
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  width: max-content;
  margin: 0 auto;
  display: block;

  &:hover {
    text-decoration: none;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    width: calc(100% - 32px);
    margin: 0 auto;
    text-align: center;
  }
`
