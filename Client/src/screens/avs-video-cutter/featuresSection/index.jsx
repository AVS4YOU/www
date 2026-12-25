import React, {useRef, useState} from "react";
import Carousel from "react-slick";
import cn from 'classnames'

import {
    SliderLeftArrow,
    SliderRightArrow
} from '../../../images/icons'
import features from "./featuresSection.data";
import styles from "./featuresSection.module.scss";

const FeaturesSectionCarousel = ({t}) => {
    const [currentSlide, setCurrentSlide] = useState(0)
    const [disabled, setDisabled] = useState({
        prev: true,
        next: false,
    })
    const [slider, setSlider] = useState(null)

    const onChange = (current) => {
        setDisabled({
            prev: current + 1 === 1,
            next: current + 1 === features.length
        })
        setCurrentSlide(current)
    }

    const onClick = (dir) => {
        if(dir === 'prev') {
            slider.slickGoTo(currentSlide - 1)
        }

        else {
            slider.slickGoTo(currentSlide + 1)
        }
    }

    const settings = {
        arrows: false,
        dots: false,
        infinite: false,
        slidesToShow: 1,
        slidesToScroll: 1,
        afterChange: onChange,
        ref: (slider) => setSlider(slider)
    }

    return (
        <div className={styles.featuresSectionCarouselWrapper}>
            <Carousel {...settings}>
                {
                    features.map(feature => (
                        <div key={feature.id}>
                            <div className={styles.featuresSectionCarouselItemBox}>
                                <div className={styles.featuresSectionCarouselItemCard}>
                                    <h3 className={styles.featuresSectionCarouselItemCardTitle}>
                                        {t(feature.title)}
                                    </h3>
                                    <p className={styles.featuresSectionCarouselItemCardDesc}>
                                        {t(feature.desc)}
                                    </p>
                                </div>
                                <img className={styles.featuresSectionCarouselItemImg}
                                    src={feature.img.img1x}
                                    srcSet={`${feature.img.img2x} 2x`}
                                />
                            </div>
                        </div>
                    ))
                }
            </Carousel>
            <div className={styles.featuresSectionCarouselControl}>
                <button className={styles.featuresSectionCarouselControlButton}
                    disabled={disabled.prev}
                    onClick={() => onClick('prev')}
                >
                    <SliderLeftArrow isDisabled={disabled.prev}/>
                </button>
                <div className={styles.featuresSectionCarouselControlBox}>
                    <span className={styles.featuresSectionCarouselControlCurrent}>{currentSlide + 1}</span>
                    {t('out of')}
                    <span>{features.length}</span>
                </div>
                <button className={styles.featuresSectionCarouselControlButton}
                    disabled={disabled.next}
                    onClick={() => onClick('next')}
                >
                    <SliderRightArrow isDisabled={disabled.next}/>
                </button>
            </div>
        </div>
    )
}

export const FeaturesSection = ({t}) => {
    return (
        <section className={styles.featuresSection}>
            <div className={styles.featuresSectionContainer}>
                <h2 className={styles.featuresSectionTitle}>{t('Video Cutting Features')}</h2>
                <FeaturesSectionCarousel t={t}/>
            </div>
        </section>
    )
}
