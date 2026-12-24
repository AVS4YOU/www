import React from 'react';
import classNames from "classnames";

import Text from '../text';
import tokens from "../../styles/tokens";
import styles from "./info-popup.module.scss";

const InfoPopup = (props) =>{
    return(
        <div className={classNames(styles.wrapper, props.InfoPopupHidden && styles.hidden)}>
            <div onClick={props.closePopupFunction} className="background" aria-hidden="true"></div>
            <div onClick={undefined} className="infoPopup" aria-hidden="true">
                <div onClick={props.closePopupFunction} className="closeButton" aria-hidden="true"></div>
                <Text 
                    color={tokens.textBlack}
                    fontSize={20}
                    align="center"
                    fontWeight={600}
                    className="popupHeader"
                >
                    Please check your inbox
                </Text>
                <Text
                    color="#707070"
                    fontSize={18}
                    align="center"
                    fontWeight={500}
                >
                    A letter with $5 coupon code was sent to you by mail
                </Text>
            </div>
        </div>
    )
}

export default InfoPopup;