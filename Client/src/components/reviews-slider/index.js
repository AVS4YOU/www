import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import styled, { css } from 'styled-components';
import GartnerSnippet from '../gartner-snippet';
import ReviewCarouselItem from '../review-carousel-item';
import { useTranslation } from "react-i18next";

import AvatarChenWang from '../../images/common/review-carousel/chen_wang.png';
import AvatarAndyStephens from '../../images/common/review-carousel/quote_2.png';
import AvatarWilliamHolmes from '../../images/common/review-carousel/quote_1.png';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import tokens from "../../styles/tokens";

const widgetsStyle = css`
  .slick-next:before, .slick-prev {
    filter: brightness(0.5);
  }

  @media (max-width: ${tokens.bp750}) {
    .slick-list{
      padding-bottom: 10px;
    }
  }

  @media (max-width: ${tokens.bpPhoneL}) {
    .slick-slider{
      width: 360px;
      margin: auto;
    }
  }

  @media (max-width: ${tokens.bp400}) {
    .slick-slider{
      width: 100%;
    }
  }
`;

const StyledCarouselWrapper = styled.div`
.slick-slider .slick-track,
    .slick-slider .slick-list {
      transform: translate3d(0, 0, 0);
      touch-action: pan-y;
    }
  .slick-dots li button:before{
    color: ${tokens.controlDot};
    opacity: 1;
    font-size: 10px;
  }

  .slick-dots li.slick-active button:before{
    color: #1473E6;
    opacity: 1;
  }

  .slick-dots li{
    margin: 0;
  }

  .slick-list{
    padding-bottom: 20px;
  }

  ${props => props.widgets && widgetsStyle}
`;

const StyledWidget = styled(GartnerSnippet)`
    position: relative;
    z-index: -1;
    border: none;
`;

// Gartner reviews: of AVS Video Editor on its own page, of the other programs elsewhere
const videoEditorWidgets = [
  "a74bc47b-9070-4fcb-9b89-f2c8a41d8428",
  "bd5c138a-3fcd-4121-ae0b-f7e0cd2a62fd",
  "77097225-915a-4ed7-aa42-e3dd77cca1aa",
  "8401fde0-020b-45e9-889b-63e620d5d3a0",
  "77097225-915a-4ed7-aa42-e3dd77cca1aa",
];

const commonWidgets = [
  "af0d15a6-1f3b-4cb7-8d89-cc68f14e7289",
  "a02edb07-b011-46c9-bd45-a46e37e73256",
  "bedfaa45-2263-484a-aa4e-96f37d4777cf",
  "fffdd00f-7d41-477e-bb35-830176fa1fc9",
  "70946988-3d6d-4dac-9eac-d28b20289c19",
  "484f1985-346a-4f2f-bba5-978c499b3ba7",
  "9275f2ae-2be5-473e-8d94-702aa5ed5804",
  "bd24f0b6-3d8a-40fc-89b9-1660bc4124f0",
];

const reviewsSettings = {
  dots: true,
  infinite: true,
  swipeToSlide: true,
  swipe: false,
  speed: 500,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
};

const widgetsSettings = {
  ...reviewsSettings,
  swipe: true,
  slidesToShow: 4,
  arrows: true,
  responsive: [
    {
      breakpoint: 1025,
      settings: {
        swipeToSlide: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        arrows: false,
      }
    },
    {
      breakpoint: 600,
      settings: {
        swipeToSlide: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        arrows: false,
      }
    }
  ],
};

// The slider of review-screen: written reviews one at a time or, with "widgets", Gartner widgets

const ReviewsSlider = ({ reviewsData, widgets }) => {
  const { t } = useTranslation('common');
  const [isVideoEditor, setIsVideoEditor] = useState(false);

  useEffect(() => {
    setIsVideoEditor(window.location.pathname.includes("/avs-video-editor"));
  }, []);

  const defaultReviewsData = 
    [
      {
        name: "Chen Wang",
        avatar: AvatarChenWang,
        revHeader: t("Our customers say"),
        revText: t("For the price this is certainly great value for money I mostly use AVS Video Editor and Video Converter and I find them to be both excellent easy to use with quality results")
      },
      {
        name: "Andy Stephens",
        avatar: AvatarAndyStephens,
        revHeader: t("Our customers say"),
        revText: t("The product is super easy to download and use Anyone can do this in just minutes The company is always supportive I highly recommend") 
      },
      {
        name: "William Holmes",
        avatar: AvatarWilliamHolmes,
        revHeader: t("Our customers say"),
        revText: t("I have been using AVS for several years and can say for sure that it is very convenient user friendly and functional") 
      }
    ];

  const renderReview = (item) =>
    <ReviewCarouselItem
      key={item.name}
      id={item.name}
      name={item.name}
      avatar={item.avatar}
      revHeader={item.revHeader}
      revText={item.revText}
    />;

  const renderWidget = (snippetId, index) =>
    <StyledWidget key={index} snippetId={snippetId} scrolling="no" height="330px" />;

  return (
    <StyledCarouselWrapper widgets={widgets}>
      {widgets
        ? <Slider key={isVideoEditor ? "videoEditor" : "common"} {...widgetsSettings} style={{touchAction:"pan-y"}}>
            {(isVideoEditor ? videoEditorWidgets : commonWidgets).map(renderWidget)}
          </Slider>
        : <Slider {...reviewsSettings} style={{touchAction:"pan-y"}}>
            {(reviewsData || defaultReviewsData).map(renderReview)}
          </Slider>
      }
    </StyledCarouselWrapper>
  );
}

export default ReviewsSlider
