import React, {useState} from "react";
import Slider from "react-slick";
import SliderArrow from "../slider-arrow";

// Two sliders that move together: a text slide for each program feature, and below it three
// pictures of every feature. The look comes from the page: `styled` is its powerSection.styled.js.
//   powers           [{id, title, desc, img: [{id, md, lg}, three of them]}]; title and desc are locale keys
//   imagesSettings   what the slider with the pictures has beside the common settings
//   imageClassName   class of a picture slide
//   children         shown under the pictures

const PowerSectionTexts = ({t, styled, powers, imagesSlider, setTextsSlider}) => {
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
        <styled.PowerSectionMiniCarouselWrapper>
            <Slider {...settings} ref={setTextsSlider}>
                {
                    powers.map(power => (
                        <styled.PowerSectionMiniCarouselItem key={power.id}>
                            <styled.PowerSectionMiniCarouselItemBox>
                                <styled.PowerSectionMiniCarouselItemTitle>{t(power.title)}</styled.PowerSectionMiniCarouselItemTitle>
                                <styled.PowerSectionMiniCarouselItemDesc>{t(power.desc)}</styled.PowerSectionMiniCarouselItemDesc>
                            </styled.PowerSectionMiniCarouselItemBox>
                        </styled.PowerSectionMiniCarouselItem>
                    ))
                }
            </Slider>
        </styled.PowerSectionMiniCarouselWrapper>
    )
}

const PowerSectionImages = ({styled, powers, textsSlider, setImagesSlider, imagesSettings, imageClassName}) => {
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
        <styled.PowerSectionLargeCarouselWrapper>
            <Slider className="imgCarousel" {...settings} ref={setImagesSlider}>
                {
                    powers.map((power) => power.img.map(img => (
                        <styled.PowerSectionLargeCarouselItem key={img.id} className={imageClassName}>
                            <styled.PowerSectionLargeCarouselItemImg src={img.md} srcSet={`${img.lg} 2x`}/>
                        </styled.PowerSectionLargeCarouselItem>
                    )))
                }
            </Slider>
        </styled.PowerSectionLargeCarouselWrapper>
    )
}

const PowerSection = ({t, styled, title, powers, imagesSettings, imageClassName, children}) => {
    const [textsSlider, setTextsSlider] = useState(null)
    const [imagesSlider, setImagesSlider] = useState(null)

    return (
        <styled.PowerSectionStyled>
            <styled.PowerSectionContainer>
                <styled.PowerSectionTitle>{title}</styled.PowerSectionTitle>
                <PowerSectionTexts t={t} styled={styled} powers={powers} imagesSlider={imagesSlider} setTextsSlider={setTextsSlider}/>
            </styled.PowerSectionContainer>
            <PowerSectionImages
                styled={styled}
                powers={powers}
                textsSlider={textsSlider}
                setImagesSlider={setImagesSlider}
                imagesSettings={imagesSettings}
                imageClassName={imageClassName}
            />
            {children}
        </styled.PowerSectionStyled>
    )
}

export default PowerSection;
