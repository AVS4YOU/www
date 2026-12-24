import React from "react";

import Text from '../text';
import ToolsSlider from "./tools-slider";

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
import styles from "./tps.module.scss";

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
          <div className={styles.cinemaSlider}>
            <ToolsSlider
              buttons={buttons}
              images={images}
              texts={props.SliderText}
              slideClassName="slickActiveSlider"
              settings={{ speed: 700 }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PowerfulSlider;
