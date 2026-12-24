import React from "react";

import videoHeaderBG from "../../../images/avs-video-editor-imovie/video-header-imovie.mp4"
import styles from "./heroSection.module.scss";

export const HeroSection = ({t}) => {
    return (
        <section className={styles.heroSection}>
            <video  muted loop ref={(ref) => ref?.play()} style={{position: "absolute"}}>
            <source src={videoHeaderBG} />
                Your browser does not support HTML5 video.
            </video>
            <div className={styles.heroSectionContainer}>
                <h1 className={styles.heroSectionTitle}>
                    <span>{t('Need an app')}</span> like iMovie for Windows?
                </h1>
                <p className={styles.heroSectionDesc}>
                    {t(`Use AVS Video Editor! It is all-in-one video recorder, 
                    video editor and slideshow maker. Create breathtaking movies with text, music and effects without expertise.`)}
                </p>
                <a className={styles.heroSectionLink} id="download_avs-video-editor-imovie" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">
                    {t('Download AVS Video Editor')}
                    <span>{t('Windows 11/10/8/7')}</span>
                </a>
            </div>
        </section>
    )
}
