import React, { useState, useEffect } from 'react';
import styled, { css } from 'styled-components';
import Text from '../text';
import { Link } from "react-scroll";
import Button from '../button';
import ImageGQL from '../image-gql';
import PropTypes from "prop-types";
import bgBlue from '../../images/main-page/back_picture_blue.svg';
import bgOrange from '../../images/main-page/back_picture_orange.svg';
import UAParser from 'ua-parser-js';
import Cookies from 'universal-cookie';
import Marker from '../../images/avs-video-editor-final/file-02-2.svg';
import tokens from "../../styles/tokens";
const formSended = new Cookies().get("formSended");

// The text column of the row and its list, also used by the page avs-video-screen-recorder.
export const headerRowTextStyles = css`
  .flexWrapper{
      display: table-cell;
      vertical-align: middle;
      margin: auto;
      padding-top: 25px;
      padding-bottom: 25px;
      width:60%;
      font-family:${tokens.fontSans};
      .tableWrapper{
          display: table;
          margin: auto;
          width: 95%;
          margin-left:18%;
          padding-top:15px;
          .tableWrapperHeader{
              display: inline-table;
              width: 90%;
              height: 45%;
              padding: 20px;
              z-index: 1;
              background-color: ${tokens.surfaceWhite};
              .headerText{
                  width: 85%;
              }
          }
          .tableWrapperHeader35{
              display: inline-table;
              width: 100%;
              height: 45%;
              padding: 20px;
              z-index: 1;
              background-color: ${tokens.surfaceWhite};
          }
      }
  }

  .ListItem{
      padding-left: 30px;
      padding-bottom: 10px;
      position:relative;
      color:${tokens.textBody};
      font-weight: ${tokens.fontWeightMedium};
      list-style-type: none;
      font-family:${tokens.fontSans};
      font-size:${tokens.fontSize14};
      &>span{
          display:block;
          font-weight:bold;
          font-size:19px;
      }

      &:before{
          content: '';
          width: 20px;
          height: 20px;
          background-image: url(${Marker});
          background-repeat: no-repeat;
          position: absolute;
          left:0;
          top: 0;
      }

      &.LinkItem{
          text-decoration:none;
          color: ${tokens.brandBlueLink};
          font-weight: ${tokens.fontWeightMedium};   
          font-size: ${tokens.fontSize18};

          &:before{
              content: none;
          }

          &:hover{
              text-decoration:underline;
          }

      }

      &.footnote{
          font-size:${tokens.fontSize14};
          font-weight:${tokens.fontWeightMedium};

          &:before{
              content: none;
          }
      }
  }
`;

