import React from "react";
import styles from "./getStartedSection.module.scss";

export const GetStartedSection = ({t}) => {
    return (
        <section className={styles.getStartedSection}>
            <div className={styles.getStartedSectionContainer}>
                <h2 className={styles.getStartedSectionTitle}>
                    {t('Ready to make your own video?')}
                </h2>
                <span className={styles.getStartedSectionLink}>
                    <a id="get-started_avs-video-maker" href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">
                        {t('Get started!')}
                    </a>
                </span>
            </div>
        </section>
    )
}
