import React, {useState} from "react";
import Slider from "react-slick";
import classNames from "classnames";
import SliderArrow from "../slider-arrow";

// Two sliders that move together: a text slide for each program feature, and below it three
// pictures of every feature. The look comes from the page: `styles` is its powerSection.module.scss.
//   powers           [{id, title, desc, img: [{id, md, lg}, three of them]}]; title and desc are locale keys
//   imagesSettings   what the slider with the pictures has beside the common settings
//   imageClassName   class of a picture slide
//   children         shown under the pictures

const PowerSectionTexts = ({t, styles, powers, imagesSlider, setTextsSlider}) => {
    const settings = {
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: true,
        dots: true,
        nextArrow: <SliderArrow dir="right"/>,
        prevArrow: <SliderArrow dir="left"/>,
        // the middle one of the three pictures
        beforeChange: (current, next) => imagesSlider.slickGoTo(next * 3 + 1),
        responsive: [
            {
                breakpoint: 600,
                settings: {
                    arrows: false
                }
            }
        ]
    }

    return (
        <div className={styles.powerSectionMiniCarouselWrapper}>
            <Slider {...settings} ref={setTextsSlider}>
                {
                    powers.map(power => (
                        <div key={power.id}>
                            <div className={styles.powerSectionMiniCarouselItemBox}>
                                <h3 className={styles.powerSectionMiniCarouselItemTitle}>{t(power.title)}</h3>
                                <p className={styles.powerSectionMiniCarouselItemDesc}>{t(power.desc)}</p>
                            </div>
                        </div>
                    ))
                }
            </Slider>
        </div>
    )
}

const PowerSectionImages = ({styles, powers, textsSlider, setImagesSlider, imagesSettings, imageClassName}) => {
    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        initialSlide: 1,
        centerMode: true,
        beforeChange: (current, next) => textsSlider.slickGoTo(Math.floor(next / 3)),
        ...imagesSettings,
    }

    return (
        <div className={styles.powerSectionLargeCarouselWrapper}>
            <Slider className="imgCarousel" {...settings} ref={setImagesSlider}>
                {
                    powers.map((power) => power.img.map(img => (
                        <div key={img.id} className={classNames(styles.powerSectionLargeCarouselItem, imageClassName)}>
                            <img src={img.md} srcSet={`${img.lg} 2x`} className={styles.powerSectionLargeCarouselItemImg}/>
                        </div>
                    )))
                }
            </Slider>
        </div>
    )
}

const PowerSection = ({t, styles, title, powers, imagesSettings, imageClassName, children}) => {
    const [textsSlider, setTextsSlider] = useState(null)
    const [imagesSlider, setImagesSlider] = useState(null)

    return (
        <section className={styles.powerSection}>
            <div className={styles.powerSectionContainer}>
                <h2 className={styles.powerSectionTitle}>{title}</h2>
                <PowerSectionTexts t={t} styles={styles} powers={powers} imagesSlider={imagesSlider} setTextsSlider={setTextsSlider}/>
            </div>
            <PowerSectionImages
                styles={styles}
                powers={powers}
                textsSlider={textsSlider}
                setImagesSlider={setImagesSlider}
                imagesSettings={imagesSettings}
                imageClassName={imageClassName}
            />
            {children}
        </section>
    )
}

export default PowerSection;