const RowContent = styled.div`
    display:table;
    width:100%;
    padding-top: 25px;
    padding-bottom:25px;
    .HeaderListItem.mobile, .bgOrange.mobile{
        display:none;
    }

    h1{
        padding: 0;
    }

    &:first-child{
        padding-top: 0;
    }

    .rowImage{
        height: 105%;
        position: absolute;
        z-index: 3;
        display:block;
        overflow: unset !important;
        border: none;
    }

    &.imgRight{
        min-height:490px;
        .rowImage{
            margin-left: auto;
            &:before{
                content: '';
                background-image: url(${bgOrange});
                background-size: 100%;
                background-repeat: no-repeat;
                width: 360px;
                height:360px;
                left: -36px;
                top: -36px;
                position:relative;
            }
        }
    }

    &.imgLeft{
        .rowImage{
            margin-right: auto;
            max-width: 450px;
            &:before{
                content: '';
                background-image: url(${bgBlue});
                background-size: 35%;
                background-repeat: no-repeat;
                width: 240px;
                height: 240px;
                top: -36px;
                position:relative;
            }
        }
    }

    .bgOrange{
        position: relative;
        display: table-cell;
        width: 45%;
        vertical-align: middle;
        left: -75px;
    } 

    .bgBlue{
        position: relative;
        display: table-cell;
        width: 30%;
        vertical-align: middle;
        left: 100px;
        max-width: 450px;  
    }

    ${headerRowTextStyles}
    .HeaderListItemTable{
        display:inline-flex;
        padding-top: 10px; 
    .HeaderListItem{
        padding-left: 40px;
        display: table-column;
        align-items: center;
        font-weight: ${tokens.fontWeightSemibold};
    }
    .HeaderListItem35{
        display: table-column;
        align-items: center;
        font-weight: ${tokens.fontWeightSemibold};
    }
        
    }
    .headerText{
        padding-left:15px;
        font-family:${tokens.fontSans};
    }
    .headerDescription{
        padding-left:15px;
        font-family:${tokens.fontSans};
        padding-bottom: 3px;
    }
    .headerButtonsWrapper{
        padding-top: 30px;
        font-family:${tokens.fontSans};
    }
    .buttonsWrapper{
        display: table;
        align-items: center;
        padding-left: 15px;
        padding-bottom: 5px;
        padding-top: 20px;
        .secondaryButton{
            color:${tokens.textInk};
            display: block;
            margin-left: 50px;
            &.mobileSended{
                background-color: ${tokens.surfaceWhite};
                color: ${tokens.textInk};
                border-radius: ${tokens.radiusMd};
                border: 1px solid #333;
                p{
                    color: ${tokens.textInk};
                }
            }

            &:hover{
                text-decoration:underline;
            }
        }

        .mainButton{
            display: table-cell;
            background-color: ${tokens.orangeRed};
        }
        .secondaryButton{
            display: block;
            margin-left:-25px;
            background-color: ${tokens.surfaceWhite};
            color: ${tokens.textInk};
            border: 1px solid #333;
            p{
                color: ${tokens.textInk};
                font-weight: ${tokens.fontWeightBold};
            }
        }
    }

    @media (max-width: ${tokens.bp1500}) {
        grid-gap: 65px;
        padding-top: 25px;
        .headerButtonsWrapper{
            padding-top: 30px;
        }
        .flexWrapper {
            margin-left: 15%;
            .tableWrapper{
                display: table;
                margin: auto;
                width: 100%;
                margin-left:8%;
                padding: 5px;
                .tableWrapperHeader{
                    padding: -5px;
                    .headerText{
                        width: 100%;
                    }
                }
            }
        }
        .bgOrange {
            left: -75px;
            top: -10px;
            width: 45%;
        }
        .bgBlue{
            position: relative;
            display: table-cell;
            width: 40%;
            vertical-align: middle;
            left: 0px;
            max-width: 450px;  
        }
    }

    @media (min-width: 1560px){
        .bgOrange{
            position: relative;
            width: 38%;
            left: -110px;
            top: -1px;
        } 
        .flexWrapper{
            .tableWrapper{
                .tableWrapperHeader{
                padding: 25px;
                padding-left: 35px;
                }
            }
        } 
    }

    @media (max-width: ${tokens.bpDesktop}) {
        .headerButtonsWrapper{
            padding-top: 30px;
        }
        .flexWrapper{
            padding-left: 10px;
        }
      .leftTableWrapper{
          width: 90%;
        .flexWrapper {
            margin-left: 5%;
            .tableWrapper{
                width: 100%;
                margin-left:5%;
                padding: 5px;
                .tableWrapperHeader{
                    padding: -5px;
                    .headerText{
                        width: 90%;
                    }
                }
            }
        }
      }
      .rightTableWrapper{
        .flexWrapper {
            margin-left: 15%;
            .tableWrapper{
                width: 100%;
                margin-left:20%;
                padding: 5px;
                .tableWrapperHeader{
                    padding: -5px;
                    .headerText{
                        width: 100%;
                    }
                }
            }
        }
    }
        .bgOrange {
            left: 0px;
            top: -10px
        }
        .bgBlue{
            position: relative;
            display: table-cell;
            width: 40%;
            vertical-align: middle;
            left: 95px;
            max-width: 450px;  
        }
    }

    @media (max-width: 1280px) {
        .leftTableWrapper{
            .flexWrapper {
                margin-left: 5%;
                .tableWrapper{
                    width: 90%;
                    margin-left:3%;
                    padding: 5px;
                    .tableWrapperHeader{
                        padding: -5px;
                        .headerText{
                            width: 100%;
                        }
                    }
                }
            }
          }
          .rightTableWrapper{
            .flexWrapper {
                margin-left: 15%;
                .tableWrapper{
                    width: 100%;
                    margin-left:10%;
                    padding: 5px;
                    .tableWrapperHeader{
                        padding: -5px;
                        .headerText{
                            width: 100%;
                        }
                    }
                }
            }
        }
        .bgBlue{
            left: 5%;
        }
    }

    @media (max-width: 1180px){
        .leftTableWrapper{
            .flexWrapper {
                margin-left: 5%;
                .tableWrapper{
                    width: 80%;
                    margin-left:2%;
                }
            }
        }
        .flexWrapper{
            .tableWrapper{
                margin-left: 10%;
                .rightTableWrapper{
                .headerText{
                    font-size:${tokens.fontSize32};
                }
            }
            }
        }
    }

    @media (max-width: 1140px) {
        .bgBlue{
            left: 2%;
        }
        .flexWrapper{
            .tableWrapper{
                margin-left: 0;
            }
        }
    }

    @media (max-width: ${tokens.bpTablet}) {
        .headerButtonsWrapper{
            padding-top: 30px;
        }
        grid-gap: 25px;

        &.imgRight{
            .textContentMobileWidth{
                display:block;
            }
        }

        .scrollLink{
            text-decoration: none;
        }
        
        &:first-child{
            padding-top: 25px;
        }

        .ListItem{
            font-size: ${tokens.fontSize16};
        }

        .HeaderListItem{
            display: table-column;
            font-size: ${tokens.fontSize15};
            font-weight: ${tokens.fontWeightSemibold};
            padding: 0;
            padding-top:10px;
        }
        .HeaderListItem35{
            display: table-column;
            font-size: ${tokens.fontSize15};
            font-weight: ${tokens.fontWeightSemibold};
            padding: 0;
            padding-top:10px;
            #hdlist{
                padding-left:10px;
            }
    }
        

        .buttonsWrapper{
            display: block;
            margin: auto;
            
            .mainButton{
                text-align: center;
                display: table;
                margin: auto;
            }

            .secondaryButton{
                text-align: center;
                display: table;
                margin: auto;
                width: auto;
                margin-top: 20px;       
            }
        }
    }

    @media (max-width: ${tokens.bp800}) {
        .headerButtonsWrapper{
            padding-top: 30px;
        }
        padding-top: 50px;

        &:first-child{
            padding-top: 50px;
        }

        &.imgLeft, &.imgRight{
            display:block;
        }

        .freeTextMobile{
            font-size: ${tokens.fontSize24};
        }

        .HeaderListItem{
            display: none;

            &.mobile{
                display:block;
                font-weight: ${tokens.fontWeightBold};
                text-align: center;
                padding-bottom: 0;
                font-size: ${tokens.fontSize24};

                .mobileFreeInfo{
                    font-size: inherit;
                    font-weight: inherit;
                    color: ${tokens.orangeDeep};
                    text-transform: uppercase;
                }
            }
        }
    
        .HeaderListItem35{
            display: none;

            &.mobile{
                display:block;
                font-weight: ${tokens.fontWeightBold};
                text-align: center;
                padding-bottom: 0;
                font-size: ${tokens.fontSize24};

                .mobileFreeInfo{
                    font-size: inherit;
                    font-weight: inherit;
                    color: ${tokens.orangeDeep};
                    text-transform: uppercase;
                }
            }
        }

        .flexWrapper{
            display: block;
            max-width: 480px;
            padding:0px;
            .tableWrapper{
                margin: initial;
                display: block;
                .tableWrapperHeader{
                    padding: 10px;
                    margin-right:40px;
                    width: 100%;
                }
            }
        }

        .bgOrange, .bgBlue{
            margin:auto;
            display:block;
            margin-top: 20px;
            margin-bottom: 20px;
            width:100%;

            .rowImage{
                margin:auto;
                width:100%;

                &:before{
                    content: none;
                }
            }        
        }

        .bgOrange{
            display:none;

            &.mobile{
                display:block;
            }
        }

        .rowImage{
            max-width: 490px;
            margin: auto;
            width: 100%;
        }
    }  
`;

