import React from "react";
import { FeaturesSectionCarousel } from './featuresSectionCarousel'
import styles from "./featuresSection.module.scss";

export const FeaturesSection = ({t}) => {
    return (
        <section className={styles.featuresSection}>
            <div className={styles.featuresSectionContainer}>
                <div className={styles.featuresSectionTitleWrapper}>
                    <h2 className={styles.featuresSectionTitle}>{t("Give a professional look to your slideshow")}</h2>
                    <p className={styles.featuresSectionDesc}>
                        {t("Add some flair to the footage with 3D captions, themed stickers, a rich library of effects and transitions.")}
                    </p>
                </div>
                <FeaturesSectionCarousel t={t} />
            </div>
        </section>
    )
}
