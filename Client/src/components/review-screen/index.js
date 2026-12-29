import React from 'react';
import PropTypes from 'prop-types';
import classNames from "classnames";

import ReviewsSlider from '../reviews-slider';
import { SHOW_GARTNER_REVIEWS } from '../gartner-snippet';
import { defaultReviews } from './reviews';
import Text from '../text';
import PageContentWrapper from '../page-content-wrapper';
import Star from '../../images/main-page/icons/star.svg';
import RevPeople from '../../images/main-page/icons/reviews-people.webp'
import { useTranslation } from "react-i18next";
import tokens from "../../styles/tokens";
import styles from "./review-screen.module.scss";

// Written reviews: the slider on the left, the rating on the right

// Gartner widgets: the rating above, the slider across the block between two quotation marks

const ReviewsScreen = ({ className, reviews = defaultReviews, widgets }) => {

    const { t } = useTranslation('common');

    const rating =
        <div className="container">
            <div className="imgWrapper">
                <img src={Star} alt="star"/>
                <img src={Star} alt="star"/>
                <img src={Star} alt="star"/>
                <img src={Star} alt="star"/>
                <img src={Star} alt="star"/>
            </div>
            <Text className="text" fontSize={20} fontWeight={600}>{t("Over")} <b className="orange">{t("20 000 000")}</b> {t("of satisfied clients!")}</Text>
            <img className="revPeople" src={RevPeople} alt="People"/>
            <Text className="text" color={tokens.textReviews} fontSize={18}>659133 {t("Reviews")}</Text>
        </div>;

    return(
        <PageContentWrapper className={className}>
            <div className={classNames(styles.screen, widgets ? styles.widgets : styles.reviews)}>
                {widgets && rating}
                {/* The written reviews, or the Gartner widgets when their switch is on */}
                {(!widgets || SHOW_GARTNER_REVIEWS) && <div className="carouselWrapper">
                    {widgets && <div className="carouselBlock"></div>}
                    {widgets && <div className="carouselBlockBottom"></div>}
                    <ReviewsSlider reviews={reviews} widgets={widgets}/>
                </div>}
                {!widgets && rating}
            </div>
        </PageContentWrapper>
    )
}

ReviewsScreen.propTypes = {
    className: PropTypes.string,
    // the written reviews: { name, avatar, text }, where text is a locale key
    reviews: PropTypes.array,
    // Gartner widgets instead of the written reviews
    widgets: PropTypes.bool,
};

export default ReviewsScreen;
