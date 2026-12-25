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
