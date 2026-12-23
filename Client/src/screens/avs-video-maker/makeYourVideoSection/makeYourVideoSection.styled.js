import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const MakeYourVideoSectionStyled = styled.section`
  border-radius: ${tokens.radius50};
  background: ${tokens.surfaceGreyS};
  overflow: hidden;
  * {
    box-sizing: border-box;
  }

  padding: 112px 40px;
  
  @media screen and (max-width: ${tokens.bpLaptop}) {
    padding: 112px 28px;
  }

  @media screen and (max-width: ${tokens.bp800}) {
    padding: 48px 28px 40px 28px;
  }

  @media screen and (max-width: ${tokens.bpPhoneL}) {
    padding: 48px 16px 40px 16px;
    border-radius: ${tokens.radius20};
  }

  @media screen and (max-width: ${tokens.bp400}) {
    padding: 48px 0 40px;
  }
`

export const MakeYourVideoSectionContainer = styled.div`
  max-width: 1432px;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 72px;

  @media screen and (max-width: ${tokens.bp800}) {
    gap: 34px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    gap: 30px;
  }
`

export const MakeYourVideoSectionTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  max-width: 673px;
  text-align: center;

  @media screen and (max-width: ${tokens.bp800}) {
    gap: 29px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    gap: 24px;
    padding: 0 16px;
  }
`

export const MakeYourVideoSectionTitle = styled.h2`
  margin: 0;
  color: var(--text-black, ${tokens.textBlack});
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

export const MakeYourVideoSectionDesc = styled.p`
  margin: 0;
  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: normal;

  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize14};
  }
`
