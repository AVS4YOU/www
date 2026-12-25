import React from 'react';
import { Controller, Scene } from 'react-scrollmagic';
import { Link } from "react-scroll";
import ScrollUpIcon from '../../images/common/icons/scroll_up.svg';
import styles from "./scroll-up-button.module.scss";

const ScrollUpButton = (props) => (
    <div className={styles.wrapper}>
        <Controller>
            <Scene duration={0} classToggle="show" triggerHook="onEnter" triggerElement={(props.triggerId && '#', props.triggerId)} indicators={false}>
                {() => (
                    <div className={props.className}>
                        <Link spy={true} smooth={true} offset={0} duration={500} to="__next" className={props.ButtonClassName}>
                            <img src={ScrollUpIcon} alt=""></img>
                        </Link>
                    </div>
                )}
            </Scene>
        </Controller>
    </div>
);

export default ScrollUpButton;
