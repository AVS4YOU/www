import React from 'react';
import Text from '../text';
import CheckMarkIcon from '../../images/common/icons/check-mark-icon.svg';
import styles from "./info-popup-form.module.scss";

const InfoPopupForm = () => {
    return (
        <div className={styles.wrapper}>
            <img src={CheckMarkIcon} className="CheckMarkIcon" alt="Check Mark Icon"/>
            <Text as="h4">Your message has been successfully sent.</Text>
            <Text as="p">Thank you very much. We will contact you promptly.</Text>
        </div>
    )
}

export default InfoPopupForm;