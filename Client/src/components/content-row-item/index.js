import React, { useState, useEffect } from 'react';
import classNames from "classnames";

import Text from '../text';
import { Link } from "react-scroll";
import Button from '../button';
import ImageGQL from '../image-gql';
import PropTypes from "prop-types";
import bgBlue from '../../images/main-page/back_picture_blue.svg';
import bgOrange from '../../images/main-page/back_picture_orange.svg';
import UAParser from 'ua-parser-js';
import Cookies from 'universal-cookie';
import LinkProducts from '../link';
import { useTranslation } from 'react-i18next';
import FreeFlag from '../../components/free-flag';
import tokens from "../../styles/tokens";
import styles from "./content-row-item.module.scss";

const formSended = new Cookies().get("formSended");

const HeaderMobile = (props) =>
{
    const { t } = useTranslation('common');
    return(
        <Text className="HeaderListItem mobile" as="h3" color={tokens.textBlack} fontSize={28}>
            <div className="HeaderListItem-wrapper mobile">
                {props.newText && <Text className="newText mobile" fontSize={18}>{props.newText}</Text>}
                {props.aiPluginText && <Text className="aiPluginText mobile" fontSize={18}>{props.aiPluginText}</Text>}
            </div>
            <Text className="mobileFreeInfo" as="span">{props.free && t("Free") + " "}</Text> {props.headerText} 
        </Text>
    )
}

const TextContent = (props, touchDevice) =>
{
    const { t } = useTranslation('common');
    return(
        <div className="flexWrapper">
            <div className="tableWrapper">
                {(props.newText || props.aiPluginText) && (
                    <div className="HeaderListItem-wrapper">
                        {props.newText && <Text className="newText" fontSize={18}>{props.newText}</Text>}
                        {props.aiPluginText && <Text className="aiPluginText" fontSize={18}>{props.aiPluginText}</Text>}
                    </div>
                )}
                <Text className="HeaderListItem" as={props.asType} color={tokens.textBlack} fontSize={28}>
                    {props.headerText}
                    {props.free && <FreeFlag>{t("Free")}</FreeFlag>}
                </Text>
                <div className="firstBlockContent">
                    {props.children}
                </div>

                {props.secondHeaderText && (
                    <div className="secondBlockWrapper">
                        <Text className="HeaderListItem" as={props.secondAsType || props.asType} color={tokens.textBlack} fontSize={28}>
                            {props.secondHeaderText}
                        </Text>
                        <div className="secondBlockContent">
                            {props.secondBlockContent}
                        </div>
                    </div>
                )}

                {touchDevice 
                    ?
                        <div className="buttonsWrapper">
                            {props.scrollTo && !formSended &&
                                <Link className="scrollLink" to={props.scrollTo} spy={true} smooth={true} offset={0} duration={500}>
                                    <Button as="div" className="mainButton" fontSize={18} padding="9px 35px" textTransform="uppercase">{t("GET $5 COUPON CODE")}</Button>
                                </Link>
                            }
                            {/*props.smallButtonLink && !formSended 
                                ? 
                                <Button className="secondaryButton" color="#333333" background={false}><LinkProducts to={props.smallButtonLink}>{t("Learn more")}</LinkProducts></Button>
                                : <Button className="secondaryButton mobileSended" color="#333333" background={false}><LinkProducts to={props.smallButtonLink}>{t("Learn more")}</LinkProducts></Button>
                            */}
                            {props.buyButtonLink && <Button id={props.buyButtonLinkId} className="mainButton" fontSize={16} padding="11px 72px" href={props.buyButtonLink}>Buy now</Button>}
                            {props.getButtonLink && <Button id={props.getButtonLinkId} className="mainButton" fontSize={12} padding="14px 72px" href={props.getButtonLink}>Get It Now</Button>}
                        </div>
                    :
                        <div className="buttonsWrapper">
                            {props.blueButtonLink && <Button id={props.blueButtonLinkId} className="mainButton" fontSize={18} padding="9px 35px" href={props.blueButtonLink}>{t("Download now")}</Button>}
                            {props.buyButtonLink && <Button id={props.buyButtonLinkId} className="mainButton" fontSize={18} padding="13px 44px" href={props.buyButtonLink}>Buy now</Button>}
                            {props.getButtonLink && <Button id={props.getButtonLinkId} className="mainButton" fontSize={18} padding="18px 72px" href={props.getButtonLink}>Get It Now</Button>}
                            {props.translateButtonLink && <Button id={props.translateButtonLinkId} className="mainButton" fontSize={18} padding="9px 35px" href={props.translateButtonLink}>Download now</Button>}
                            {props.smallButtonLink && <Button as="div" id={props.smallButtonLinkId} className="secondaryButton" color={tokens.textInk} background={false}><LinkProducts to={props.smallButtonLink}>{t("Learn more")}</LinkProducts></Button>}
                        </div>  
                }
  
                
            </div>
        </div>
    )
}

const ContentRowItem = ({
    free = false,
    asType = "h3",
    imgLeft = false,
    showFirstBlockBullets = true,
    showSecondBlockBullets = true,
    ...rest
}) => {
    const props = { free, asType, imgLeft, showFirstBlockBullets, showSecondBlockBullets, ...rest };

    const [touchDevice, setTouchDevice] = useState(false);

    useEffect(() => {
        var parser = new UAParser();
        var result = parser.getResult();
        setTouchDevice(result.device.type === "mobile" || result.device.type === "tablet");
    }, [setTouchDevice]);

    const classes = [
        !props.disableBG && styles.framed,
        props.showFirstBlockBullets && styles.firstBullets,
        props.showSecondBlockBullets && styles.secondBullets,
    ];

    if (props.imgLeft){
        return(
            <div className={classNames(styles.rowContent, "imgLeft", classes)} id={props.id}>
                {HeaderMobile(props)}
                <div className="bgBlue">
                    <ImageGQL className="rowImage" imageName={props.imageName} alt={props.headerText}></ImageGQL>
                </div>
                {TextContent(props, touchDevice)}
            </div>
        )
    } else {
        return(
            <div className={classNames(styles.rowContent, "imgRight", classes)} id={props.id}>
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
    newText: PropTypes.string,
    aiPluginText: PropTypes.string,
    imgLeft: PropTypes.bool,
    image: PropTypes.string,
    headerText: PropTypes.string,
    free: PropTypes.bool,
    blueButtonLink: PropTypes.string,
    buyButtonLink: PropTypes.string,
    getButtonLink: PropTypes.string,
    translateButtonLink: PropTypes.string,
    smallButtonLink: PropTypes.string,
    showFirstBlockBullets: PropTypes.bool,
    showSecondBlockBullets: PropTypes.bool,
    secondHeaderText: PropTypes.string,
    secondBlockContent: PropTypes.node,
    secondAsType: PropTypes.string
};

export default ContentRowItem;
