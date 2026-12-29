import React, { Component } from "react";
import Slider from "react-slick";

import Text from '../text';

import frameChromaKey from "../../images/avs-video-editor-final/cinema-slider/frame/chroma-key.svg";
import frameColourCorrection from "../../images/avs-video-editor-final/cinema-slider/frame/colour-correction.svg";
import frameFreezeFrame from "../../images/avs-video-editor-final/cinema-slider/frame/freeze-frame.svg";
import framePlaybackSpeed from "../../images/avs-video-editor-final/cinema-slider/frame/playback-speed.svg";
import frameSpecialEffects from "../../images/avs-video-editor-final/cinema-slider/frame/special-effects.svg";
import frameTextGraphics from "../../images/avs-video-editor-final/cinema-slider/frame/text-graphics.svg";
import frameTransformation from "../../images/avs-video-editor-final/cinema-slider/frame/transformation.svg";
import frameTransitions from "../../images/avs-video-editor-final/cinema-slider/frame/transitions.svg";
import frameVideoOderlay from "../../images/avs-video-editor-final/cinema-slider/frame/video-overlay.svg";
import frameVideoStabilization from "../../images/avs-video-editor-final/cinema-slider/frame/video-stabilization.svg";

import ChromaKey from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/chroma-key.webp";
import ColourCorrection from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/colour-cor.webp";
import FreezeFrame from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/freeze-frame.webp";
import PlaybackSpeed from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/playback-speed.webp";
import SpecialEffects from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/spec-effects.webp";
import TextGraphics from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/text-and-graph.webp";
import Transformation from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/transformation.webp";
import Transitions from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/transitions-png.webp";
import VideoOderlay from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/video-overlay.webp";
import VideoStabilization from "../../images/avs-video-editor-final/cinema-slider/cinema-slider/video-stab.webp";
import tokens from "../../styles/tokens";
import styles from "./cinema-slider.module.scss";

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
          <div className="affilSliderItem" key={num.id}>
            <div aria-hidden="true" onClick={() => this.state.nav1.slickGoTo(num.id)} style={{backgroundImage: `url(${num.imgBck})`/*, paddingTop: `${num.id === 4 || num.id === 6 || num.id === 8 ? '72px' :''}`*/}} className="scrollToButton">
                <Text className="scrollToSlideText" color={tokens.textMuted} align="center" fontWeight={300} fontSize={14}>{num.nameAffilate}</Text>
            </div>
          </div>    
        ));  

  const imgSlides = () =>  
  MainSliderImages.map((num, index) => (
    <div className="effectsSliderItem" key={num.id}>
      <div className="imgpadSlider">  
          <img className="imgdetails" src= {num.img} alt=""/>
       </div>
            <div className="CardsItem">
                <article className={styles.card} >
                  <div className={styles.cardImage} style={{ backgroundImage: `url(${num.bckimg})`}}></div>
                    <div className={styles.cardTitle}>{num.title}</div>
                    <div className={styles.cardDescription}>{num.desc}</div>
                </article>
            </div>
            <div className={styles.buttonSlider}>
            <div className="BtnGroupSlider">
              <button className=" Sliderbutton btnPrevArrow" onClick={this.previous}>
              </button>
               <span className="slideIdSlider">
                  {num.id + 1} out of 10
               </span>
              <button className="Sliderbutton btnNextArrow" onClick={this.next}>
              </button>
            </div> 
            </div>
    </div>     
  ));  
return (
  <div className={styles.cinemaSlider}>
    <div style={{paddingTop:"40px"}}>
        <Text align="center" className="headerDescription" as="h5" color={tokens.textSlate} fontWeight={700} fontSize={28} >{this.props.headerDescription}</Text>
        <Text align="center" className="headerDescriptionSlider" as="h5" color={tokens.textSlate} fontSize={16} >{this.props.headerDescriptionSlider}</Text>      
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
  </div> 
);  
}  
}  
export default CinemaSlider;
