import React from "react";
import styled from 'styled-components';

import Overview from '../../images/common/icons/overview.svg';
import Reviews from '../../images/common/icons/reviews.svg';
import Screentour from '../../images/common/icons/screentour.svg';
import Download from '../../images/common/icons/download.svg';
import AttentionIcon from '../../images/common/icons/red_ring.svg';
import tokens from "../../styles/tokens";

const StyledPageWrapper = styled.div`
  .headerBackground{
    background-size: cover;
    background-repeat: no-repeat;
    background-position: 100% 0;
    position:relative;
  }

  .headerBackgroundImage{
    width: 100%;
    z-index: -1;
    height: 100%;
    top: 0;
  }

  .headerContentWrapper{
    padding-top: 120px;
    padding-bottom: 100px;
    max-width: ${tokens.containerHeroCopy};
    margin: auto;
  }

  .headerText{
    padding-bottom: 35px;
    line-height:normal;
  }

  .topButton{
    margin-top: 30px;
  }

  .buttonWrapper{
    margin:auto;
    padding: 65px 0 100px;
    display: table;
    text-align: center;
  }

  .headerImage{
    display:block;
    margin:auto;
    max-width: 100%;

    &.mobile{
      display:none;
    }
  }

  .scrollLinksWrapper{
    padding: 100px 0;
    display: table;
    margin: auto;
    width: max-content;
    border-spacing: 30px 0px;
  }

  .backgroundWrapper{
    background-color: #FAF7F2;
    margin-top: 100px;
    padding-bottom: 100px;
  }

  .backgroundWrap{
    background-color: #FAF7F2;
    margin-top: 0px;
    padding-bottom: 100px;
  }

  .carouselHeader{
      padding-top: 100px;
      font-weight:${tokens.fontWeightSemibold};
      color:${tokens.textBlack};
      font-size:${tokens.fontSize32};
      text-align:center;
  }

  .scrollToButton{
    display:table-cell;
    min-width: 80px;
    padding: 20px;
    padding-top: 85px;
    background-size: 42px;
    background-position: 50% 20px;
    background-repeat: no-repeat;
    cursor: pointer;
    border-radius: ${tokens.radiusMd};   
    box-shadow: 0px 3px 6px #ffffff;
    transition: 0.15s linear;


    &:hover{
      box-shadow: 0px 3px 6px #00000029;
      text-decoration:none;
    }

    &.overview{
      background-image: url(${Overview});
    }

    &.reviews{
      background-image: url(${Reviews});
    }

    &.screentour{
      background-image: url(${Screentour});
    }

    &.download{
      background-image: url(${Download});
    }
  }
  .downloadInfoWrapper{
    padding-top: 10px;
    display: table;
    margin: auto;
    max-width: 600px;
    border-spacing: 10px 10px;

    .downloadInfoRow{
      display: table-row;
    }
  }

  .downloadInfoParam{
    display: table-cell;
    width: 50%;
  }

  .downloadInfoText{
    display: table-cell;
  }

  .licenseText{
    padding-top: 25px;

    a{
      color: ${tokens.blueLabel};
      text-decoration:none;

      &:hover{
        text-decoration:underline;
      }
    }
  }

  .technicalSpecificationWrapper{
    background-color: #FAF7F2;
    padding: 100px 0;
  }

  .requirementsHeader{
    padding-bottom: 10px;
    border-bottom: 1px solid ${tokens.borderControl};
    max-width: 407px;
    margin-bottom: 10px;
  }

  .specificationGrid{
    display: table;
    padding-top: 50px;
    padding-bottom: 10px;
    width: 100%;

    &>div{
      display:table-cell;
      width: 50%;
   
      &:first-child{
        padding-right:40px;
      }
    }
  }

  .pcComponents{
    padding-right: 10px;
  }

  .systemWrapper{
    padding-bottom: 10px;
  }

  .attentionBlock{
    background: url(${AttentionIcon}) no-repeat;
    background-color: ${tokens.surfaceWhite};
    background-position: 20px 15px;
    padding: 16px;
    padding-left: 55px;
    margin-top: 30px;
  }

  @media (max-width: ${tokens.bp1024}) {
    .scrollLinksWrapper{
      display:none;
    }

    .headerText{
      font-size: ${tokens.fontSize48};
      padding-bottom: 25px;
    }

    .headerDescription{
      font-size: ${tokens.fontSize18};
      font-weight: 300;
    }

    .headerContentWrapper{
      max-width: 540px;
    }
  }

  @media (max-width: ${tokens.bp750}) {

    .specificationGrid>div{
      display:block;
      width:100%;

      &:first-child{
        padding-right:0;
        margin-bottom:45px;
      }
    }

    .headerContentWrapper{
      padding-top: 50px;
      padding-bottom: 50px;
    }
    .headerImage{
      display:none;

      &.mobile{
        display: block;
        box-sizing: border-box;
        border-radius: ${tokens.radius15};
        margin: auto;
        padding: 10px;
        border-bottom-left-radius: 0;
        border-bottom-right-radius: 0;
      }
    }

    .buttonWrapper{
      padding: 50px 0;
    }

    .headerText{
      font-size: ${tokens.fontSize34};
    }

    .carouselHeader{
      font-size: ${tokens.fontSize24};
      padding-top: 50px;
    }

    .licenseText{
      padding-bottom: 50px;
    }

    .downloadInfoParam{
      font-size: ${tokens.fontSize14};
    }

    .downloadInfoText{
      font-size: ${tokens.fontSize14};
    }

    .headerSpecification{
      font-size: ${tokens.fontSize24};
    }

    .specificationGrid{
      grid-template-columns: 1fr;
    }

    .requirementsHeader{
      font-size: ${tokens.fontSize16};
      max-width:none;
      text-align:center;
    }

    .systemWrapper span{
      font-size: ${tokens.fontSize14};
    }

    .attentionBlock{
      display:none;
    }

    .systemInfo{
      font-size: ${tokens.fontSize14};
      font-style: italic;
    }

    .technicalSpecificationWrapper{
      padding: 50px 0;
    }
  }
`;

const ProductPagesWrapper = ({children }) => {
    return (
        <StyledPageWrapper>
              {children}
        </StyledPageWrapper>
    )
}

export default ProductPagesWrapper