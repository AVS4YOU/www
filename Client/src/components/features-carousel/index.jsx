import React, {useState} from "react";
import Slider from "react-slick";
import classNames from "classnames";
import {SliderLeftArrow, SliderRightArrow} from "../../images/icons";

// A large slide for every feature and, under it, a row of small slides that switches it. The look
// comes from the page: `styles` is its SCSS module with a class for every block.
//   features                             [{id, title, desc, icon, img1x, img2x}]; title and desc are locale keys
//   smallSlidesToShow, smallResponsive   how many small slides are shown, and the same per width
const FeaturesCarousel = ({t, styles, features, smallSlidesToShow, smallResponsive}) => {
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
        <div className={styles.carouselWrapper}>
            <div className={styles.lgCarouselWrapper}>
                <Slider {...settingsLg}>
                    {
                        features.map(feature => (
                            <div key={feature.id} className={classNames(styles.lgCarouselItem, feature.title.toLowerCase().split(' ').join('-'))}>
                                <div className={styles.lgCarouselItemBox}>
                                    <img src={feature.img1x} srcSet={`${feature.img2x} 2x`} className={styles.lgCarouselItemImg}/>
                                    <div className={styles.lgCarouselItemCard}>
                                        {feature.icon}
                                        <h3 className={styles.lgCarouselItemTitle}>
                                            {t(feature.title)}
                                        </h3>
                                        <p className={styles.lgCarouselItemDesc}>
                                            {t(feature.desc)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </Slider>
                <div className={styles.lgCarouselControl}>
                    <span className={styles.lgCarouselControlCount}>{slideIndex}</span>
                    <p className={styles.lgCarouselControlDesc}>
                        {t("out of")} {features.length}
                    </p>
                </div>
            </div>
            <div className={styles.smCarouselWrapper}>
                <Slider {...settingsSm}>
                    {
                        features.map(feature => (
                            <div key={feature.id} className={styles.smCarouselItem}>
                                <div className={`${styles.smCarouselItemBox} box`}>
                                    {feature.icon}
                                    <h3 className={styles.smCarouselItemTitle}>
                                        {t(feature.title)}
                                    </h3>
                                </div>
                            </div>
                        ))
                    }
                </Slider>
            </div>
        </div>
    )
}

export default FeaturesCarousel;
