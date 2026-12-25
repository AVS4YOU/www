import React from "react";

import usage from "./usageSection.data";
import Link from "../../../components/link";
import styles from "./usageSection.module.scss";

export const UsageSection = ({t}) => {
    return (
        <section className={styles.usageSection}>
            <div className={styles.usageSectionContainer}>
                <h2 className={styles.usageSectionTitle}>{t('Video Cutter in Use')}</h2>
                <ul className={styles.usageSectionList}>
                    {
                        usage.map(item => (
                            <li className={styles.usageSectionItem} key={item.id}>
                                {item.illustration}
                                <h3 className={styles.usageSectionItemTitle}>{t(item.title)}</h3>
                                <p className={styles.usageSectionItemDesc}>{t(item.desc)}</p>
                            </li>
                        ))
                    }
                </ul>
                <a id="download-now2_avs-video-cutter" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe" className="download-link">
                    {t('Download now')}
                </a>
            </div>
        </section>
    )
}
