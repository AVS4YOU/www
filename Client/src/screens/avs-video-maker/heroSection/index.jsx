import React from "react";
import Link from 'next/link'

import logo from '../../../images/common/logo.svg'

import video2 from '../../../images/avs-video-maker/hero2.mp4'
import poster2 from '../../../images/avs-video-maker/hero2.webp'
import styles from "./heroSection.module.scss";

export const HeroSection = ({t}) => {

    return (
        <section className={styles.heroSection}>
            <div className={styles.heroSectionContainer}>
                <div className={styles.heroSectionContent}>
                    <h1 className={styles.heroSectionContentTitle}>
                        {t('AVS Video Editor')}
                    </h1>
                    <p className={styles.heroSectionContentSubtitle}>
                        {t('Create engaging content effortlessly with no editing experience.')}
                    </p>
                    <span className={styles.heroSectionContentLink}>
                        <a id="donwload_avs-video-maker" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">
                            <span>
                                {t('Download Video Maker')}
                            </span>
                            <span>
                                {t('Windows 11/10/8/7')}
                            </span>
                        </a>
                    </span>
                </div>
                <video className={styles.heroSectionVideo}  muted loop ref={(ref) => ref?.play()}>
                    <source src="http://d2nlctn12v279m.cloudfront.net/media/newsletters/december2023/main_1.mp4"/>
                </video>
                <video className={styles.heroSectionMobileVideo} muted loop ref={(ref) => ref?.play()} poster={poster2}>
                    <source src={video2}/>
                </video>
            </div>
            <span className={styles.heroSectionLinkWrapper}>
                <Link id="main_avs-video-maker" href="/" prefetch={false}>
                    <img src={logo}/>
                </Link>
            </span>
        </section>
    )
}
