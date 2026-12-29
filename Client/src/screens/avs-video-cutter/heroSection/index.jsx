import React from "react";

import mainPic from '../../../images/avs-video-cutter/hero-section-main.webp'
import mainPic2x from '../../../images/avs-video-cutter/hero-section-main@2x.webp'
import Link from "../../../components/link";
import {Checked} from "../../../images/video-editing/icons";
import feats from "./heroSection.data";
import styles from "./heroSection.module.scss";

export const HeroSection = ({t}) => {
    return (
        <section className={styles.heroSection}>
            <div className={styles.heroSectionContainer}>
                <div className={styles.heroSectionContent}>
                    <div className={styles.heroSectionBox}>
                        <h1 className={styles.heroSectionTitle}>{t('AVS Video Editor')}</h1>
                        <p className={styles.heroSectionDesc}>
                            {t(`Easy Video Cutter and Merger for Windows. 
                            Cut, trim, crop, split, merge you video files with zero quality loss!`)}
                        </p>
                    </div>
                    <ul className={styles.heroSectionList}>
                        {
                            feats.map(feat => (
                                <li className={styles.heroSectionItem} key={feat.id}>
                                    <Checked />
                                    {t(feat.title)}
                                </li>
                            ))
                        }
                    </ul>
                    <a id="download-now1_avs-video-cutter" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe" className="main-link">
                        {t('Download now')}
                    </a>
                </div>
                <img className={styles.heroSectionMainImg} src={mainPic} srcSet={`${mainPic2x} 2x`}/>
            </div>
        </section>
    )
}
