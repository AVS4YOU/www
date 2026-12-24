import React from "react";

import { MakeYourVideoSectionCarousel } from './makeYourVideoSectionCarousel'
import styles from "./makeYourVideoSection.module.scss";

export const MakeYourVideoSection = ({t}) => {
    return (
        <section className={styles.makeYourVideoSection}>
            <div className={styles.makeYourVideoSectionContainer}>
                <div className={styles.makeYourVideoSectionTitleWrapper}>
                    <h2 className={styles.makeYourVideoSectionTitle}>{t("Make Your Videos Shine")}</h2>
                    <p className={styles.makeYourVideoSectionDesc}>
                        {t("An amazing collection of powerful tools you need")}
                    </p>
                </div>
                <MakeYourVideoSectionCarousel t={t} />
            </div>
        </section>
    )
}
