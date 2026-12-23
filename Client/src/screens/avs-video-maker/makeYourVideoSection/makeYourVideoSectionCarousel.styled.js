import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const MakeYourVideoSectionCarouselWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
  
  @media screen and (max-width: 1150px) {
    overflow: hidden;
  }
`

export const MakeYourVideoSectionLgCarouselWrapper = styled.div`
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
export const MakeYourVideoSectionLgCarouselItem = styled.div`
  width: 100%;
`

export const MakeYourVideoSectionLgCarouselItemBox = styled.div`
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

export const MakeYourVideoSectionLgCarouselItemCard = styled.div`
  position: absolute;

  border-radius: 16px;
  background: rgba(255, 255, 255, 0.56);
  box-shadow: 0px 0px 8px 0px #FFF inset, 0px 8px 24px 0px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(4px);

  display: flex;
  flex-direction: column;
  gap: 16px;

  width: 348px;
  padding: 24px;

  @media screen and (max-width: ${tokens.bp1100}) {
    left: 20px;
  }

  @media screen and (max-width: ${tokens.bp800}) {
    position: static;
    margin-top: -130px;
    padding: 30px 32px 20px 33px;
  }

  @media screen and (max-width: ${tokens.bpPhoneL}) {
    width: calc(100% - 60px);
    margin-top: -20px;
  }

  @media screen and (max-width: ${tokens.bp400}) {
    gap: 12px;
  }
`

export const MakeYourVideoSectionLgCarouselItemImg = styled.img`
  margin-left: auto;
  width: 688px;
  border-radius: 8px;
  
  @media screen and (max-width: ${tokens.bp800}) {
    margin: 0 auto;
    width: calc(100% - 80px);
  }
  
  @media screen and (max-width: ${tokens.bpPhoneL}) {
    width: calc(100% - 30px);
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    width: 100%;
    border-radius: 0;
  }
`

export const MakeYourVideoSectionLgCarouselItemTitle = styled.h3`
  margin: 0;

  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
  }
`

export const MakeYourVideoSectionLgCarouselItemDesc = styled.p`
  margin: 0;
  
  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: 24px; /* 150% */

  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize13};
    line-height: 20px;
  }
`

export const MakeYourVideoSectionLgCarouselControl = styled.div`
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
`

export const MakeYourVideoSectionLgCarouselControlCount = styled.span`
  color: ${tokens.textBody};
  text-align: center;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: 24px;
`

export const MakeYourVideoSectionLgCarouselControlDesc = styled.p`
  margin: 0;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: 24px;
`

export const MakeYourVideoSectionSmCarouselWrapper = styled.div`
  width: 100%;
  max-width: 1124px;
  padding-bottom: 50px;

  .slick-list {
    overflow: visible;
  }
  
  .slick-current .box {
    margin: 0 16px;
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
      margin: 0 16px;
    }
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    .slick-slide .box {
      margin: 0 16px;
    }
  }
  
  @media screen and (max-width: 680px) {
    padding-bottom: 50px;
  }
`

export const MakeYourVideoSectionSmCarouselItem = styled.div`
  height: 123px;
  cursor: pointer;
  
  @media screen and (max-width: ${tokens.bp800}) {
    height: 142px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    height: 120px;
  }
`

export const MakeYourVideoSectionSmCarouselItemBox = styled.div`
  height: 100%;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  border-radius: ${tokens.radius10};
  
  svg {
    width: 56px;
    height: 56px;
    flex-shrink: 0;
  }
  
  &:hover {
    box-shadow: 0px 5px 20px 0px rgba(0, 0, 0, 0.25);
    margin: 0 16px;
    background: ${tokens.surfaceWhite};
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    svg {
      width: 48px;
      height: 48px;
    }
  }
`

export const MakeYourVideoSectionSmCarouselItemTitle = styled.h3`
  margin: 0;
  color: ${tokens.textBlack};
  text-align: center;
  font-size: ${tokens.fontSize14};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize13};
    line-height: 20px;
  }
`
