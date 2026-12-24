import React, { useState, useEffect } from 'react';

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
import styles from "./header-row-item.module.scss";
const formSended = new Cookies().get("formSended");

// The same rules as _header-row-text.scss, for the styled block of the page avs-video-screen-recorder.
// Delete together with that block.
export const headerRowTextStyles = `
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
            <div className={`${styles.rowContent} imgLeft`} id={props.id}>
                {HeaderMobile(props)}
                <div className="bgBlue">
                    <ImageGQL className="rowImage" imageName={props.imageName} alt={props.headerText}></ImageGQL>
                </div>
                {TextContent(props, touchDevice)}
            </div>
        )
    } else {
        return(
            <div className={`${styles.rowContent} imgRight`} id={props.id}>
                {HeaderMobile(props)}
                <div className="bgOrange mobile">
                    <ImageGQL className="rowImage" imageName={props.imageName} alt={props.headerText}></ImageGQL>
                </div>
                {TextContent(props, touchDevice)}
                <div className="bgOrange">
                    <ImageGQL className="rowImage" imageName={props.imageName} alt={props.headerText}></ImageGQL>
                </div>
            </div>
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
