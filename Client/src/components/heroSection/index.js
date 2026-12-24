import React from "react";
import styled from "styled-components";
import Text from "../text";
import backgroundGradient from '../../images/video-editing/background-gradient.png'
import heroPic from '../../images/video-editing/main-img.png'
import shadowGradient from '../../images/video-editing/shadow-gradient.png'
import {Checked } from '../../images/video-editing/icons'
import tokens from "../../styles/tokens";

const data = [
    'Record video and capture screen',
    '300+ modern video effects',
    'User-friendly Timeline/Storyboard',
    'Super fast with GPU acceleration',
    'Trim, cut, crop, split, merge, rotate',
    'Export & publish online'
]

const HeroSectionStyled = styled.section`
  background-image: url("${backgroundGradient}");
  background-size: cover;
  background-repeat: no-repeat;
  position: relative;
  box-sizing: border-box;
  
  * {
    box-sizing: border-box;
  }

  .hero-section__title {
    margin-bottom: 24px;
  }

  .hero-section__desc {
    max-width: 578px;
  }

  .hero-section__left-box {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 48px
  }
  
  @media screen and (max-width: 1700px) {
    .hero-section__pic {
      width: 700px;
      background-position-y: -330px;
    }
  }
  
  @media screen and (max-width: ${tokens.bp1500}) {
    .hero-section__container {
      padding-left: 40px;
      padding-right: 40px;
    }
  }


  @media screen and (max-width: ${tokens.bpDesktop}) {
    
    .hero-section__list {
      grid-template-columns: 1fr;
    }
    
    .hero-section__pic {
      width: 488px;
      background-position-y: -150px;
    }
  }
  
  @media screen and (max-width: ${tokens.bpLaptop}) {
    
    .hero-section__title {
      font-size: ${tokens.fontSize48};
    }

    .hero-section__desc {
      font-size: ${tokens.fontSize18};
      max-width: 382px;
    }
  }
  
  @media screen and (max-width: ${tokens.bpTablet}) {
    background-size: 1400px 800px;
    background-position: -348px -153px;
    .hero-section__container {
      padding: 56px 40px 84px 40px;
    }

    .hero-section__pic {
      background-position-y: -200px;
    }
    
    .hero-section__title {
      margin-bottom: 16px;
    }
    
    .hero-section__desc {
      font-weight: ${tokens.fontWeightRegular};
    }

    .hero-section__left-box {
      gap: 32px;
    }
    
    .hero-section__gradient {
      height: 100%;
      background-image: none;
      background-color: ${tokens.overlayHero};
    }
  }
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    .hero-section__pic {
      display: none;
    }
  }
  
  @media screen and (max-width: ${tokens.bpPhone}) {
    background-position-x: center;
    background-position-y: top;
    background-size: cover;
    .hero-section__container {
      padding: 56px 16.6px 64px;
    }
    
    .hero-section__left-box {
      align-items: stretch;
      text-align: center;
    }
    
    .hero-section__title {
      font-size: ${tokens.fontSize32};
    }

    .hero-section__desc {
      font-size: ${tokens.fontSize16};
      max-width: 100%;
    }
    
    .hero-section__button {
      font-size: ${tokens.fontSize16};
      padding: 14px 32px;
    }
    
    .hero-section__item-label {
      font-size: ${tokens.fontSize14};
      line-height: normal;
    }
  }
`
const HeroSectionPic = styled.span`
  background-image: url("${heroPic}");
  position: absolute;
  height: 100%;
  width: 875px;
  background-size: cover;
  background-repeat: no-repeat;
  pointer-events: none;
  background-position-y: -460px;
  right: 0;
  top: 0;
`

const HeroSectionContainer = styled.div`
  max-width: 1452px;
  margin: 0 auto;
  
  padding: 174px 29px 174px 20px;
`

const HeroSectionBox = styled.div`
  position: relative;
  z-index: 2;
`

const HeroSectionList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 32px;
  row-gap: 16px;

  @media screen and (max-width: ${tokens.bpPhone}) {
    padding-left: 15px;
  }
`

const HerSectionListItem = styled.li`
  display: flex;
  gap: 16px;
  align-items: center;
`

const HerSectionGradient = styled.span`
  background-image: url("${shadowGradient}");
  background-repeat: no-repeat;
  background-size: cover;
  width: 100%;
  height: 307px;
  position: absolute;
  pointer-events: none;
  z-index: 1;
  bottom: 0;
  right: 0;
`

const HeroSectionButton = styled.a`
  padding: 24px;
  border-radius: ${tokens.radiusSm};
  background: ${tokens.brandBlueAccent};
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  text-transform: uppercase;
  text-decoration: none;
  border: none;
  color: ${tokens.textOnDark};
  cursor: pointer;
  width: 506px;
  text-align: center;
  
  &:hover {
    text-decoration: none;
  }
  
  &:active {
    opacity: 0.8;
  }
  
  @media screen and (max-width: ${tokens.bpTablet}) {
    padding: 20px;
    font-size: ${tokens.fontSize20};
    max-width: 383px;
    width: 100%;
  }
  
  @media screen and (max-width: ${tokens.bpPhone}) {
    padding: 14px 32px;
    font-size: ${tokens.fontSize16};
  }
`

export const HeroSection = () => {
    return (
        <HeroSectionStyled className="hero-section">
            <HeroSectionPic className="hero-section__pic"/>
            <HerSectionGradient className="hero-section__gradient" />
            <HeroSectionContainer className="hero-section__container">
                <HeroSectionBox className="hero-section__left-box">
                    <HeroSectionBox>
                        <Text
                            as="h1"
                            fontSize={64}
                            fontWeight={600}
                            lineHeight="normal"
                            color={tokens.textOnDark}
                            className="hero-section__title"
                        >
                            AVS Video Editor
                        </Text>
                        <Text
                            fontSize={24}
                            fontWeight={600}
                            lineHeight="normal"
                            color={tokens.textOnDark}
                            className="hero-section__desc"
                        >
                            Easy Video Software for Windows. Create compelling video content in a few clicks.
                        </Text>
                    </HeroSectionBox>
                    <HeroSectionList className="hero-section__list">
                        {
                            data.map(label => (
                                <HerSectionListItem key={label}>
                                    <Checked />
                                    <Text
                                        fontSize={16}
                                        lineHeight="24px"
                                        fontWeight={400}
                                        color={tokens.textOnDark}
                                        className="hero-section__item-label"
                                    >
                                        {label}
                                    </Text>
                                </HerSectionListItem>
                            ))
                        }
                    </HeroSectionList>
                    <HeroSectionButton id="download-now_video-editing" className="hero-section__button" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">Download now</HeroSectionButton>
                </HeroSectionBox>
            </HeroSectionContainer>
        </HeroSectionStyled>
    )
}
