import React, { Component } from "react";
import Slider from "react-slick";
import styled , { css } from "styled-components";
import Text from '../text';

import ArrowStl from '../../images/avs-video-editor-final/cinema-slider/cinema-slider/arrow.svg';
import frameChromaKey from "../../images/avs-video-editor-final/cinema-slider/frame/Chroma-Key.svg";
import frameColourCorrection from "../../images/avs-video-editor-final/cinema-slider/frame/Colour-Correction.svg";
import frameFreezeFrame from "../../images/avs-video-editor-final/cinema-slider/frame/Freeze-Frame.svg";
import framePlaybackSpeed from "../../images/avs-video-editor-final/cinema-slider/frame/Playback-Speed.svg";
import frameSpecialEffects from "../../images/avs-video-editor-final/cinema-slider/frame/Special-Effects.svg";
import frameTextGraphics from "../../images/avs-video-editor-final/cinema-slider/frame/Text&Graphics.svg";
import frameTransformation from "../../images/avs-video-editor-final/cinema-slider/frame/Transformation.svg";
import frameTransitions from "../../images/avs-video-editor-final/cinema-slider/frame/Transitions.svg";
import frameVideoOderlay from "../../images/avs-video-editor-final/cinema-slider/frame/Video-Overlay.svg";
import frameVideoStabilization from "../../images/avs-video-editor-final/cinema-slider/frame/Video-Stabilization.svg";

import ChromaKey from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/chroma-key.png";
import ColourCorrection from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/colour-cor.png";
import FreezeFrame from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/freeze-frame.png";
import PlaybackSpeed from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/playback-speed.png";
import SpecialEffects from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/spec-effects.png";
import TextGraphics from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/text-and-graph.png";
import Transformation from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/transformation.png";
import Transitions from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/transitions.png";
import VideoOderlay from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/video-overlay.png";
import VideoStabilization from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/video-stab.png";
import tokens from "../../styles/tokens";


