import React from "react";

import features from "./featuresSection.data";
import styles from "./featuresSection.module.scss";

export const FeaturesSection = ({t}) => {
    return (
        <section className={styles.featuresSection}>
            <div className={styles.featuresSectionContainer}>
                <h2 className={styles.featuresSectionTitle}>
                    {t('Why')} <span className={styles.featuresSectionTitleElement}>{t('AVS Video Editor')}</span> is a good alternative to iMovie for PC?
                </h2>
                <ul className={styles.featuresSectionList}>
                    {
                        features.map(feature => (
                            <li className={styles.featuresSectionItem} key={feature.id}>
                                <div className={`${styles.featuresSectionItemCard} card`}>
                                    <h3 className={styles.featuresSectionItemTitle}>
                                        {t(feature.title)}
                                    </h3>
                                    <p className={styles.featuresSectionItemDesc}>
                                        {feature.desc}
                                    </p>
                                </div>
                                <img className={styles.featuresSectionItemImg} src={feature.img.img1x} srcSet={`${feature.img.img2x} 2x`} height='400' />
                            </li>
                        ))
                    }
                </ul>
            </div>
        </section>
    )
}
