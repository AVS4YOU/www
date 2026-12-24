import React from 'react';
import classNames from "classnames";

import Text from '../text'
import tokens from "../../styles/tokens";
import styles from "./review-carousel-item.module.scss";

// react-slick gives a slide its own style and tabIndex, so what is not named here goes on to the div
const ReviewCarouselItem = ({ name, avatar, revHeader, revText, className, style, ...rest }) => {
    return(
        <div className={classNames(styles.item, "rewWrapper", className)} name={name} style={{ "--avatar": `url("${avatar}")`, ...style }} {...rest}>
            <div className="quote">
                <div className="avatar"></div>
                <Text className="name" color={tokens.textGreyS} fontSize={16}>{name}</Text>
            </div>
            <div className="rewTextWrapper">
                <Text fontWeight={600} fontSize={30} color={tokens.textBlack} className="reviewHeader">{revHeader}</Text>
                <Text className="reviewText" color={tokens.textReviews}>{revText}</Text>
            </div>
        </div>
    )
}

export default ReviewCarouselItem;