const HeaderMobile = (props) =>
{
    return(
        <Text className="HeaderListItem mobile" as="h3" color={tokens.textBlack} fontSize={28}>
            <Text className="mobileFreeInfo" as="span">{props.free && "Free"} </Text> {props.headerText} 
        </Text>
    )
}

const TextContent = (props, touchDevice) =>
{
    return(
        <div className="flexWrapper">
            <div className={`${props.imgLeft ? 'leftTableWrapper':'rightTableWrapper'}`}>
            <div className="tableWrapper">
                <Text className="HeaderListItem35" as="h3" color={tokens.textBlack} fontSize={28}>
                    {props.headerText} 
                    {props.free && <Text as="span" className="flagBackground">Free</Text>}
                </Text>
                {props.children}

                {touchDevice 
                    ?
                        <div className="buttonsWrapper">
                            {props.scrollTo && !formSended &&
                                <Link className="scrollLink" to={props.scrollTo} spy={true} smooth={true} offset={0} duration={500}>
                                    <Button as="div" className="mainButton" fontSize={18} padding="9px 35px" textTransform="uppercase">Download now</Button>
                                </Link>
                            }
                            {props.smallButtonLink && !formSended 
                                ? <Button className="secondaryButton" href={props.smallButtonLink} color={tokens.textInk} background={false}>Download now</Button>
                                : ''}
                        </div>  
                    :
                        <div className="buttonsWrapper">
                            {props.blueButtonLink && <Button className="mainButton" fontSize={18} padding="9px 35px" href={props.blueButtonLink}>Download now</Button>}
                            {props.smallButtonLink && <Button className="secondaryButton" href={props.smallButtonLink} color={tokens.textInk} background={false}>Download now</Button>}
                        </div>  
                }
                </div>
                
            </div>
        </div>
    )
}

