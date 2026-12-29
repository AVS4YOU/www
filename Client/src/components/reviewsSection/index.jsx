import React from "react";
import PropTypes from "prop-types";
import classNames from "classnames";

// The carousel goes before the style module (the last import): the look of the section must win over the carousel's own
import ReviewsCarousel from "../reviewsCarousel";
import { SHOW_GARTNER_REVIEWS } from "../gartner-snippet";
import {Star} from "../../images/video-editing/icons";
import users from "../../images/video-editing/users.webp";
import styles from "./reviewsSection.module.scss";

const carouselSettings = {
    arrows: false,
    slidesToShow: 4,
    responsive: [
        {
            breakpoint: 1400,
            settings: {
                slidesToShow: 3,
            }
        },
        {
            breakpoint: 1100,
            settings: {
                slidesToShow: 2,
            }
        },
        {
            breakpoint: 650,
            settings: {
                slidesToShow: 1,
            }
        }
    ]
}

// The review block of the landing pages: stars, a title, the number of reviews and the Gartner carousel
const ReviewsSection = ({t, look, heading, title = ["Trusted by", "millions", "of creators worldwide"]}) => {
    const [before, accent, after] = title;

    const content = (
        <>
            {heading && <p className={styles.heading}>{t(heading)}</p>}
            <div className={classNames(styles.titleWrapper, look !== "card" && styles.band)}>
                <div className={styles.stars}>
                    <Star/>
                    <Star/>
                    <Star/>
                    <Star/>
                    <Star/>
                </div>
                <h2 className={classNames(styles.title, styles[look])}>
                    {t(before)}
                    <span className={styles.accent}>{t(accent)}</span>
                    {t(after)}
                </h2>
            </div>
            <img className={classNames(styles.users, look !== "card" && styles.band)} src={users}/>
            <p className={styles.count}>
                <span>421937</span>
                {t("Reviews")}
            </p>
            {SHOW_GARTNER_REVIEWS && <div className={classNames(styles.carousel, styles[look])}>
                <ReviewsCarousel settings={carouselSettings} framed/>
            </div>}
        </>
    );

    return (
        <section className={classNames(styles.section, styles[look])}>
            {look === "card" ? content : <div className={styles.container}>{content}</div>}
        </section>
    )
}

ReviewsSection.propTypes = {
    t: PropTypes.func.isRequired,
    look: PropTypes.oneOf(["dark", "light", "card"]).isRequired,
    // a line above the stars, a locale key
    heading: PropTypes.string,
    // three locale keys: the text before the orange words, the orange words, the text after them
    title: PropTypes.arrayOf(PropTypes.string),
};

export default ReviewsSection;
