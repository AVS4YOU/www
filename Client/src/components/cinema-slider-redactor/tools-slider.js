import React, { Component } from "react";
import Slider from "react-slick";
import Text from '../text';
import SliderButtons from "./slider-buttons";

// The slider with five tools of a video editor page: buttons, and slides with a text and a picture.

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
