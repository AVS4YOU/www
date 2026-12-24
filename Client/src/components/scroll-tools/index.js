import React from 'react';
import { Controller, Scene } from 'react-scrollmagic';
import styles from "./scroll-tools.module.scss";

class ScrollTools extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
        };
    }

    render() {
        return (
            <div className={styles.wrapper}>           
                <div className="scrollWrapper">

                    {this.props.children}
                    <div className="rightSide">
                    <Controller>
                        <Scene classToggle="pinned" triggerElement="#trigger">
                            <div className="imagesContainer">
                                <div className="scrolledImages videoEditor"/>
                                <div className="scrolledImages videoConverter"/>
                                <div className="scrolledImages videoRemaker"/>
                                <div className="scrolledImages audioConverter"/>
                                <div className="scrolledImages audioEditor"/>
                            </div>
                        </Scene>
                        <Scene classToggle={['.videoEditor', 'fadeOut']} triggerElement="#trigger1">
                            <div></div>
                        </Scene>
                        <Scene classToggle={['.videoConverter', 'fadeOut']} triggerElement="#trigger2">
                            <div></div>
                        </Scene>
                        <Scene classToggle={['.videoRemaker', 'fadeOut']} triggerElement="#trigger3">
                            <div></div>
                        </Scene>
                        <Scene classToggle={['.audioConverter', 'fadeOut']} triggerElement="#trigger4">
                            <div></div>
                        </Scene>
                        <Scene classToggle={['.imagesContainer', 'endScroll']} triggerElement="#trigger5">
                            <div></div>
                        </Scene>
                    </Controller>
                    </div>
                </div>
            </div>
        );
    }
}

export default ScrollTools