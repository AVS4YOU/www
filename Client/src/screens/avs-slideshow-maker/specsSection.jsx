import React from "react";

import {Standard, Device, Disc, Screen} from '../../images/video-editing/icons'
import styles from "./specsSection.module.scss";

const specs = [
    {
        id: 1,
        title: "Standard/HDV video file",
        desc: "MP4, AVI, DVD, MOV, MPEG, WMV, MKV, M2TS, etc.",
        icon: <Standard/>
    },
    {
        id: 2,
        title: "Save to Disc",
        desc: "Apple iPhone, iPad, Samsung, Sony PSP, BlackBerry",
        icon: <Device/>
    },
    {
        id: 3,
        title: "Save to Disc",
        desc: "Create a DVD-video or Blu-ray disc with a menu",
        icon: <Disc/>
    },
    {
        id: 4,
        title: "Save for Web",
        desc: "Upload to YouTube, Facebook, Telly, Dropbox",
        icon: <Screen/>
    },
]

export const SpecsSection = ({t}) => {
    return (
        <section className={styles.specsSection}>
            <div className={styles.specsSectionContainer}>
                <div className={styles.specsSectionTitleWrapper}>
                    <h2 className={styles.specsSectionTitle}>{t("Share your story the way you like")}</h2>
                    <p className={styles.specsSectionDesc}>
                        {t(`Save the ready video project onto your computer hard disk drive, upload it to modern gadgets, share online on popular web hostings or replenish your video collection with a new DVD/Blu-ray disc.`)}
                    </p>
                </div>
                <ul className={styles.specsSectionList}>
                    {
                        specs.map(spec => (
                            <li className={styles.specsSectionItem} key={spec.id}>
                                {spec.icon}
                                <div className={styles.specsSectionItemBox}>
                                    <h3 className={styles.specsSectionItemTitle}>{t(spec.title)}</h3>
                                    <p className={styles.specsSectionItemDesc}>{t(spec.desc)}</p>
                                </div>
                            </li>
                        ))
                    }
                </ul>
                <a className={styles.specsSectionLink} id="specs-section-try_avs-slideshow-maker" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">{t("Try AVS Slideshow Maker")}</a>
            </div>
        </section>
    )
}
