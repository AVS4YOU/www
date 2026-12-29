import React from "react";

import ReviewsCarousel from "../../components/reviewsCarousel";
import { SHOW_GARTNER_REVIEWS } from "../../components/gartner-snippet";
import {Star} from "../../images/video-editing/icons";
import users from "../../images/video-editing/users.webp";
import styles from "./reviewsSection.module.scss";

export const ReviewsSection = ({t}) => {
    const settings = {
        arrows: false,
        slidesToShow: 4,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 950,
                settings: {
                    slidesToShow: 2,
                    arrows: true,
                }
            },
            {
                breakpoint: 700,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    }

    return (
        <section className={styles.reviewsSection}>
            <div className={styles.reviewsSectionContainer}>
                <div className={styles.reviewsSectionStars}>
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                </div>
                <div className={styles.reviewsSectionBox}>
                    <h2 className={styles.reviewsSectionTitle}>{t("Why users love AVS4YOU")}</h2>
                    <img src={users} />
                    <p className={styles.reviewsSectionReviews}>421937 {t("Reviews")}</p>
                </div>
                {SHOW_GARTNER_REVIEWS && <div className={styles.reviewsSectionCarouselWrapper}>
                    <ReviewsCarousel settings={settings}/>
                </div>}
            </div>
        </section>
    )
}
