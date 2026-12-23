import React from "react";
import styled from 'styled-components';
import Text from '../text';
import ToolsSlider, { toolsSliderStyles } from "./tools-slider";
import tokens from "../../styles/tokens";

import img1 from "../../images/avs-video-editor-tools/video-maker/trim.svg";
import img2 from "../../images/avs-video-editor-tools/video-maker/cut.svg";
import img3 from "../../images/avs-video-editor-tools/video-maker/split.svg";
import img4 from "../../images/avs-video-editor-tools/video-maker/merge.svg";
import img5 from "../../images/avs-video-editor-tools/video-maker/crop.svg";

import Actimg1 from "../../images/avs-video-editor-tools/video-maker/trim_ac.svg";
import Actimg2 from "../../images/avs-video-editor-tools/video-maker/cut_ac.svg";
import Actimg3 from "../../images/avs-video-editor-tools/video-maker/split_ac.svg";
import Actimg4 from "../../images/avs-video-editor-tools/video-maker/merge_ac.svg";
import Actimg5 from "../../images/avs-video-editor-tools/video-maker/crop_ac.svg";

import Img1 from "../../images/avs-video-editor-tools/video-maker/trim.webp";
import Img2 from "../../images/avs-video-editor-tools/video-maker/cut.webp";
import Img3 from "../../images/avs-video-editor-tools/video-maker/split.webp";
import Img4 from "../../images/avs-video-editor-tools/video-maker/merge.webp";
import Img5 from "../../images/avs-video-editor-tools/video-maker/crop.webp";

const CinemaSliderStyle = styled.div`
.slick-list{
  padding-left: 120px;
}
.slick-slide {
    width: 860px;
}
.slick-slide > div {
  padding-bottom: 80px;
  margin: 0 15px;
  width: 850px;
  padding-left: 70px;

  }
  ${toolsSliderStyles("70px")}
@media screen and (max-width: 1130px) {
  .slick-slide {
    width: 760px;
}
.slick-slide > div {
  padding: 40px;
  width: 450px;
  }
  .slick-list{
    margin:auto;
    width: 560px;
  }
  .velfb_description_Text{
    font-size: ${tokens.fontSize14};
  }
}
`;

const images = [Img1, Img2, Img3, Img4, Img5];

const CuttingToolsSlider = (props) => {
  const buttons = [
    { name: "Trim", icon: img1, activeIcon: Actimg1, text: props.Trim },
    { name: "Crop", icon: img2, activeIcon: Actimg2, text: props.Cut },
    { name: "Split", icon: img3, activeIcon: Actimg3, text: props.Split },
    { name: "Join", icon: img4, activeIcon: Actimg4, text: props.Merge },
    { name: "SS", icon: img5, activeIcon: Actimg5, text: props.Crop },
  ];

  return (
    <CinemaSliderStyle>
      <div className="maker_vel_features">
        <div className="video_vel_narrow">
          <Text fontSize={40} className="TextH1" style={{padding:"100px 0 50px", textAlign:"center"}}>{props.HeaderSlider}</Text>
          <div className="vel_features_block">
            <ToolsSlider
              buttons={buttons}
              buttonTextStyle={(i) => i === 0 ? { width: "100px", paddingTop: "-5px" } : undefined}
              images={images}
              texts={props.SliderText}
              settings={{ centerMode: true, speed: 500 }}
            />
          </div>
        </div>
      </div>
    </CinemaSliderStyle>
  );
};

export default CuttingToolsSlider;
