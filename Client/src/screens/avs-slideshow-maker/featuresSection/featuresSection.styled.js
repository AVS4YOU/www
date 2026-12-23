import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const FeaturesSectionStyled = styled.section`
  * {
    box-sizing: border-box;
  }

  padding: 112px 40px;

  @media screen and (max-width: ${tokens.bp800}) {
    padding: 80px 40px;
  }

  @media screen and (max-width: ${tokens.bpPhoneL}) {
    padding: 48px 16px;
  }
`

export const FeaturesSectionContainer = styled.div`
  max-width: 1432px;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 72px;

  @media screen and (max-width: ${tokens.bp800}) {
    gap: 32px;
  }
`

export const FeaturesSectionTitleWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  max-width: 673px;
  text-align: center;

  @media screen and (max-width: ${tokens.bp800}) {
    gap: 24px;
  }
`

export const FeaturesSectionTitle = styled.h2`
  margin: 0;
  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize32};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;

  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize24};
  }
`

export const FeaturesSectionDesc = styled.p`
  margin: 0;
  color: ${tokens.textBlack};
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: normal;

  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
  }
`
