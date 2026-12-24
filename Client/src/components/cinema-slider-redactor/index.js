import React, { Component } from "react";
import Slider from "react-slick";
import styled from 'styled-components';
import Text from '../text';
import SliderButtons from "./slider-buttons";

import backgroundImage from "../../images/avs-video-editor-final/cinema-slider/mask-group.png";
import  img1  from "../../images/avs-video-editor-final/cinema-slider/trim-black.svg";
import  img2 from "../../images/avs-video-editor-final/cinema-slider/crop-black.svg";
import  img3  from "../../images/avs-video-editor-final/cinema-slider/split-black.svg";
import  img4  from "../../images/avs-video-editor-final/cinema-slider/join-black.svg";

import  Actimg1  from "../../images/avs-video-editor-final/cinema-slider/trim-active.svg";
import  Actimg2 from "../../images/avs-video-editor-final/cinema-slider/crop-active.svg";
import  Actimg3  from "../../images/avs-video-editor-final/cinema-slider/split-active.svg";
import  Actimg4  from "../../images/avs-video-editor-final/cinema-slider/join-active.svg";

import GroupTrim from "../../images/avs-video-editing-software/group-trim.png";
import GroupCroup from "../../images/avs-video-editing-software/group-croup.png";
import GroupSplit from "../../images/avs-video-editing-software/group-split.png";
import GroupJoin from "../../images/avs-video-editing-software/group-join.png";
import tokens from "../../styles/tokens";


const CinemaSliderStyle = styled.div`
.headerDescriptionSlider{
  margin-left: 30%;
  margin-right: 30%;
  font-family:${tokens.fontSans};
}
.headerTitleSlider{
  font-weight: ${tokens.fontWeightBold};
  padding-bottom: 1%;
  font-family:${tokens.fontSans};
}
.slick-slider {
  margin: 30px auto 10px;
  padding-top: 50px;
  padding-bottom: 35px;
  background-image: url(${backgroundImage});
  background-size: contain;
  background-position-x: center;
  height: auto;
  max-width: 2000px;
}
.slick-slide > div {
  margin: 0 20px;
  max-height: 710px;
  max-width: 900px;
  padding-top: 5px;
  padding-left: 5px;
  padding-right: 5px;
}
 
.slick-list {
  margin: 0 -10px;
}
 
.slick-slide *:focus{
  outline: none;
}
.slick-slide[aria-hidden="true"] {
  opacity: 0.5;
}
}
.scrollSlideTrim{
  .scrollToButton{
    background-size:auto;
    background-position-y: 10px;
    width:88px;
    padding-top: 86px;
    p{
      font-family:${tokens.fontSans};
    }
  }
}
.scrollSlideCrop{
  .scrollToButton{
    background-size:auto;
    background-position-y: 7px;
    width:88px;
    padding-top: 86px;
    p{
      font-family:${tokens.fontSans};
    }
  }
}
.scrollSlideSplit{
  .scrollToButton{
    background-size:auto;
    width:88px;
    padding-top: 86px;
    p{
      font-family:${tokens.fontSans};
    }
  }
}
.scrollSlideJoin{
  .scrollToButton{
    background-size:auto;
    width:88px;
    padding-top: 86px;
    p{
      font-family:${tokens.fontSans};
    }
  }
}
.scrollLinksWrapper {
  border-spacing: 20px 0px;
  padding: 0;
  display: flex;
  display: -ms-flexbox;
  display: -webkit-flex;
  align-items: center;
  justify-content: center;
}
@media (max-width: 1280px) {
  .container {
  margin: 0 3px;
  .slick-slider {
    margin: 10px auto 5px;
    padding-top: 30px;
    padding-bottom: 20px;
    height: auto;
  }
  .slick-slide > div {
    margin: 0 5px;
    max-height: 717px;
    max-width: 900px;
  }
}
}
@media (max-width: 1560px) {
  .slick-slider{
    padding-top: 20px;
    padding-bottom: 15px;
  }
  .headerDescriptionSlider{
    margin-left: 18%;
    margin-right: 18%;
  }
  .headerTitleSlider{
    font-weight: ${tokens.fontWeightBold};
    margin-left: 30%;
    margin-right: 30%;
  }
  .slick-slide > div {
    margin: 5px 10px;
    max-height: 490px;
    padding-top: 10px;
  }
}
    
@media (max-width: 2560){
  .headerDescriptionSlider{
    margin-left: 35%;
    margin-right: 35%;
  }
  .container {
    margin: 0 3px;
    .slick-slider {
      padding-top: 30px;
      padding-bottom: 20px;
      height: auto;
      imgpad{
        width: 50%;
      }
    }
    .slick-slide {
      margin: 0 5px;
      width: 900px;
    }
  }
}
@media (max-width: 1080px) {
  .headerDescriptionSlider{
    margin-left: 15%;
    margin-right: 15%;
    font-size: ${tokens.fontSize16};
  }
  .headerTitleSlider{
    font-weight: ${tokens.fontWeightSemibold};
    font-size: ${tokens.fontSize18}
  }
  .container {
    margin: 0 1px;
    .slick-slider {
      margin: 7px auto 3px;
      padding-top: 20px;
      padding-bottom: 10px;
      height: auto;
    }
    .slick-slide > div {
      margin: 0 5px;
      max-height: 390px;
    }
  }
}
@media (max-width: 900px) {
  .headerDescriptionSlider{
    margin-left: 10%;
    margin-right: 10%;
    font-size: ${tokens.fontSize14};
  }
  .headerTitleSlider{
    font-weight: ${tokens.fontWeightMedium};
    font-size: ${tokens.fontSize16}
  }
  .container {
    margin: 0 1px;
    .slick-slider {
      margin: 5px auto 1px;
      padding-top: 15px;
      padding-bottom: 10px;
      height: auto;
    }
    .slick-slide > div {
      margin: 0 5px;
      max-height: 210px;
    }
  }
}
`;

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
      <div className="imgpad">  
          <img className={num.nameSlide} src={num.img} alt={num.nameSlide}/>    
      </div>  
    )); 
    
  return (  
    <CinemaSliderStyle>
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
    </CinemaSliderStyle>  
  );  
 }  
}  
export default AVSCinemaSlider;