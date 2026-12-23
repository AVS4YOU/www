import React from "react";
import styled from "styled-components";
import {Standard, Device, Disc, Screen} from '../../images/video-editing/icons'
import tokens from "../../styles/tokens";

const specs = [
    {
        id: 1,
        title: "Standard/HDV video file",
        desc: "MP4, AVI, DVD, MOV, MPEG, WMV, MKV, M2TS, etc.",
        icon: <Standard/>
    },
    {
        id: 2,
        title: "Save to Disc",
        desc: "Apple iPhone, iPad, Samsung, Sony PSP, BlackBerry",
        icon: <Device/>
    },
    {
        id: 3,
        title: "Save to Disc",
        desc: "Create a DVD-video or Blu-ray disc with a menu",
        icon: <Disc/>
    },
    {
        id: 4,
        title: "Save for Web",
        desc: "Upload to YouTube, Facebook, Telly, Dropbox",
        icon: <Screen/>
    },
]

const SpecsSectionStyled = styled.section`
  padding: 112px 40px;
  background: radial-gradient(85.54% 178.24% at 50% 224.2%, ${tokens.brandBlueAccent} 0%, ${tokens.surfaceHeader} 100%);

  @media screen and (max-width: ${tokens.bp800}) {
    padding-bottom: 80px;
  }

  @media screen and (max-width: ${tokens.bp650}) {
    padding: 48px 0;
  }
`

const SpecsSectionContainer = styled.div`
  max-width: 1240px;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
  
  @media screen and (max-width: ${tokens.bp400}) {
    align-items: stretch;
  }
`

const SpecsSectionTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;

  max-width: 700px;
  
  @media screen and (max-width: ${tokens.bp650}) {
    margin: 0 16px;
  }
`

const SpecsSectionTitle = styled.h2`
  margin: 0;
  text-align: center;
  color: ${tokens.textOnDark};
  font-size: ${tokens.fontSize32};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
`

const SpecsSectionDesc = styled.p`
  margin: 0;
  color: ${tokens.textOnDark};
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: normal;
  text-align: center;
`

const SpecsSectionList = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 56px;

  list-style: none;
  margin: 0;
  padding: 0;

  @media screen and (max-width: ${tokens.bpLaptop}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }

  @media screen and (max-width: ${tokens.bp650}) {
    display: grid;
    grid-template-columns: repeat(4, 225px);
    overflow-x: auto;
    width: 100%;
  }
`

const SpecsSectionItem = styled.li`
  padding: 32px;
  border-radius: ${tokens.radiusLg};
  border: 1px solid var(--text-grey-m, #555);
  background: rgba(50, 57, 62, 0.50);
  box-shadow: 0px 4px 36px 0px rgba(0, 0, 0, 0.15);

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;

  @media screen and (max-width: ${tokens.bp650}) {
    padding: 16px;
    gap: 16px;
    &:first-child {
      margin-left: 28px;
    }

    &:last-child {
      margin-right: 28px;
    }
  }
`

const SpecsSectionItemBox = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  @media screen and (max-width: ${tokens.bp650}) {
    gap: 8px;
  }
`

const SpecsSectionItemTitle = styled.h3`
  color: var(--bg-white, ${tokens.textOnDark});
  text-align: center;
  margin: 0;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: 30px;
`

const SpecsSectionItemDesc = styled.p`
  color: var(--bg-white, ${tokens.textOnDark});
  text-align: center;
  margin: 0;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: 24px;
`

const SpecsSectionLink = styled.a`
  color: ${tokens.textOnDark};

  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightSemibold};
  line-height: normal;
  text-decoration: none;

  padding: 16px 32px;
  border-radius: ${tokens.radiusSm};
  background: ${tokens.brandBlueAccent};

  &:hover {
    text-decoration: none;
  }

  @media screen and (max-width: ${tokens.bp650}) {
    margin: 0 16px;
    text-align: center;
  }
`

export const SpecsSection = ({t}) => {
    return (
        <SpecsSectionStyled>
            <SpecsSectionContainer>
                <SpecsSectionTitleWrapper>
                    <SpecsSectionTitle>{t("Share your story the way you like")}</SpecsSectionTitle>
                    <SpecsSectionDesc>
                        {t(`Save the ready video project onto your computer hard disk drive, upload it to modern gadgets, share online on popular web hostings or replenish your video collection with a new DVD/Blu-ray disc.`)}
                    </SpecsSectionDesc>
                </SpecsSectionTitleWrapper>
                <SpecsSectionList>
                    {
                        specs.map(spec => (
                            <SpecsSectionItem key={spec.id}>
                                {spec.icon}
                                <SpecsSectionItemBox>
                                    <SpecsSectionItemTitle>{t(spec.title)}</SpecsSectionItemTitle>
                                    <SpecsSectionItemDesc>{t(spec.desc)}</SpecsSectionItemDesc>
                                </SpecsSectionItemBox>
                            </SpecsSectionItem>
                        ))
                    }
                </SpecsSectionList>
                <SpecsSectionLink id="specs-section-try_avs-slideshow-maker" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">{t("Try AVS Slideshow Maker")}</SpecsSectionLink>
            </SpecsSectionContainer>
        </SpecsSectionStyled>
    )
}
