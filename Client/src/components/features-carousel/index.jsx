import React, {useState} from "react";
import Slider from "react-slick";
import {SliderLeftArrow, SliderRightArrow} from "../../images/icons";

// A large slide for every feature and, under it, a row of small slides that switches it. The look
// comes from the page: `styled` is the module with its styled blocks.
//   features                             [{id, title, desc, icon, img1x, img2x}]; title and desc are locale keys
//   smallSlidesToShow, smallResponsive   how many small slides are shown, and the same per width
const FeaturesCarousel = ({t, styled, features, smallSlidesToShow, smallResponsive}) => {
    const [sliderLg, setSliderLg] = useState(null)
    const [sliderSm, setSliderSm] = useState(null)
    const [slideIndex, setSlideIndex] = useState(1)

    const settingsLg = {
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
        arrows: false,
        asNavFor: sliderSm,
        nextArrow: <SliderRightArrow/>,
        prevArrow: <SliderLeftArrow/>,
        beforeChange: (curr, next) => setSlideIndex(next + 1),
        ref: (slider) => {
            setSliderLg(slider)
            return slider
        },
        responsive: [
            {
                breakpoint: 800,
                settings: {
                    arrows: true,
                }
            }
        ]
    }

    const settingsSm = {
        slidesToShow: smallSlidesToShow,
        slidesToScroll: 1,
        dots: true,
        arrows: false,
        swipeToSlide: true,
        focusOnSelect: true,
        asNavFor: sliderLg,
        ref: (slider) => {
            setSliderSm(slider)
            return slider
        },
        responsive: smallResponsive,
    }

    return (
        <styled.CarouselWrapper>
            <styled.LgCarouselWrapper>
                <Slider {...settingsLg}>
                    {
                        features.map(feature => (
                            <styled.LgCarouselItem key={feature.id} className={feature.title.toLowerCase().split(' ').join('-')}>
                                <styled.LgCarouselItemBox>
                                    <styled.LgCarouselItemImg src={feature.img1x} srcSet={`${feature.img2x} 2x`} />
                                    <styled.LgCarouselItemCard>
                                        {feature.icon}
                                        <styled.LgCarouselItemTitle>
                                            {t(feature.title)}
                                        </styled.LgCarouselItemTitle>
                                        <styled.LgCarouselItemDesc>
                                            {t(feature.desc)}
                                        </styled.LgCarouselItemDesc>
                                    </styled.LgCarouselItemCard>
                                </styled.LgCarouselItemBox>
                            </styled.LgCarouselItem>
                        ))
                    }
                </Slider>
                <styled.LgCarouselControl>
                    <styled.LgCarouselControlCount>{slideIndex}</styled.LgCarouselControlCount>
                    <styled.LgCarouselControlDesc>
                        {t("out of")} {features.length}
                    </styled.LgCarouselControlDesc>
                </styled.LgCarouselControl>
            </styled.LgCarouselWrapper>
            <styled.SmCarouselWrapper>
                <Slider {...settingsSm}>
                    {
                        features.map(feature => (
                            <styled.SmCarouselItem key={feature.id}>
                                <styled.SmCarouselItemBox className="box">
                                    {feature.icon}
                                    <styled.SmCarouselItemTitle>
                                        {t(feature.title)}
                                    </styled.SmCarouselItemTitle>
                                </styled.SmCarouselItemBox>
                            </styled.SmCarouselItem>
                        ))
                    }
                </Slider>
            </styled.SmCarouselWrapper>
        </styled.CarouselWrapper>
    )
}

export default FeaturesCarousel;
