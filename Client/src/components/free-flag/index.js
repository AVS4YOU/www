import React from 'react';
import classNames from "classnames";
import Text from '../text';
import styles from "./free-flag.module.scss";

const FreeFlag = (props) => {
    return (
        <div className={classNames(styles.freeFlag, props.className)}>
            <div className='firstFlagPartWrapper'>
                <div className='flagContent'>
                    <Text as="span" >{props.children}</Text>
                </div>
                <div className='firstFlagPart'></div>
            </div>
            {!props.disableSecondPart && <div className='secondFlagPart'></div>}
        </div>
    )
}

export default FreeFlag;
