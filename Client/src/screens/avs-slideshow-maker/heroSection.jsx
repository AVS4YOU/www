import React from "react";

import imgMain from '../../images/avs-slideshow-maker/section-img.webp'
import imgMain2x from '../../images/avs-slideshow-maker/section-img@2x.webp'
import img1 from '../../images/avs-slideshow-maker/section-img1.webp'
import img12x from '../../images/avs-slideshow-maker/section-img1@2x.webp'
import img2 from '../../images/avs-slideshow-maker/section-img2.webp'
import img22x from '../../images/avs-slideshow-maker/section-img2@2x.webp'
import img3 from '../../images/avs-slideshow-maker/section-img3.webp'
import img32x from '../../images/avs-slideshow-maker/section-img3@2x.webp'
import img4 from '../../images/avs-slideshow-maker/section-img4.webp'
import img42x from '../../images/avs-slideshow-maker/section-img4@2x.webp'
import styles from "./heroSection.module.scss";

export const HeroSection = ({t}) => {
    return (
        <section className={styles.heroSection}>
            <div className={styles.heroSectionContainer}>
                <div className={styles.heroSectionContent}>
                    <h1 className={styles.heroSectionTitle}>{t("AVS Slideshow Maker")}</h1>
                    <p className={styles.heroSectionSubtitle}>
                        {t("Easily turn your photos into amazing video slideshows with music")}
                    </p>
                    <a className={styles.heroSectionButton} href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe" id="download-now_avs-slideshow-maker">{t("Download now")}</a>
                </div>
                <div className={styles.heroSectionComposition}>
                    <img className="img-main" srcSet={`${imgMain2x} 2x`} src={imgMain}/>
                    <img className="img-main1 img" srcSet={`${img12x} 2x`} src={img1}/>
                    <img className="img-main2 img" srcSet={`${img22x} 2x`} src={img2}/>
                    <img className="img-main3 img" srcSet={`${img32x} 2x`} src={img3}/>
                    <img className="img-main4 img" srcSet={`${img42x} 2x`} src={img4}/>
                </div>
            </div>
        </section>
    )
}
