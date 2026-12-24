import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const CarouselWrapper = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
`

export const LgCarouselWrapper = styled.div`
  width: 100%;
  position: relative;
  
  @media screen and (max-width: ${tokens.bp800}) {
    .slick-list {
      overflow: visible;
    }
  }
  
  .slick-arrow {
    width: 36px;
    height: 36px;
    border-radius: ${tokens.radiusRound};
    z-index: 10;
    
    bottom: -30px;
    box-shadow: 1px -1px 8px 0px rgba(34,60,80,0.2);
    top: auto;
  }
  
  .slick-prev {
    left: calc(50% - 90px);
  }
  
  .slick-next {
    right: calc(50% - 90px);
  }
`
export const LgCarouselItem = styled.div`
  width: 100%;
`

export const LgCarouselItemBox = styled.div`
  position: relative;
  max-width: 948px;
  width: 100%;
  margin: 0 auto;
  
  display: flex;
  align-items: center;
  
  @media screen and (max-width: ${tokens.bp800}) {
    flex-direction: column;
    padding-bottom: 40px;
  }
`

export const LgCarouselItemCard = styled.div`
  position: absolute;
  
  border-radius: ${tokens.radius15};
  background: rgba(255, 255, 255, 0.56);
  box-shadow: ${tokens.shadowGlass};
  backdrop-filter: blur(4px);
  
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  width: 348px;
  padding: 22px;
  
  @media screen and (max-width: ${tokens.bp1100}) {
    left: 20px;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    position: static;
    margin-top: -130px;
  }

  @media screen and (max-width: ${tokens.bpPhoneL}) {
    width: calc(100% - 60px);
    margin-top: -20px;
  }
`

export const LgCarouselItemImg = styled.img`
  margin-left: auto;
  width: 688px;
  
  @media screen and (max-width: ${tokens.bp800}) {
    margin: 0 auto;
    width: calc(100% - 80px);
  }
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    width: calc(100% - 30px);
  }
`

export const LgCarouselItemTitle = styled.h3`
  margin: 0;

  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
`

export const LgCarouselItemDesc = styled.p`
  margin: 0;
  
  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: 24px; /* 150% */
`

export const LgCarouselControl = styled.div`
  position: absolute;
  bottom: -7px;
  color: ${tokens.textBody};
  left: calc(50% - 33px);
  
  align-items: center;
  gap: 5px;
  display: none;
  
  @media screen and (max-width: ${tokens.bp800}) {
    display: flex;
  }
  }
`

export const LgCarouselControlCount = styled.span`
  color: ${tokens.textBody};
  text-align: center;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: 24px;
`

export const LgCarouselControlDesc = styled.p`
  margin: 0;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: 24px;
`

export const SmCarouselWrapper = styled.div`
  width: 100%;
  max-width: 1068px;

  .slick-list {
    overflow: visible;
  }
  
  .slick-current .box {
    margin: 0 32px;
    background: ${tokens.surfaceWhite};
    box-shadow: 0px 5px 20px 0px rgba(0, 0, 0, 0.25);
  }

  .slick-dots {
    bottom: -50px;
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
  
  @media screen and (max-width: ${tokens.bp1100}) {
    .slick-current .box {
      margin: 0 5px;
    }
  }
  
  @media screen and (max-width: 680px) {
    padding-bottom: 50px;
  }
`

export const SmCarouselItem = styled.div`
  height: 123px;
  
  @media screen and (max-width: ${tokens.bp800}) {
    height: 135px;
  }
`

export const SmCarouselItemBox = styled.div`
  height: 100%;
  padding: 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  
  svg {
    width: 56px;
  }
`

export const SmCarouselItemTitle = styled.h3`
  margin: 0;
  color: ${tokens.textBlack};
  text-align: center;
  font-size: ${tokens.fontSize14};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: normal;
`
