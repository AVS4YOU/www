import styled from "styled-components";
import bg from '../../../images/avs-video-maker/power-section-bg.png'
import tokens from "../../../styles/tokens";

export const PowerSectionStyled = styled.section`
  padding: 112px 0 0 0;

  display: flex;
  flex-direction: column;
  gap: 78px;
  width: 100%;
  background-image: url("${bg}");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  border-radius: ${tokens.radius50};
  overflow: hidden;
  
  * {
    box-sizing: border-box;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    padding: 48px 0 0 0;
  }
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    border-radius: ${tokens.radius20};
  }

  @media screen and (max-width: ${tokens.bp400}) {
    padding: 48px 0 0;
    gap: 32px;
  }
`

export const PowerSectionContainer = styled.div`
  max-width: 764px;
  padding: 0 32px;
  margin: 0 auto;
  width: 100%;

  display: flex;
  flex-direction: column;
  gap: 72px;

  @media screen and (max-width: ${tokens.bpPhoneL}) {
    gap: 32px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    padding: 0 16px;
  }
`

export const PowerSectionTitle = styled.h2`
  color: var(--text-black, ${tokens.textBlack});
  margin: 0;
  text-align: center;
  font-family: ${tokens.fontLanding};
  font-size: ${tokens.fontSize36};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp800}) {
    font-size: ${tokens.fontSize32};
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize24};
  }
`

export const PowerSectionMiniCarouselWrapper = styled.div`
  .slick-slider {
    display: grid;
    grid-template-areas: "prev-arrow list next-arrow" "dots dots dots";
    align-items: center;
    column-gap: 32px;
    row-gap: 32px;
  }
  
  .slick-list {
    grid-area: list;
  }

  .slick-dots {
    bottom: auto;
    position: static;
    display: flex !important;
    justify-content: center;
    gap: 12px;
    grid-area: dots;
    transform: none;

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
  }

  .slick-arrow {
    width: 38px;
    height: 38px;
    box-shadow: 0px 3px 8px 0px rgba(34, 60, 80, 0.2);
    border-radius: ${tokens.radiusRound};
    position: static;
    transform: none;

    &.slick-disabled {
      box-shadow: none;

      circle {
        stroke: none;
      }
    }
    
    &.slick-next {
      grid-area: next-arrow;
    }
    
    &.slick-prev {
      grid-area: prev-arrow;
    }
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    .slick-slider {
      row-gap: 44px;
    }
  }
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    .slick-slider {
      grid-template-areas: "list" "dots";
      padding: 0 16px;
    }
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    .slick-slider {
      row-gap: 40px;
    }
  }
`

export const PowerSectionMiniCarouselItem = styled.div`
`

export const PowerSectionMiniCarouselItemBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  font-family: ${tokens.fontLanding};
  color: var(--text-black, ${tokens.textBlack});
  
  @media screen and (max-width: ${tokens.bp800}) {
    gap: 16px;
  }
`

export const PowerSectionMiniCarouselItemTitle = styled.h3`
  text-align: center;
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  margin: 0;


  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
    line-height: 30px;
  }
`

export const PowerSectionMiniCarouselItemDesc = styled.p`
  text-align: center;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: 28px; /* 175% */
  margin: 0;

  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize14};
    line-height: normal;
  }
`

export const PowerSectionLargeCarouselWrapper = styled.div`
  .slick-list {
    margin: 0 -16px;
  }
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    .slick-list {
      margin: 0;
    }
  }
`
export const PowerSectionLargeCarouselItem = styled.div`
  padding: 0 16px;
  display: flex !important;
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    padding: 0 42px;
  }
`

export const PowerSectionLargeCarouselItemImg = styled.img`
  width: 100%;
  object-fit: cover;
  border-radius: ${tokens.radius50};
  overflow: hidden;
  height: 488px;
  
  @media screen and (max-width: ${tokens.bp800}) {
    height: 312px;
    border-radius: ${tokens.radius20};
  }
`
