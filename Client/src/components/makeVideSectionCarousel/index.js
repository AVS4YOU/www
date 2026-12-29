import React, {useState} from "react";
import classNames from "classnames";
import Carousel from 'react-slick'
import {ChevronRight} from "../../images/video-editing/icons";

import Transitions from '../../images/video-editing/transitions.webp'
import Transformation from '../../images/video-editing/transformation.webp'
import TextGraphics from '../../images/video-editing/text-graphics.webp'
import VideoOverlay from '../../images/video-editing/video-overlay.webp'
import VideoStabilization from '../../images/video-editing/video-stabilization.webp'
import ChromaKey from '../../images/video-editing/chroma-key.webp'
import ColourCorrectionKey from '../../images/video-editing/colour-correction-key.webp'
import FreezeFrame from '../../images/video-editing/freeze-frame.webp'
import PlaybackSpeed from '../../images/video-editing/playback-speed.webp'

import TransitionsIcon from '../../images/video-editing/icons/transitions.webp'
import TransformationIcon from '../../images/video-editing/icons/transformation.webp'
import TextGraphicsIcon from '../../images/video-editing/icons/text-graphics-icon.webp'
import VideoOverlayIcon from '../../images/video-editing/icons/video-overlay-icon.webp'
import VideoStabilizationIcon from '../../images/video-editing/icons/video-stabilization-icon.webp'
import ChromaKeyIcon from '../../images/video-editing/icons/chroma-key-icon.webp'
import ColourCorrectionKeyIcon from '../../images/video-editing/icons/colour-correction-key-icon.webp'
import FreezeFrameIcon from '../../images/video-editing/icons/freeze.webp'
import PlaybackSpeedIcon from '../../images/video-editing/icons/playback-speed-icon.webp'
import styles from "./makeVideSectionCarousel.module.scss";

const data = [
    {
        image: Transitions,
        icon: TransitionsIcon,
        text: 'Transitions',
        desc: 'Add transitions to create visual effects between clips.'
    },
    {
        image: Transformation,
        icon: TransformationIcon,
        text: 'Transformation',
        desc: 'Rotation, shift, mirror or zoom. Reproduce the entire image or a part of it.'
    },
    {
        image: TextGraphics,
        icon: TextGraphicsIcon,
        text: 'Text & Graphics',
        desc: 'Add static and animated captions and shapes.',
    },
    {
        image: VideoOverlay,
        icon: VideoOverlayIcon,
        text: 'Video Overlay',
        desc: 'Make a picture in picture effect easily.'
    },
    {
        image: VideoStabilization,
        icon: VideoStabilizationIcon,
        text: 'Video Stabilization',
        desc: 'Fix shaky footages with video stabilization.',
    },
    {
        image: ChromaKey,
        icon: ChromaKeyIcon,
        text: 'Chroma Key',
        desc: 'Change your background with Chroma Key effect.',
    },
    {
        image: ColourCorrectionKey,
        icon: ColourCorrectionKeyIcon,
        text: 'Colour Correction Key',
        desc: 'Make adjustments automatically or apply one of the colour effect.',
    },
    {
        image: FreezeFrame,
        icon: FreezeFrameIcon,
        text: 'Freeze Frame',
        desc: 'Make a still shot from your video clip.',
    },
    {
        image: PlaybackSpeed,
        icon: PlaybackSpeedIcon,
        text: 'Playback Speed',
        desc: 'Correct too slow or too fast episodes speeding up or slowing down your clips.',
    },
]

// react-slick also gives the arrow currentSlide and slideCount, which are no attributes of a link
export const Arrow = ({ currentSlide, slideCount, className, ...rest }) => {
    return (
        <a className={classNames(styles.arrow, className)} {...rest}>
            <ChevronRight/>
        </a>
    )
}
export const MakeVideSectionCarousel = () => {
    const [slider1, setSlider1] = useState(null)
    const [slider2, setSlider2] = useState(null)
    const [sliderIndex, setSliderIndex] = useState(1)
    const settings1 = {
        className: 'visibleSlider slider1',
        slidesToShow: 1,
        slidesToScroll: 1,
        dots: false,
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
    }

    const settings2 = {
        className: 'visibleSlider slider2',
        dots: true,
        arrows: false,
        infinite: true,
        slidesToShow: 9,
        slidesToScroll: 1,
        asNavFor: slider1,
        swipeToSlide: true,
        focusOnSelect: true,
        speed: 100,
        ref: (slider) => {
            setSlider2(slider)
            return slider
        },
        beforeChange: (_, index) => setSliderIndex(index + 1),
        responsive: [
            {
                breakpoint: 1400,
                settings: {
                    slidesToShow: 8,
                }
            },
            {
                breakpoint: 1200,
                settings: {
                    slidesToShow: 7,
                }
            },
            {
                breakpoint: 1000,
                settings: {
                    slidesToShow: 6,
                }
            },
            {
                breakpoint: 800,
                settings: {
                    slidesToShow: 4,
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 400,
                settings: {
                    slidesToShow: 2,
                }
            }
        ]
    }

    return (
        <div className={styles.carousel}>
            <div className={styles.sliderWrapper}>
                <Carousel {...settings1}>
                    {
                        data.map(item => (
                            <div className={styles.item} key={item.text}>
                                <img className={styles.image} src={item.image}/>
                                <div className={styles.box}>
                                  <img src={item.icon} style={{width: "56px"}}></img>
                                    <h3 className={styles.title}>{item.text}</h3>
                                    <p className={styles.desc}>{item.desc}</p>
                                </div>
                            </div>
                        ))
                    }
                </Carousel>
                <div className={styles.index}>
                    <p className="carousel-index-bold">{sliderIndex}</p>
                    out of {data.length}
                </div>
            </div>
            <Carousel {...settings2}>
                {
                    data.map(item => (
                        <div key={item.text}>
                            <a className={styles.page}>
                            <img src={item.icon} style={{width: "56px"}}></img>
                                <p className={styles.pageText}>{item.text}</p>
                            </a>
                        </div>
                    ))
                }
            </Carousel>
        </div>
    )
}
