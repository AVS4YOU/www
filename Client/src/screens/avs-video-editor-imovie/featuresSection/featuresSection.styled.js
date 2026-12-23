import styled from "styled-components";
import tokens from "../../../styles/tokens";

export const FeaturesSectionStyled = styled.section`
  padding: 112px 40px;

  * {
    box-sizing: border-box;
  }
  
  @media screen and (max-width: ${tokens.bp800}) {
    padding: 88px 40px;
  }
  
  @media screen and (max-width: ${tokens.bp500}) {
    padding: 48px 16px;
  }
`

export const FeaturesSectionContainer = styled.div`
  max-width: 1168px;
  margin: 0 auto;
  
  display: flex;
  flex-direction: column;
  gap: 88px;
  
  @media screen and (max-width: ${tokens.bp800}) {
    gap: 48px;
  }

  @media screen and (max-width: ${tokens.bp500}) {
    gap: 32px;
  }
`

export const FeaturesSectionTitle = styled.h2`
  margin: 0;

  color: var(--text-black, #1E272E);
  text-align: center;
  font-size: ${tokens.fontSize32};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;
  
  @media screen and (max-width: ${tokens.bp500}) {
    font-size: ${tokens.fontSize24};
  }
`

export const FeaturesSectionTitleElement = styled.span`
  color: ${tokens.brandOrange};
`

export const FeaturesSectionList = styled.ul`
  margin: 0;
  padding: 0;
  
  display: flex;
  flex-direction: column;
  gap: 224px;
  
  @media screen and (max-width: ${tokens.bp1100}) {
    gap: 112px;
  }

  @media screen and (max-width: ${tokens.bp500}) {
    gap: 64px;
  }
`

export const FeaturesSectionItem = styled.li`
  display: flex;
  align-items: center;

  @media screen and (min-width: 1101px) {

    .card {
      margin-right: -32px;
    }

    &:nth-child(2n) {
      flex-direction: row-reverse;

      .card {
        margin-left: -32px;
        margin-right: 0;
      }
    }
  }
  
  @media screen and (max-width: ${tokens.bp1100}) {
    flex-direction: column;
  }
`

export const FeaturesSectionItemImg = styled.img`
  border-radius: ${tokens.radiusSm};

  @media screen and (max-width: ${tokens.bp1100}) {
    height: auto;
    max-width: 560px;
    width: 100%;
  }
`

export const FeaturesSectionItemCard = styled.div`
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.56);
  box-shadow: 0px 0px 8px 0px #FFF inset, 0px 8px 24px 0px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(4px);

  padding: 48px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  color: var(--text-black, #1E272E);
  
  @media screen and (max-width: ${tokens.bp1100}) {
    margin-bottom: -32px;
    max-width: 496px;
    width: 100%;
  }
  
  @media screen and (max-width: ${tokens.bp500}) {
    margin-bottom: -16px;
    
    padding: 32px;
  }
`

export const FeaturesSectionItemTitle = styled.h3`
  margin: 0;
  font-size: ${tokens.fontSize24};
  font-style: normal;
  font-weight: ${tokens.fontWeightBold};
  line-height: normal;

  @media screen and (max-width: ${tokens.bp500}) {
    font-size: ${tokens.fontSize16};
  }
`

export const FeaturesSectionItemDesc = styled.p`
  margin: 0;
  font-size: ${tokens.fontSize18};
  font-style: normal;
  font-weight: ${tokens.fontWeightRegular};
  line-height: normal;

  @media screen and (max-width: ${tokens.bp500}) {
    font-size: ${tokens.fontSize14};
  }
`
