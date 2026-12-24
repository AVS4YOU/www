import React from "react";
import ReviewCarouselItem from "../src/components/review-carousel-item";
import { defaultReviews, videoConverterReviews } from "../src/components/review-screen/reviews";

const review = ({ name, avatar, text }) => ({
  render: (args, { t }) => <ReviewCarouselItem name={name} avatar={avatar} revHeader={t("Our customers say")} revText={t(text)} />,
});

// On a phone it is laid out by the slider around it: Carousels/Review screen
export default { title: "Carousels/Review carousel item", component: ReviewCarouselItem };

export const Base = review(defaultReviews[1]);

export const LongReview = review(videoConverterReviews[0]);