const ContentRowItem = ({
    free = false,
    imgLeft = false,
    ...rest
}) => {
    const props = { free, imgLeft, ...rest };

    const [touchDevice, setTouchDevice] = useState(false);

    useEffect(() => {
        var parser = new UAParser();
        var result = parser.getResult();
        setTouchDevice(result.device.type === "mobile" || result.device.type === "tablet");
    }, [setTouchDevice]);

    if (props.imgLeft){
        return(
            <RowContent className="imgLeft" id={props.id} touchDevice={touchDevice}>
                {HeaderMobile(props)}
                <div className="bgBlue">
                    <ImageGQL className="rowImage" imageName={props.imageName} alt={props.headerText}></ImageGQL>
                </div>
                {TextContent(props, touchDevice)}
            </RowContent>
        )
    } else {
        return(
            <RowContent className="imgRight" id={props.id} touchDevice={touchDevice}>
                {HeaderMobile(props)}
                <div className="bgOrange mobile">
                    <ImageGQL className="rowImage" imageName={props.imageName} alt={props.headerText}></ImageGQL>
                </div>
                {TextContent(props, touchDevice)}
                <div className="bgOrange">
                    <ImageGQL className="rowImage" imageName={props.imageName} alt={props.headerText}></ImageGQL>
                </div>
            </RowContent>
        )
    }
}

ContentRowItem.propTypes = {
    imgLeft: PropTypes.bool,
    image: PropTypes.string,
    headerText: PropTypes.string,
    free: PropTypes.bool,
    blueButtonLink: PropTypes.string,
    smallButtonLink: PropTypes.string
};

export default ContentRowItem;