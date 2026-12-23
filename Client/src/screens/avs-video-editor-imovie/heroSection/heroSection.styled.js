import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const HeroSectionStyled = styled.section`
    position: relative;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    height: 1080px;
    max-height: 1080px;
    overflow: hidden;

    video {
      width: 100%;
      height: auto;
    }

    @media screen and (max-width: 1920px) {
      video {
        width: auto;
      }
  }

    @media screen and (max-width: ${tokens.bp1024}) {
      max-height: 960px;
      height: 960px;

      video {
        height: 100%;
      }
  }

  @media screen and (max-width: ${tokens.bp768}) {
    video {
      left: -50%;
    }
}

  @media screen and (max-width: ${tokens.bp500}) {
        max-height: 580px;
        height: 580px;
  }

  * {
        box-sizing: border-box;
  }
`

export const HeroSectionContainer = styled.div`
    max-width: 700px;
    width: 100%;
    margin: 0 auto;

    display: flex;
    flex-direction: column;

    color: ${tokens.textOnDark};
    position: absolute;
    z-index: 1;
    text-align: center;
    align-items: center;
    top: 273px;
    left: 0;
    right: 0;

    @media screen and (max-width: ${tokens.bp1024}) {
      max-height: 960px;
      top: 174px;
      padding: 0 104px;
  }

    @media screen and (max-width: ${tokens.bp500}) {
        max-height: 580px;
        top: 134px;
        padding: 0 16px;
    }
`

export const HeroSectionTitle = styled.h1`
  margin: 0 0 32px 0;
  font-size: 64px;
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  span {
    color: var(--Orange, ${tokens.brandOrange});
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    font-size: 56px;
  }
  
  @media screen and (max-width: ${tokens.bp500}) {
    font-size: ${tokens.fontSize30};
    margin-bottom: 16px;
  }
`

export const HeroSectionDesc = styled.p`
  margin: 0 0 56px 0;
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp500}) {
    margin-bottom: 40px;
    font-size: ${tokens.fontSize16};
    line-height: normal;
  }
`

export const HeroSectionLink = styled.a`
    color: inherit;
    padding: 16px 45px;
    border-radius: ${tokens.radiusMd};
    background: var(--Orange, ${tokens.brandOrange});
    max-width: 456px;

    font-size: ${tokens.fontSize24};
    font-style: normal;
    font-weight: ${tokens.fontWeightSemibold};
    line-height: normal;
    text-transform: uppercase;

    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;

    span {
        font-size: ${tokens.fontSize16};
        font-style: normal;
        font-weight: ${tokens.fontWeightRegular};
        line-height: 24px;
    }

    &:hover {
        text-decoration: none;
    }

    @media screen and (max-width: ${tokens.bp500}) {
        padding: 16px;
        font-size: ${tokens.fontSize16};
    }

    @media screen and (max-width: ${tokens.bp400}) {
        width: 100%;
    }
`
