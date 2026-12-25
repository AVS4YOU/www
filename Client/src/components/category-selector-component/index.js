import React, { memo } from 'react';
import classNames from "classnames";
import Text from '../text';
import styles from "./category-selector-component.module.scss";

const CategorySelectorComponent = ({
    widthButtonsWrapper = 480,
    ...rest
}) => {
    const props = { widthButtonsWrapper, ...rest };

    const renderButtons = props.buttonNames.map((item, index) => (
        <div id={index} className={classNames(styles.button, index === props.currentContentIndex && [styles.selected, "selected"], "top-button")} key={index + "-CategorySelectorButton"} onClick={props.onClick}>
            <Text className="selectorText">{item}</Text>
        </div>
    ));

    return(
        // a click between the buttons reaches onClick too
        <div className={`${styles.selector} top-selector-buttons-wrapper`} onClick={props.onClick}>
            {renderButtons}
        </div>
    )
}

export default memo(CategorySelectorComponent);
