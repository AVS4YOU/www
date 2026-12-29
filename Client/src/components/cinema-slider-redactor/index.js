import React, { Component } from "react";
import Slider from "react-slick";

import Text from '../text';
import SliderButtons from "./slider-buttons";

import  img1  from "../../images/avs-video-editor-final/cinema-slider/trim-black.svg";
import  img2 from "../../images/avs-video-editor-final/cinema-slider/crop-black.svg";
import  img3  from "../../images/avs-video-editor-final/cinema-slider/split-black.svg";
import  img4  from "../../images/avs-video-editor-final/cinema-slider/join-black.svg";

import  Actimg1  from "../../images/avs-video-editor-final/cinema-slider/trim-active.svg";
import  Actimg2 from "../../images/avs-video-editor-final/cinema-slider/crop-active.svg";
import  Actimg3  from "../../images/avs-video-editor-final/cinema-slider/split-active.svg";
import  Actimg4  from "../../images/avs-video-editor-final/cinema-slider/join-active.svg";

import GroupTrim from "../../images/avs-video-editing-software/group-trim.webp";
import GroupCroup from "../../images/avs-video-editing-software/group-croup.webp";
import GroupSplit from "../../images/avs-video-editing-software/group-split.webp";
import GroupJoin from "../../images/avs-video-editing-software/group-join.webp";
import tokens from "../../styles/tokens";
import styles from "./cinema-slider-redactor.module.scss";

export class AVSCinemaSlider extends Component {  
    state = {};

    render() {

        const settings = {    
            centerMode: true,
            speed: 400,
            infinity: false,
            slidesToShow: 1,
            slidesToScroll: 1,
            swipeToSlide: false,
            centerPadding: '480px',
            beforeChange: (current, next) => this.setState({ activeSlide: next }),
            responsive: [
              {
                breakpoint: 2560,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '605px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 2020,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '605px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 1920,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '495px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 1820,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '455px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 1720,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '445px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 1560,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '425px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 1440,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '415px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 1280,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '300px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 480,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '40px',
                  slidesToShow: 1
                }
              },
              {
                breakpoint: 768,
                settings: {
                  arrows: false,
                  centerMode: true,
                  centerPadding: '240px',
                  slidesToShow: 1
                }
              }
            ], 
          };
    
        const images = [    
            {  nameSlide: "slide_Trim",  img: GroupTrim}, 
            {  nameSlide: "slide_Croup", img: GroupCroup},   
            {  nameSlide: "slide_Split", img: GroupSplit},    
            {  nameSlide: "slide_Join",  img: GroupJoin},         
          ];   

    const imgSlides = () =>  
    images.map(num => (  
      <div className="imgpad" key={num.nameSlide}>  
          <img className={num.nameSlide} src={num.img} alt={num.nameSlide}/>    
      </div>  
    )); 
    
  return (  
    <div className={styles.cinemaSlider}>
      <div className="CinemaSliderTitle" style={{paddingTop:"40px", paddingBottom:"25px"}}>
  <Text align="center" className="headerTitleSlider" as="h5" color={tokens.textSlate} fontWeight={700} fontSize={28} >{this.props.headerDescription}</Text>
            <Text align="center" className="headerDescriptionSlider" as="h5" color={tokens.textSlate} fontSize={16} >{this.props.headerDescriptionSlider}</Text>      
      </div>
    <div className="container">  
      <SliderButtons
        buttons={[
          { name: "Trim", icon: img1, activeIcon: Actimg1, text: this.props.NameButtonTrim },
          { name: "Crop", icon: img2, activeIcon: Actimg2, text: this.props.NameButtonCrop },
          { name: "Split", icon: img3, activeIcon: Actimg3, text: this.props.NameButtonSplit },
          { name: "Join", icon: img4, activeIcon: Actimg4, text: this.props.NameButtonJoin },
        ]}
        activeSlide={this.state.activeSlide}
        onSelect={(i) => this.slider.slickGoTo(i)}
        color={tokens.textMuted}
        activeColor={tokens.orangeRed}
      />
      <Slider ref={slider => (this.slider = slider)} {...settings}>
          {imgSlides()}
        </Slider>      
    </div>
    </div>  
  );  
 }  
}  
export default AVSCinemaSlider;