const remy = px => `${px / 16}rem`
const Card = styled.article`
outline: none;
background-color: ${tokens.surfaceWhite};
  width: 340px;
  height: 210px;
  overflow: hidden;
  word-wrap: break-word;
  position: relative;
  text-align: left;
  cursor: pointer;
  perspective: 1000px;
  margin:10px;
  padding: 10px;
  border: 1px solid ${tokens.surfaceGreyXs};
  border-radius: ${tokens.radiusMd};
  box-shadow: 5px 5px 30px rgba(0,0,0,0.25);
  font-family: ${tokens.fontSans};
`;
const CardSide = css`
  position: absolute;
  text-align: left;
  top: 35px;
  left: 25px;
  right:15px;
  overflow: hidden;
  outline: none;
  /*padding: ${remy(24)};*/
  display: flex;
  flex-direction: column;
  justify-content: left;
  backface-visibility: hidden;
  transition: all .25s ease-in-out;
   
`
const CardImage = styled.div`
 height : 30%;
 padding-left: 15px;
 padding-bottom: 10px;
 padding-top:15px;
 background-repeat: no-repeat;
 overflow: hidden;
  word-wrap: break-word;
  ${CardSide};
`
const CardTitle = styled.div`
    padding-top:90px;
    padding-left:15px;
    width: 90%;
    word-wrap: break-word;
    font-size: ${tokens.fontSize20};
    font-weight: ${tokens.fontWeightBold};
    font-family: ''Open Sans',sans-serif,Arial';
`
const CardDescription = styled.div`
 padding-left:15px;
 padding-top:20px;
 padding-bottom:10px;
 width: 90%;
 word-wrap: break-word;
  font-size: ${tokens.fontSize16};
  font-family: ''Open Sans',sans-serif,Arial';
`
const CinemaSliderStyle = styled.div`
.CCinemaSlider{
  position: center center;
  background: ${tokens.surfaceWhite};
  overflow: none; 
  padding-top: 45px;
  font-family: ''Open Sans',sans-serif,Arial';
  outline:none;
.imgSlider{
  margin-left: auto;
  margin-right: auto;
  width: 1000px;
background-color: ${tokens.surfaceWhite}; 
  height: 410px; 
  .effectsSliderItem{
    outline: none;
  .imgpadSlider{
          .imgdetails{
              position: relative;
              display: inline-block;
              width: 700px;
              height: 400px;
              z-index: 3;
              top: 0px;
              left: 35px;
              float: right;
              }
          }
          .CardsItem{
              position: absolute;
              z-index: 5;
              width: 340px;
              height: 210px;
              top: 15%;
              left: -35px;
              float: left;
              outline: none;
              }
          }
      }
  } 
}
  .headerDescriptionSlider{
    margin-top: 20px;
    margin-bottom: 10px;
    padding-left: 25%;
    padding-right: 25%;
    line-height: 22px;
    font-family: ''Open Sans',sans-serif,Arial';
    }
    .headerDescription{
      font-family: ''Open Sans',sans-serif,Arial';
      padding-top: 25px;
      }

  .affilSlider{
    outline:none;
      position: center center;
      background: ${tokens.surfaceWhite};
      overflow: none; 
      padding-top: 25px;
      margin-left: auto;
      margin-right: auto;
      width: 1141px;
      .affilSliderItem{
        outline: none;
      }
      .scrollToButton {
        border:none;
        width: 88px;
        height: 23px;
        padding-left:10px;
        padding-right:10px;
          .scrollToSlideText{
            outline:none;
            width: 108px;
            font-size:${tokens.fontSize12};
            font-family: ${tokens.fontSans};
        }
      }  
  }


  .slick-slider .slick-dots li.slick-active button:before {
      color: ${tokens.orangeRed};
      } 
  @media (max-width: 1080px) {
        .affilSlider{
          position: center center;
          background: ${tokens.surfaceWhite};
          overflow: none; 
          padding-top: 10px;
          margin-left: auto;
          margin-right: auto;
          width: 780px;
      }
      } 
    @media (min-width: 1560px){
        .headerDescriptionSlider{
          margin-top: 1%;
          padding-left:30%;
          padding-right:30%;
          }
      }    
`;
const ButtonSliderStyle = styled.div`
.BtnGroupSlider{
  outline: none;
  position: absolute;
  z-index: 5;
  top: 85%;
  .slideIdSlider{
    margin-left: 5px;
    margin-right: 5px;
    outline: none;
  }
  .Sliderbutton {
      text-decoration: none;
      display: inline-block;
      width: 30px;
      height: 30px;
      border-radius: ${tokens.radiusRound};
      border: none;
      box-shadow: 0 0 2px rgba(0,0,0,.15);
    }
    button:hover {
      background-color: #ddd;
    }
.btnPrevArrow{
  outline: none;
  font-size: ${tokens.fontSize15};
  background-image:url(${ArrowStl});
  background-color: ${tokens.surfaceWhite};
  background-repeat: no-repeat;
  vertical-align: middle;
  text-align: center;
  background-position: center;
  margin-right: 20px;
}
  .btnNextArrow{
  outline: none;
  font-size: ${tokens.fontSize15};
  background-image:url(${ArrowStl});
  transform: rotate(180deg);
  background-color: ${tokens.surfaceWhite};
  background-repeat: no-repeat;
  vertical-align: middle;
  text-align: center;
  background-position: center;
  margin-left: 35px;
}
}
`;

export class CinemaSlider extends Component {  
  state = {
      slideIndex: 0,
      slideIndexItem: 0,
      nav1: null,
      nav2: null
    };
    constructor(props) {
      super(props);
      this.next = this.next.bind(this);
      this.previous = this.previous.bind(this);
    }
    next() {
      this.slider1.slickNext();
    }
    previous() {
      this.slider1.slickPrev();
    }
    componentDidMount() {
      this.setState({
        nav1: this.slider1,
        nav2: this.slider2
      });
    }
    
