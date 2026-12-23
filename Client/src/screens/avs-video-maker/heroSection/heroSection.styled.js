import styled, { keyframes } from "styled-components";

import bg from '../../../images/avs-video-maker/hero-bg.png'
import bg2x from '../../../images/avs-video-maker/hero-bg@2x.png'
import tokens from "../../../styles/tokens";

const collage = keyframes`
  from {
    transform: translateY(-447px);
  }
  to {
    transform: translateY(-1477px);
  }
`

export const HeroSectionStyled = styled.section`
  padding: 64px 131px 0 131px;
  background-color: ${tokens.surfaceHeader};
  border-radius: 0 0 ${tokens.radius50} ${tokens.radius50};
  
  @media screen and (max-width: 1650px) {
    padding: 64px 0 0 0;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    padding: 0;
    border-radius: 0;
  }
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    border-radius: 0;
  }
`

export const HeroSectionLinkWrapper = styled.span`
  position: absolute;
  top: 10px;
  left: calc(50% - 610px);
  
  @media screen and (max-width: 1650px) {
    left: 113px;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    display: none;
  }
  
  a {
    display: block;
  }
`

export const HeroSectionContainer = styled.div`
  max-width: 1658px;
  margin: 0 auto;
  border-radius: ${tokens.radius50};
  overflow: hidden;
  position: relative;


  background-image: url("${bg}");
  background-repeat: no-repeat;
  background-size: cover;
  
  @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
    background-image: url("${bg2x}");
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    border-radius: ${tokens.radius50} ${tokens.radius50} 0 0;
  }
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    border-radius: 0;
  }
`

export const HeroSectionContent = styled.div`
  padding: 174px 0 313px 113px;
  max-width: 578px;
  color: ${tokens.textOnDark};
  display: flex;
  flex-direction: column;

  position: relative;
  z-index: 1;
  
  @media screen and (max-width: ${tokens.bpDesktop}) {
    padding: 187px 0 370px 40px;
    max-width: 417px;
  }
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    max-width: 100%;
    padding: 80px 33px 178px 31px;
    box-sizing: border-box;
    align-items: center;
    background: rgba(50, 57, 62, 0.40);
  }
`

export const HeroSectionContentTitle = styled.h1`
  margin: 0 0 24px;
  font-family: ${tokens.fontLanding};
  font-size: 64px;
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bpDesktop}) {
    font-size: ${tokens.fontSize48};
    font-weight: ${tokens.fontWeightSemibold};
    margin: 0 0 16px;
  }
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    font-size: ${tokens.fontSize32};
    text-align: center;
  }
`

export const HeroSectionContentSubtitle = styled.p`
  margin: 0 0 88px;
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  display: block;

  @media screen and (max-width: ${tokens.bpDesktop}) {
    margin: 0 0 64px;
    font-size: ${tokens.fontSize18};
    font-weight: ${tokens.fontWeightRegular};
  }

  @media screen and (max-width: ${tokens.bpTabletS}) {
    font-size: ${tokens.fontSize16};
    text-align: center;
  }
`

export const HeroSectionContentLink = styled.span`
  a {
    display: flex;
    flex-direction: column;
    text-decoration: none;
    width: max-content;
    gap: 4px;
    padding: 16px 72px;
    border-radius: ${tokens.radiusMd};
    border: 1px solid #B25831;
    color: ${tokens.textOnDark};
    background: #DE6A31;
    text-align: center;
    &:hover {
      text-decoration: none;
    }

    span:first-child {
      color: ${tokens.textOnDark};
      font-size: ${tokens.fontSize24};
      font-style: normal;
      font-weight: ${tokens.fontWeightSemibold};
      line-height: normal;
      text-transform: uppercase;
    }

    span:last-child {
      font-size: ${tokens.fontSize16};
      font-style: normal;
      font-weight: ${tokens.fontWeightRegular};
      line-height: 24px;
    }

    @media screen and (max-width: ${tokens.bpDesktop}) {
      padding: 12px 24.5px;
      span:first-child {
        font-size: ${tokens.fontSize20};
      }

      span:last-child {
        font-size: ${tokens.fontSize14};
        line-height: normal;
      }
    }

    @media screen and (max-width: ${tokens.bpTabletS}) {
      span:first-child {
        font-size: ${tokens.fontSize16};
        
      }

      span:last-child {
        font-size: 10px;
      }
    }
  }
`

export const HeroSectionVideo = styled.video`
    position: absolute;
    top: 0;
    right: -122px;
    height: 100%;
    
    @media screen and (max-width: ${tokens.bpLaptop}) {
        right: -510px;
    }
    
    @media screen and (max-width: ${tokens.bpTabletS}) {
        width: 1240px;
        height: auto;
        right: calc(50% - 350px);
    }
    
    @media screen and (max-width: ${tokens.bp500}) {
        display: none;
    }
`

export const HeroSectionMobileVideo = styled.video`
    position: absolute;
    height: 100%;
    top: 0;
    right: 0;
    
    display: none;
    
    @media screen and (max-width: ${tokens.bp500}) {
        display: block;
    }
    
    @media screen and (max-width: 410px) {
        right: -80px;
    }
`
