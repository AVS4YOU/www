import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const UsageSectionStyled = styled.section`
  padding: 112px 40px;
  background: var(--bg-light-grey-xs, ${tokens.surfaceGreyXs});

  @media screen and (max-width: ${tokens.bp800}) {
    padding: 88px 40px 88px 40px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    padding: 48px 16px 47px 16px;
  }
`

export const UsageSectionContainer = styled.div`
  max-width: 1194px;
  margin: 0 auto;
  
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 72px;
  width: 100%;
  
  .download-link {
    text-decoration: none;
    padding: 16px 32px;
    border-radius: ${tokens.radiusSm};
    background: var(--Blue, ${tokens.brandBlueAccent});

    color: ${tokens.textOnDark};
    text-align: center;
    font-size: ${tokens.fontSize18};
    font-style: normal;
    font-weight: ${tokens.fontWeightSemibold};
    line-height: normal;
    text-transform: uppercase;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    gap: 0;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    align-items: stretch;
    .download-link {
      padding: 14px 32px;
      font-size: ${tokens.fontSize16};
    }
  }
`

export const UsageSectionTitle = styled.h2`
  margin: 0;
  color: var(--text-black, ${tokens.textBlack});
  text-align: center;
  font-size: ${tokens.fontSize32};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp800}) {
    margin-bottom: 40px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize24};
    opacity: 0.96;
  }
`

export const UsageSectionList = styled.ul`
  display: flex;
  gap: 96px;
  justify-content: space-between;
  
  margin: 0;
  padding: 0;
  list-style: none;
  
  @media screen and (max-width: ${tokens.bp1100}) {
    gap: 40px;
  }
  
  @media screen and (max-width: 900px) {
    column-gap: 32px;
    row-gap: 48px;
    flex-wrap: wrap;
    justify-content: space-around;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    margin-bottom: 48px;
  }
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    flex-direction: column;
    gap: 40px;
    padding: 0 20px;
  }

  @media screen and (max-width: ${tokens.bp400}) {
    margin-bottom: 32px;
  }
`

export const UsageSectionItem = styled.li`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  
  @media screen and (max-width: ${tokens.bp1100}) {
    max-width: 328px;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    max-width: 290px;
  }
  
  @media screen and (max-width: ${tokens.bpTabletS}) {
    max-width: 400px;
  }
`

export const UsageSectionItemTitle = styled.h3`
  margin: 48px 0 16px 0;
  color: var(--text-black, ${tokens.textBlack});
  text-align: center;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: 30px;
  
  @media screen and (max-width: ${tokens.bp400}) {
    margin: 24px 0 8px 0;
    font-size: ${tokens.fontSize14};
    line-height: 26px;
  }
`

export const UsageSectionItemDesc = styled.p`
  margin: 0;
  color: var(--text-grey-m, ${tokens.textBody});
  text-align: center;
  font-size: ${tokens.fontSize16};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: 24px;
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize14};
    line-height: normal;
  }
`
