import React from "react";
import styled from 'styled-components';
import Text from '../text';
import ToolsSlider, { toolsSliderStyles } from "./tools-slider";
import tokens from "../../styles/tokens";

import img1 from "../../images/avs-video-editor-tools/slider-powerful/color_tun.svg";
import img2 from "../../images/avs-video-editor-tools/slider-powerful/green_screen.svg";
import img3 from "../../images/avs-video-editor-tools/slider-powerful/stabilization.svg";
import img4 from "../../images/avs-video-editor-tools/slider-powerful/speed_control.svg";
import img5 from "../../images/avs-video-editor-tools/slider-powerful/text.svg";

import Actimg1 from "../../images/avs-video-editor-tools/slider-powerful/color_tun_ac.svg";
import Actimg2 from "../../images/avs-video-editor-tools/slider-powerful/green_screen_ac.svg";
import Actimg3 from "../../images/avs-video-editor-tools/slider-powerful/stabilization_ac.svg";
import Actimg4 from "../../images/avs-video-editor-tools/slider-powerful/speed_control_ac.svg";
import Actimg5 from "../../images/avs-video-editor-tools/slider-powerful/text_ac.svg";

import Img1 from "../../images/avs-video-editor-tools/slider-powerful/color.webp";
import Img2 from "../../images/avs-video-editor-tools/slider-powerful/green.webp";
import Img3 from "../../images/avs-video-editor-tools/slider-powerful/speed.webp";
import Img4 from "../../images/avs-video-editor-tools/slider-powerful/stab.webp";
import Img5 from "../../images/avs-video-editor-tools/slider-powerful/text.webp";

const CinemaSliderStyle = styled.div`
.velfb_description_Text{
  font-size: ${tokens.fontSize24};
}
.slick-list{
  margin: 0 150px;
  width: 850px;
  padding: 0;
}
.slick-slide {
    width: 1000px;
    margin-left: 0px;
    margin-right: 0px;

    overflow: hidden;
}
.slick-slide > div {
  padding-bottom: 80px;
  width: 100%;
  margin: 0;
  }
  .slick-active{
    z-index: 10;
  }
  ${toolsSliderStyles("50px")}
@media screen and (max-width: 1130px) {
  .slick-list{
    margin:auto;
  }
}

@media screen and (max-width: 900px) {
  .slick-list{
    margin:auto;
    width: 560px;
  }
  .velfb_description{
    height: 60px;
  }
  .velfb_description_Text{
    font-size: ${tokens.fontSize14};
  }
}
`;

const images = [Img1, Img2, Img3, Img4, Img5];

const PowerfulSlider = (props) => {
  const buttons = [
    { name: "Trim", icon: img1, activeIcon: Actimg1, text: props.SColorT },
    { name: "Crop", icon: img2, activeIcon: Actimg2, text: props.SGreenScrin },
    { name: "Split", icon: img3, activeIcon: Actimg3, text: props.SStabilization },
    { name: "Join", icon: img4, activeIcon: Actimg4, text: props.SSpeedCont },
    { name: "SS", icon: img5, activeIcon: Actimg5, text: props.SText },
  ];

  return (
    <div className="video_vel_features">
      <div className="video_vel_narrow">
        <Text fontSize={40} className="TextH2">{props.SHeader}</Text>
        <div className="vel_features_block">
          <CinemaSliderStyle>
            <ToolsSlider
              buttons={buttons}
              images={images}
              texts={props.SliderText}
              slideClassName="slickActiveSlider"
              settings={{ speed: 700 }}
            />
          </CinemaSliderStyle>
        </div>
      </div>
    </div>
  );
};

export default PowerfulSlider;
