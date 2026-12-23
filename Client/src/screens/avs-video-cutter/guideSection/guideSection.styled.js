import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const GuideSectionStyled = styled.section`
  padding: 112px 40px;
  background: ${tokens.surfaceGreyXs};

  * {
    box-sizing: border-box;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    padding: 88px 40px;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    padding: 48px 16px;
  }
`

export const GuideSectionContainer = styled.div`
  max-width: 944px;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 48px;
  
  @media screen and (max-width: ${tokens.bp400}) {
    gap: 40px;
  }
`

export const GuideSectionTitle = styled.h2`
  margin: 0;
  color: ${tokens.textBlack};
  text-align: center;
  font-size: ${tokens.fontSize32};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize24};
  }
`

export const GuideSectionStepsWrapper = styled.div`
  position: relative;
  max-width: 336px;
  width: 100%;
`

export const GuideSectionStepsLineWrapper = styled.div`
  position: absolute;
  top: calc(50% - 1px);
  left: 0;
  width: 100%;
  height: 2px;

  display: flex;
  align-items: center;
`

export const GuideSectionStepsLineSegment = styled.span`
  flex-grow: 1;
  width: 100%;
  height: 100%;

  background: #D9D9D9;

  transition: background-color 50ms ease-in-out;

  &.active {
    background: ${tokens.brandBlueAccent};
  }
`

export const GuideSectionStepsList = styled.ol`
  list-style: none;
  padding: 0;
  margin: 0;

  display: flex;
  justify-content: space-between;
`

export const GuideSectionStepsItem = styled.li`
  position: relative;
  z-index: 1;
  background: ${tokens.surfaceGreyXs};

  padding: 0 16px;
  display: flex;

  &:first-child {
    padding-left: 0;
  }

  &:last-child {
    padding-right: 0;
  }
`

export const GuideSectionStepsItemBox = styled.div`
  width: 48px;
  height: 48px;
  background-color: ${tokens.greyLight};

  transition: background-color 50ms ease-in-out;

  color: ${tokens.textOnDark};
  text-align: center;
  font-size: ${tokens.fontSize28};
  font-style: normal;
  font-weight: 800;
  line-height: normal;
  border-radius: ${tokens.radiusRound};
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  &.active {
    background-color: ${tokens.brandBlueAccent};
  }
`

export const GuideSectionCardWrapper = styled.div``

export const GuideSectionCard = styled.div`
  display: none;
  flex-direction: column;
  gap: 32px;

  &.active {
    display: flex;
  }
  
  @media screen and (max-width: ${tokens.bp400}) {
    gap: 16px;
  }
`

export const GuideSectionCardTitle = styled.h3`
  margin: 0;
  color: var(--text-black, ${tokens.textBlack});
  text-align: center;
  font-size: ${tokens.fontSize22};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp400}) {
    font-size: ${tokens.fontSize16};
    line-height: 24px;
  }
`

export const GuideSectionCardImg = styled.img`
  width: 100%;
`
