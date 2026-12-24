import React, { Component } from "react";
import Slider from "react-slick";
import PropTypes from "prop-types";
import classNames from "classnames";
import Text from '../text';

import ImageGQL from '../image-gql';
import styles from "./screenshot-carousel.module.scss";

class ScreenshotsCarousel extends Component {

    constructor(props) {
        super(props);
        this.state = {
          nav1: null,
          nav2: null,
          CarouselIsShow: false,
          width: 0
        };
        this.toggleCarousel = this.toggleCarousel.bind(this);
        this.updateWindowDimensions = this.updateWindowDimensions.bind(this);
    }

    toggleCarousel(){
        this.state.width > 1050 && this.setState({CarouselIsShow: !this.state.CarouselIsShow})
    }

    componentDidMount() {
        this.setState({
          nav1: this.slider1,
          nav2: this.slider2
        });
        this.updateWindowDimensions();
        window.addEventListener('resize', this.updateWindowDimensions);
    }

    componentWillUnmount() {
        window.removeEventListener('resize', this.updateWindowDimensions);
    }

    updateWindowDimensions() {
        this.setState({ 
            width: window.innerWidth, 
        });

        this.state.width < 1050 && 
            this.setState({ 
                CarouselIsShow: false, 
            });
    }

  render() {
    const isMobile = this.state.width < 1050;
    const titleImage = this.props.titleImage;
    const descriptionImage = this.props.descriptionImage;
    const imageNames =  this.props.imageNames;
    const imageNamesPopup = this.props.imageNamesPopup;
    const altText = this.props.altText;

    const carouselImages = imageNames.length > 0 && 
        imageNames.map((imageName, i) => {
            return(
            <div key={"CarouselItem_"+i} onClick={this.toggleCarousel} aria-hidden="true">
                {titleImage.length > 0 && <Text className="title-image">{titleImage[i]}</Text>}
                {descriptionImage.length > 0 && <Text className="description-image">{descriptionImage[i]}</Text>}
                <ImageGQL className="carouselImage visible" imageName={imageName} alt={altText[i]}/>
            </div>
            )
        });

    const PopupCarouselImages = imageNamesPopup.length > 0 && 
        imageNamesPopup.map((imageName, i) => {
            return(<div key={"popupCarouselItem_"+i}><ImageGQL className="carouselImage popup" imageName={imageName} alt={altText[i]}/></div>)
        });

    return (
      <div className={styles.carouselWrapper} style={this.props.maxWidth ? { "--image-width": `${this.props.maxWidth}px` } : undefined} id={this.props.id}>

        <div
          className={classNames(styles.popupCarousel, this.state.CarouselIsShow && styles.shown)}
          style={this.props.maxWidthPopup ? { "--popup-image-width": `${this.props.maxWidthPopup}px` } : undefined}
        >
            <Slider
                className="popupCarousel"
                asNavFor={this.state.nav2}
                ref={slider => (this.slider1 = slider)}
                fade={true}
                slidesToShow={1}
                speed={0.5}
                autoplay={true}
            >
                {PopupCarouselImages}
            </Slider>
            <div onClick={this.toggleCarousel} className="closeCarousel" aria-hidden="true"></div>
        </div>

        <Slider 
            fade={true}
            arrows={isMobile ? false : true}
            dots={true}
            asNavFor={this.state.nav1}
            ref={slider => (this.slider2 = slider)}
            slidesToShow={1}
            swipeToSlide={false}
            focusOnSelect={false}
            className="visibleSlider"
        >
            {carouselImages}
        </Slider>
      </div>
    );
  }
}

ScreenshotsCarousel.propTypes = {
    titleImage:  PropTypes.array ,
    descriptionImage: PropTypes.array
}

ScreenshotsCarousel.defaultProps = {
    titleImage:  [] ,
    descriptionImage: []
}

export default ScreenshotsCarousel
