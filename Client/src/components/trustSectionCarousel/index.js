import React from "react";
import Carousel from "react-slick";
import {Quote} from "../../images/video-editing/icons";
import GartnerSnippet from "../gartner-snippet";
import styles from "./trustSectionCarousel.module.scss";

const snippetIds = [
    "f874b544-5ae9-42cf-8ebf-25d6d502589a",
    "f572df8e-bfe8-493c-9008-576bd92c714b",
    "e4458b86-a269-43ad-b26c-53c53841abe3",
    "a74bc47b-9070-4fcb-9b89-f2c8a41d8428",
    "50e36bf2-5045-4643-ac6d-c81dc415afc1",
]

export const TrustSectionCarousel = () => {
    const style = {
        height: '235px',
        width: '250px',
        overflow: 'hidden',
    }
    const settings = {
        className: 'visibleSlider',
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        dots: true,
        arrows: true,
        responsive: [
            {
                breakpoint: 1202,
                settings: {
                    slidesToShow: 2,
                }
            },
            {
                breakpoint: 700,
                settings: {
                    slidesToShow: 1,
                }
            }
        ]
    }
    return (
        <div className={styles.carousel}>
            <Quote className="quote"/>
            <Quote className="quote"/>
            <Carousel {...settings}>
                {
                    snippetIds.map((snippetId, index) => (
                        <div className={styles.item} key={snippetId}>
                            <GartnerSnippet
                                title={`review${index + 1}`}
                                snippetId={snippetId}
                                frameBorder="0"
                                style={style}
                                scrolling="no"
                                height="100%"
                            />
                        </div>
                    ))
                }
            </Carousel>
        </div>
    )
}
