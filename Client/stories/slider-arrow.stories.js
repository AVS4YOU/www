import SliderArrow from "../src/components/slider-arrow";
import { fn } from "storybook/test";

// react-slick gives the arrow its class and the action
export default {
  title: "Base/Slider arrow",
  component: SliderArrow,
  args: { dir: "right", className: "slick-arrow", onClick: fn() },
  argTypes: { dir: { control: "inline-radio", options: ["left", "right"] } },
};

export const Right = {};

export const Left = { args: { dir: "left" } };

export const LastSlide = { args: { className: "slick-arrow slick-disabled" } };
