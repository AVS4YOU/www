import React from 'react';
import PropTypes from 'prop-types';
import styled, { css } from 'styled-components';
import ReviewsSlider from '../reviews-slider';
import { SHOW_GARTNER_REVIEWS } from '../gartner-snippet';
import { defaultReviews } from './reviews';
import Text from '../text';
import PageContentWrapper from '../page-content-wrapper';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Star from '../../images/main-page/icons/star.svg';
import RevPeople from '../../images/main-page/icons/reviews-people.png'
import { useTranslation } from "react-i18next";
import Quote from '../../images/common/review-carousel/quote-orange.svg'
import tokens from "../../styles/tokens";

// Written reviews: the slider on the left, the rating on the right
const reviewsStyle = css`
    display: flex;

    .carouselWrapper{
        width: 40%;
    }

    .container{
        width: 59%;
    }

    @media (max-width: ${tokens.bp1500}) {
        .carouselWrapper{
            width: 55%;
        }
    }
`;

// Gartner widgets: the rating above, the slider across the block between two quotation marks
const widgetsStyle = css`
    display: block;

    .carouselWrapper{
        width: 100%;
        position: relative;
    }

    .carouselBlock,
    .carouselBlockBottom {
        background-image: url(${Quote});
        background-repeat: no-repeat;
        background-size: 122px;
        width: 122px;
        height: 122px;
        position: absolute;
    }

    .carouselBlock {
        left: -20px;
        top: -40px;
    }

    .carouselBlockBottom {
        right: -20px;
        bottom: -30px;
        z-index: 0;
        transform: rotate(180deg);
    }

    .container{
        width: 100%;
        padding-bottom: 47px;
    }

    @media (max-width: ${tokens.bp1500}) {
        .carouselBlockBottom {
            bottom: 0px;
        }
    }

    @media (max-width: ${tokens.bpLaptop}) {
        .carouselBlockBottom {
            bottom: 30px;
        }
    }

    @media (max-width: ${tokens.bp1024}) {
        .carouselBlockBottom {
            bottom: 0px;
        }
    }

    @media (max-width: ${tokens.bp750}) {
        .carouselBlockBottom {
            display: none;
        }
    }
`;

const StyledScreen = styled.div`
    padding-top: 100px;
    padding-bottom: 100px;
    align-items: center;

    div{
        outline: none;
    }

    .carouselWrapper{
        display: inline-block;
    }

    .container{
        display: inline-block;
        box-sizing: border-box;
        padding: 0px 15px;
    }

    .orange{
        font-weight: ${tokens.fontWeightSemibold};
        color: ${tokens.orangeSoft};
    }

    .text{
        text-align: center;
    }

    .revPeople{
        margin: auto;
        display: block;
        padding-top: 10px;
    }

    .imgWrapper{
        height:16px;
        width:120px;
        margin:auto;
        display:grid;
        grid-template-columns: 1fr 1fr 1fr 1fr 1fr;
        padding-bottom: 20px;

        &>img {
            height:16px;
            width: 16px;
            margin: auto;
        }
    }

    ${props => props.widgets ? widgetsStyle : reviewsStyle}

    @media (max-width: ${tokens.bp1024}) {
        display: block;
        max-width: 600px;
        margin: auto;

        .carouselWrapper{
            display: block;
            width: 100%;
            margin: auto;
        }

        .container{
            display: block;
            width: 100%;
            margin-top: 70px;
        }
    }

    @media (max-width: ${tokens.bp750}) {

        padding-top: 50px;
        padding-bottom: 50px;

        .rewTextWrapper{
            display: block;
            padding: 0;
        }

        .quote{
            max-width: 150px;
            margin: auto;
            display: block;
        }
    }
`;

const ReviewsScreen = ({ className, reviews, widgets }) => {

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
            <StyledScreen widgets={widgets}>
                {widgets && rating}
                {/* The written reviews, or the Gartner widgets when their switch is on */}
                {(!widgets || SHOW_GARTNER_REVIEWS) && <div className="carouselWrapper">
                    {widgets && <div className="carouselBlock"></div>}
                    {widgets && <div className="carouselBlockBottom"></div>}
                    <ReviewsSlider reviews={reviews} widgets={widgets}/>
                </div>}
                {!widgets && rating}
            </StyledScreen>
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

ReviewsScreen.defaultProps = {
    reviews: defaultReviews,
};

export default ReviewsScreen;
