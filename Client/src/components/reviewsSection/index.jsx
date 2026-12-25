import React from "react";
import PropTypes from "prop-types";

// The carousel goes before the styles: the look of the section must win over the carousel's own
import ReviewsCarousel from "../reviewsCarousel";
import { SHOW_GARTNER_REVIEWS } from "../gartner-snippet";
import {
    ReviewsSectionCarouselWrapper,
    ReviewsSectionContainer,
    ReviewsSectionCount,
    ReviewsSectionHeading,
    ReviewsSectionStars,
    ReviewsSectionStyled,
    ReviewsSectionTitle,
    ReviewsSectionTitleBlock,
    ReviewsSectionTitleWrapper,
    ReviewsSectionUsers
} from "./reviewsSection.styled";
import {Star} from "../../images/video-editing/icons";
import users from "../../images/video-editing/users.png";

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
const ReviewsSection = ({t, look, heading, title}) => {
    const [before, accent, after] = title;

    const content = (
        <>
            {heading && <ReviewsSectionHeading>{t(heading)}</ReviewsSectionHeading>}
            <ReviewsSectionTitleWrapper look={look}>
                <ReviewsSectionStars>
                    <Star/>
                    <Star/>
                    <Star/>
                    <Star/>
                    <Star/>
                </ReviewsSectionStars>
                <ReviewsSectionTitle look={look}>
                    {t(before)}
                    <ReviewsSectionTitleBlock>{t(accent)}</ReviewsSectionTitleBlock>
                    {t(after)}
                </ReviewsSectionTitle>
            </ReviewsSectionTitleWrapper>
            <ReviewsSectionUsers look={look} src={users}/>
            <ReviewsSectionCount>
                <span>421937</span>
                {t("Reviews")}
            </ReviewsSectionCount>
            {SHOW_GARTNER_REVIEWS && <ReviewsSectionCarouselWrapper look={look}>
                <ReviewsCarousel settings={carouselSettings} framed/>
            </ReviewsSectionCarouselWrapper>}
        </>
    );

    return (
        <ReviewsSectionStyled look={look}>
            {look === "card" ? content : <ReviewsSectionContainer>{content}</ReviewsSectionContainer>}
        </ReviewsSectionStyled>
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

ReviewsSection.defaultProps = {
    title: ["Trusted by", "millions", "of creators worldwide"],
};

export default ReviewsSection;
