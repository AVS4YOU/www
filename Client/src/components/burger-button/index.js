import React from 'react';
import classNames from "classnames";
import styles from "./burger-button.module.scss";

const BurgerButton = props => {
    return (
        <div className={classNames(styles.burgerButton, props.className)} onClick={props.func}>
            <span></span>
        </div>
    )
}

export default BurgerButton;
