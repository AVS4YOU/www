import React from "react";
import Carousel from "react-slick";
import styled from "styled-components";
import {Quote} from "../../images/video-editing/icons";
import GartnerSnippet from "../gartner-snippet";
import tokens from "../../styles/tokens";

const snippetIds = [
    "f874b544-5ae9-42cf-8ebf-25d6d502589a",
    "f572df8e-bfe8-493c-9008-576bd92c714b",
    "e4458b86-a269-43ad-b26c-53c53841abe3",
    "a74bc47b-9070-4fcb-9b89-f2c8a41d8428",
    "50e36bf2-5045-4643-ac6d-c81dc415afc1",
]

const TrustSectionCarouselStyled = styled.div`
  position: relative;
  padding: 47px 22px 18px 22px;
  width: 100%;

  .quote {
    position: absolute;

    &:nth-child(1) {
      left: 35px;
      top: 0;
    }

    &:nth-child(2) {
      right: 40px;
      bottom: 3px;
      transform: rotate(180deg);
    }
  }

  .slick-list {
    padding-bottom: 36px;
  }

  .slick-dots li {
    width: 25px;

    button {
      margin: 0 auto;
    }

    button:before {
      font-size: ${tokens.fontSize15};
      color: ${tokens.controlDot};
    }

    &.slick-active button:before {
      color: ${tokens.brandOrange};
    }
  }

  .visibleSlider {
    max-width: 100%;
    margin: 0 25px;
  }

  @media screen and (max-width: ${tokens.bpLaptop}) {
    max-width: 620px;
  }

  @media screen and (max-width: ${tokens.bpTabletS}) {
    padding: 0;
    max-width: 100%;
    .quote {
      display: none;
    }
  }
`

const TrustSectionCarouselItem = styled.div`
  text-align: center;
`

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
        <TrustSectionCarouselStyled>
            <Quote className="quote"/>
            <Quote className="quote"/>
            <Carousel {...settings}>
                {
                    snippetIds.map((snippetId, index) => (
                        <TrustSectionCarouselItem key={snippetId}>
                            <GartnerSnippet
                                title={`review${index + 1}`}
                                snippetId={snippetId}
                                frameBorder="0"
                                style={style}
                                scrolling="no"
                                height="100%"
                            />
                        </TrustSectionCarouselItem>
                    ))
                }
            </Carousel>
        </TrustSectionCarouselStyled>
    )
}
