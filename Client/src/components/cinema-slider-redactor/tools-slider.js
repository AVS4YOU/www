import React, { Component } from "react";
import Slider from "react-slick";
import { css } from "styled-components";
import Text from '../text';
import SliderButtons from "./slider-buttons";
import tokens from "../../styles/tokens";

// The slider with five tools of a video editor page: buttons, and slides with a text and a picture.

export const toolsSliderStyles = (buttonHeight) => css`
  .scrollLinksWrapper {
    border-spacing: 20px 0px;
    padding: 0;
    display: flex;
    display: -ms-flexbox;
    display: -webkit-flex;
    align-items: center;
    justify-content: center;
  }
.scrollToButton{
padding-top: 115px;
margin-bottom: 25px; 
border-radius: 0;
box-shadow: none;
transition: 0;
display: table-cell;
min-width: 80px;
padding: 20px;
padding-top: 125px;
background-size: 42px;
background-position: 50% 20px;
    background-position-y: 20px;
background-repeat: no-repeat;
cursor: pointer;
height: ${buttonHeight};
}
.scrollToButton:hover {
    box-shadow: none;
}
.velfb_description {
    text-align: center;
    font-size: ${tokens.fontSize24};
    max-width: 800px;
    margin: 0 auto;
    height: 115px;
    padding: 0;
}
`;

//   buttons          see slider-buttons.js
//   images, texts    of the slides; a text is { imgText }
//   settings         what the slider has beside the common settings
class ToolsSlider extends Component {
  state = {};

  render() {
    const { buttons, buttonTextStyle, images, texts, slideClassName, settings } = this.props;

    return (
      <div className="container">
        <SliderButtons
          buttons={buttons}
          activeSlide={this.state.activeSlide}
          onSelect={(i) => this.slider.slickGoTo(i)}
          style={{ padding: 0, display: "flex" }}
          buttonStyle={{ backgroundSize: "auto" }}
          textStyle={buttonTextStyle}
        />
        <Slider
          ref={slider => (this.slider = slider)}
          fade={false}
          infinity={false}
          slidesToShow={1}
          slidesToScroll={1}
          swipeToSlide={false}
          arrows={false}
          beforeChange={(current, next) => this.setState({ activeSlide: next })}
          {...settings}
        >
          {images.map((image, i) => (
            <div className={slideClassName} key={image}>
              <div className="velfb_description">
                <Text className="velfb_description_Text">{texts[i].imgText}</Text>
              </div>
              <div className="imgpad">
                <img className="imgdetails" src={image} width="100%" alt=""/>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    );
  }
}

export default ToolsSlider;
