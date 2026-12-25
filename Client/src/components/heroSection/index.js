import React from "react";
import Text from "../text";
import {Checked } from '../../images/video-editing/icons'
import tokens from "../../styles/tokens";
import styles from "./heroSection.module.scss";

const data = [
    'Record video and capture screen',
    '300+ modern video effects',
    'User-friendly Timeline/Storyboard',
    'Super fast with GPU acceleration',
    'Trim, cut, crop, split, merge, rotate',
    'Export & publish online'
]

export const HeroSection = () => {
    return (
        <section className={`${styles.section} hero-section`}>
            <span className={`${styles.pic} hero-section__pic`}/>
            <span className={`${styles.gradient} hero-section__gradient`} />
            <div className={`${styles.container} hero-section__container`}>
                <div className={`${styles.box} hero-section__left-box`}>
                    <div className={styles.box}>
                        <Text
                            as="h1"
                            fontSize={64}
                            fontWeight={600}
                            lineHeight="normal"
                            color={tokens.textOnDark}
                            className="hero-section__title"
                        >
                            AVS Video Editor
                        </Text>
                        <Text
                            fontSize={24}
                            fontWeight={600}
                            lineHeight="normal"
                            color={tokens.textOnDark}
                            className="hero-section__desc"
                        >
                            Easy Video Software for Windows. Create compelling video content in a few clicks.
                        </Text>
                    </div>
                    <ul className={`${styles.list} hero-section__list`}>
                        {
                            data.map(label => (
                                <li className={styles.listItem} key={label}>
                                    <Checked />
                                    <Text
                                        fontSize={16}
                                        lineHeight="24px"
                                        fontWeight={400}
                                        color={tokens.textOnDark}
                                        className="hero-section__item-label"
                                    >
                                        {label}
                                    </Text>
                                </li>
                            ))
                        }
                    </ul>
                    <a id="download-now_video-editing" className={`${styles.button} hero-section__button`} href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">Download now</a>
                </div>
            </div>
        </section>
    )
}