  render() {  
    const { affilateImage, SliderImages } = this.props;
      const settings = {
          fade: true,
          speed: 500,
          slidesToShow: 1,
          slidesToScroll: 1,
          infinity: false,
          centerMode: true,
          swipeToSlide: false,
          autoplaySpeed:4000,
          autoplay: true, 
          afterChange: current =>
          this.setState({slideIndexItem: current}),
         beforeChange: (current, next) => this.setState({ slideIndex: next })
        };

        const settingsAffil = {
          centerMode:false,     
          draggable:false,    
          arrows:true,        
          slidesToShow:8,     
          slidesToScroll:6,   
          dots:true,
          responsive: [
            {
              breakpoint: 1080,
              settings: {
                slidesToShow: 5,
                slidesToScroll:5,   
              }
            }
          ],
      };
      
      const MainSliderImages = [      
        { img: Transitions,
            id: 0,
            bckimg:frameTransitions,
           },
        { img: Transformation,
            id: 1,
            bckimg:frameTransformation,
           },
        { img: TextGraphics,
            id: 2,
            bckimg:frameTextGraphics,
           },
        { img: VideoOderlay,
            id: 3,
            bckimg:frameVideoOderlay,
           },
        { img: VideoStabilization,
            id: 4,
            bckimg:frameVideoStabilization,
           },
        { img: ChromaKey,
            id: 5,
            bckimg:frameChromaKey,
           },
        { img: ColourCorrection,
            id: 6,
            bckimg:frameColourCorrection,
           },
        { img: FreezeFrame,
            id: 7,
            bckimg:frameFreezeFrame,
           },
        { img: PlaybackSpeed,
            id: 8,
            bckimg:framePlaybackSpeed,
           },
        { img: SpecialEffects,
            id: 9,
            bckimg:frameSpecialEffects,
           },               
      ];

      const affilateImageSlider = [{
        imgBck: frameTransitions,
        id: 0,
      },{
        imgBck: frameTransformation,
        id: 1,
      },{
        imgBck: frameTextGraphics,
        id: 2,
      },{
        imgBck: frameVideoOderlay,
        id: 3,
      },{
        imgBck: frameVideoStabilization,
        id: 4,
      },{
        imgBck: frameChromaKey,
        id: 5,
      },{
        imgBck: frameColourCorrection,
        id: 6,
      },{
        imgBck: frameFreezeFrame,
        id: 7,
      },{
        imgBck: framePlaybackSpeed,
        id: 8,
      },{
        imgBck: frameSpecialEffects,
        id: 9,
      },
      ];

      affilateImageSlider.forEach((it, i) => { 
        return  Object.assign(it, affilateImage[i]);
      });
      
      MainSliderImages.forEach((it, i) => { 
        return  Object.assign(it, SliderImages[i]);
      })

        const affilSlides = () =>  
        affilateImageSlider.map((num, index) => (
          <div className="affilSliderItem">
            <div aria-hidden="true" onClick={() => this.state.nav1.slickGoTo(num.id)} style={{backgroundImage: `url(${num.imgBck})`/*, paddingTop: `${num.id === 4 || num.id === 6 || num.id === 8 ? '72px' :''}`*/}} className="scrollToButton">
                <Text className="scrollToSlideText" color={tokens.textMuted} align="center" fontWeight={300} fontSize={14}>{num.nameAffilate}</Text>
            </div>
          </div>    
        ));  

  const imgSlides = () =>  
  MainSliderImages.map((num, index) => (
    <div className="effectsSliderItem">
      <div className="imgpadSlider">  
          <img className="imgdetails" src= {num.img} alt=""/>
       </div>
            <div className="CardsItem">
                <Card >
                  <CardImage style={{ backgroundImage: `url(${num.bckimg})`}}></CardImage>
                    <CardTitle>{num.title}</CardTitle>
                    <CardDescription>{num.desc}</CardDescription>
                </Card>
            </div>
            <ButtonSliderStyle>
            <div className="BtnGroupSlider">
              <button className=" Sliderbutton btnPrevArrow" onClick={this.previous}>
              </button>
               <span className="slideIdSlider">
                  {num.id + 1} out of 10
               </span>
              <button className="Sliderbutton btnNextArrow" onClick={this.next}>
              </button>
            </div> 
            </ButtonSliderStyle>
    </div>     
  ));  
return (
  <CinemaSliderStyle>
    <div style={{paddingTop:"40px"}}>
        <Text align="center" className="headerDescription" as="h5" color={tokens.textSlate} fontWeight={700} fontSize={28} >{this.props.headerDescription}</Text>
        <Text align="center" className="headerDescriptionSlider" as="h5" color={tokens.textSlate} fontSize={16} paddingLeft="25%" paddingRight="25%" >{this.props.headerDescriptionSlider}</Text>      
    </div>
        <div className="CCinemaSlider">
          <Slider
          className="imgSlider" 
          asNavFor={this.state.nav}
          ref={slider => (this.slider1 = slider)}
           {...settings}>
              {imgSlides()}
            </Slider>       
        </div>  
          <Slider
          className="affilSlider"
          asNavFor={this.state.nav} 
           {...settingsAffil}>
          {affilSlides()}
          </Slider>
  </CinemaSliderStyle> 
);  
}  
}  
export default CinemaSlider;