import React from "react";
import Slider from "react-slick";
import PropTypes from "prop-types";

import {Quotes, SliderLeftArrow, SliderRightArrow} from "../../images/icons";
import GartnerSnippet from "../gartner-snippet";
import {
    ReviewsCarouselWrapper,
    ReviewsCarouselItem,
    ReviewsCarouselBox,
} from './reviewsCarousel.styled'

// The Gartner reviews that the landing pages show
const snippetIds = [
    "9901242b-7deb-4436-a45b-5c4977e06a95",
    "b5cb06f0-32c6-4ef7-9ce7-55e389d2c215",
    "1ab5d733-991a-4e00-a50f-c585d02a46d1",
    "9cb56b45-a3ec-44d2-bfd3-be3da69390d3",
]

const ReviewsCarouselArrow = (props) => {
    const {dir, ...otherProps} = props;

    if (dir === 'right') {
        return (
            <SliderRightArrow {...otherProps} isDisabled={props.className.includes('disabled')}/>
        )
    }

    return (
        <SliderLeftArrow {...otherProps} isDisabled={props.className.includes('disabled')}/>
    )
}

const ReviewsCarousel = (props) => {
    const {framed, settings = {}} = props;

    const sliderSettings = {
        dots: true,
        infinite: false,
        slidesToShow: 3,
        slidesToScroll: 1,
        nextArrow: <ReviewsCarouselArrow dir="right"/>,
        prevArrow: <ReviewsCarouselArrow dir="left"/>,
        ...settings,
    }

    return (
        <ReviewsCarouselWrapper className="carousel-wrapper">
            <Quotes className="quotes-left quotes"/>
            <ReviewsCarouselBox className="carousel-box">
                <Slider {...sliderSettings}>
                    {
                        snippetIds.map(snippetId => (
                            <ReviewsCarouselItem key={snippetId} className="carousel-item">
                                {framed
                                    ? <div className="slick-review">
                                        <GartnerSnippet
                                            snippetId={snippetId}
                                            frameBorder={0}
                                            style={{width: '100%', overflow: 'hidden'}}
                                            scrolling="no"
                                            height="100%"
                                        />
                                    </div>
                                    : <GartnerSnippet snippetId={snippetId} frameBorder={0} scrolling="no" height="100%"/>
                                }
                            </ReviewsCarouselItem>
                        ))
                    }
                </Slider>
            </ReviewsCarouselBox>
            <Quotes className="quotes-right quotes"/>
        </ReviewsCarouselWrapper>
    )
}

ReviewsCarousel.propTypes = {
    // puts every review into a "slick-review" box, which the block around the carousel styles
    framed: PropTypes.bool,
    settings: PropTypes.object,
}

export default ReviewsCarousel;
