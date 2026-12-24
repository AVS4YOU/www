import ReviewScreen from "../src/components/review-screen";
import { videoConverterReviews } from "../src/components/review-screen/reviews";
import { onPhone } from "../.storybook/states";

// The slider inside is reviews-slider
export default {
  title: "Carousels/Review screen",
  component: ReviewScreen,
  parameters: { layout: "fullscreen" },
  argTypes: { reviews: { control: false } },
};

export const WrittenReviews = {};

export const ReviewsOfProgram = { args: { reviews: videoConverterReviews } };

export const WrittenReviewsOnPhone = { ...onPhone };

// On the site Gartner's own pages show these reviews; here their place is taken by a stand-in
export const GartnerWidgets = { args: { widgets: true } };

export const GartnerWidgetsOnPhone = { args: { widgets: true }, ...onPhone };
