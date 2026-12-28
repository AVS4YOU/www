import React from "react";
import {SliderLeftArrow, SliderRightArrow} from "../../images/icons";

// The round arrow of a slick slider: nextArrow: <SliderArrow dir="right"/>. It turns grey on the
// last slide; slick passes the class that says so.
const SliderArrow = ({dir, ...props}) => {
    const Icon = dir === 'right' ? SliderRightArrow : SliderLeftArrow;

    return <Icon {...props} isDisabled={props.className.includes('disabled')}/>;
}

export default SliderArrow;
