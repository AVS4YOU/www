import React, {useState} from "react";
import classNames from "classnames";

import Carousel from 'react-slick'

import Image2 from '../../images/video-editing/pic1.1.webp'
import Image1 from '../../images/video-editing/pic1.2.webp'
import Image3 from '../../images/video-editing/pic1.3.webp'
import {ChevronLeftDisabled, ChevronRight} from "../../images/video-editing/icons";
import styles from "./creatorsSectionCarousel.module.scss";

// react-slick also gives the arrow currentSlide and slideCount, which are no attributes of a link
const Arrow = ({ currentSlide, slideCount, className, ...rest }) => {
    return (
        <a className={classNames(styles.arrow, className)} {...rest}>
            <ChevronRight/>
            <ChevronLeftDisabled />
        </a>
    )
}

// react-slick gives every slide a style and a tabIndex; a slide of this component takes neither, so its
// picture stands in the track without a wrapper of its own, and React.Fragment is not asked to take them
const BareSlide = ({ children }) => <>{children}</>

const data = [
    {
        title: 'Home Video Editing',
        desc: 'Make videos for special occasions such as birthday parties, weddings, family holidays, trips, greeting cards and much more!',
        image: Image1,
    },
    {
        title: 'Business Video Editor',
        desc: 'Create business presentations, video ads for marketing, deliver branded videos and company’s virtual events to grab everyone’s attention. Video recording, editing and sharing - all in one place.',
        image: Image2,
    },
    {
        title: 'Teaching and Learning',
        desc: 'Make the learning process productive and engaging with demos, how-to videos and online courses.\n',
        image: Image3,
    },
]

export const CreatorsSectionCarousel = () => {
    const [slider1, setSlider1] = useState(null)
    const [slider2, setSlider2] = useState(null)
    const settings1 = {
        dots: true,
        className: 'visibleSlider slider1',
        arrows: true,
        infinite: true,
        nextArrow: (
            <Arrow/>
        ),
        prevArrow: (
            <Arrow/>
        ),
        asNavFor: slider2,
        ref: (slider) => {
            setSlider1(slider)
            return slider
        },
        responsive: [
            {
                breakpoint: 600,
                settings: {
                    arrows: false,
                }
            }
        ]
    }
    const settings2 = {
        className: 'visibleSlider slider2',
        dots: false,
        arrows: false,
        asNavFor: slider1,
        centerMode: true,
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerPadding: "33%",
        focusOnSelect: true,
        ref: (slider) => {
            setSlider2(slider)
            return slider
        },
        responsive: [
            {
                breakpoint: 800,
                settings: {
                    centerPadding: "25%",
                }
            },
            {
                breakpoint: 500,
                settings: {
                    centerPadding: "44px",
                }
            }
        ]

    }
    return (
        <div className={styles.carousel}>
            <Carousel {...settings1}>
                {
                    data.map(item => (
                        <div key={item.title}>
                            <h3 className={styles.itemTitle}>{item.title}</h3>
                            <p className={styles.itemDesc}>{item.desc}</p>
                        </div>
                    ))
                }
            </Carousel>
            <div className={styles.stage}>
                <Carousel {...settings2}>
                    {
                        data.map(item => (
                            <BareSlide key={item.title}>
                                <div className={styles.imageWrapper}>
                                    <img className={styles.image} src={item.image}/>
                                    <div className={`${styles.imageMask} creators-section__item-mask`}/>
                                </div>
                            </BareSlide>
                        ))
                    }
                </Carousel>
            </div>
        </div>
    )
}
