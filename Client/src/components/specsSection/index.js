import React from "react";
import classNames from "classnames";
import Text from "../text";
import {ChevronRight, Device, Disc, Screen, Standard} from "../../images/video-editing/icons";
import {SectionTitle} from "../sectionTitle";
import Carousel from 'react-slick'
import styles from "./specsSection.module.scss";

// react-slick also gives the arrow currentSlide and slideCount, which are no attributes of a link
const Arrow = ({ currentSlide, slideCount, className, ...rest }) => {
    return (
        <a className={classNames(styles.arrow, className)} {...rest}>
            <ChevronRight />
        </a>
    )
}

export const SpecsSection = () => {
    const settings = {
        dots: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        className: 'visibleSlider',
        nextArrow: (
            <Arrow />
        ),
        prevArrow: (
            <Arrow />
        ),
        responsive: [
            {
                breakpoint: 1400,
                settings: {
                    slidesToShow: 3,
                }
            },
            {
                breakpoint: 1000,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 720,
                settings: {
                    slidesToShow: 1,
                }
            },
        ]
    }
    return (
        <div className={styles.section}>
            <div className={styles.container}>
                <SectionTitle
                    title="Share your story the way you like"
                    desc="Save the ready video project onto your computer hard disk drive, upload it to modern gadgets, share
                    online on popular web hostings or replenish your video collection with a new DVD/Blu-ray disc."
                />
                <Carousel {...settings}>
                    <div className={styles.itemWrapper}>
                        <div className={styles.item}>
                            <Standard style={{flexShrink: 0}}/>
                            <Text className={styles.itemTitle} as="h3">
                                Standard/HDV video file
                            </Text>
                            <Text className={styles.itemDesc}>
                                MP4, AVI, DVD, MOV, MPEG, WMV, MKV, M2TS, etc.
                            </Text>
                        </div>
                    </div>
                    <div className={styles.itemWrapper}>
                        <div className={styles.item}>
                            <Disc style={{flexShrink: 0}}/>
                            <Text className={styles.itemTitle} as="h3">
                                Save to Disc
                            </Text>
                            <Text className={styles.itemDesc}>
                                Create a DVD-video or Blu-ray disc with a menu
                            </Text>
                        </div>
                    </div>
                    <div className={styles.itemWrapper}>
                        <div className={styles.item}>
                            <Device style={{flexShrink: 0}}/>
                            <Text className={styles.itemTitle} as="h3">
                                Devices
                            </Text>
                            <Text className={styles.itemDesc}>
                                Apple iPhone, iPad, Samsung, Sony PSP, BlackBerry
                            </Text>
                        </div>
                    </div>
                    <div className={styles.itemWrapper}>
                        <div className={styles.item}>
                            <Screen style={{flexShrink: 0}}/>
                            <Text className={styles.itemTitle} as="h3">
                                Save for Web
                            </Text>
                            <Text className={styles.itemDesc}>
                                Upload to YouTube, Facebook, Telly, Dropbox
                            </Text>
                        </div>
                    </div>
                </Carousel>
            </div>
        </div>
    )
}
