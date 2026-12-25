import React from 'react';
import PropTypes from "prop-types";
import classNames from "classnames";
import Text from '../text';
import tokens from "../../styles/tokens";
import styles from "./button.module.scss";

const FILLS = ["blue", "orange", "white", "none"];

const Button = ({
    as: Tag = "a",
    fontSize,
    color = tokens.textOnDark,
    padding,
    border,
    // a name of FILLS; anything else gives the blue button with the hover of the orange one
    backgroundColor = "blue",
    backgroundColorHover,
    background = true,
    textTransform,
    textClassName,
    secondaryText,
    className,
    style,
    children,
    ...rest
}) => {
    const values = {};
    const classes = [];

    if (background) {
        classes.push(styles.filled, styles[FILLS.includes(backgroundColor) ? backgroundColor : "blue"]);
        if (backgroundColorHover !== "none") classes.push(backgroundColor === "blue" ? styles.hoverBlue : styles.hoverOrange);
        if (padding) values["--button-padding"] = padding;
        if (border) {
            classes.push(styles.bordered);
            values["--button-border"] = border;
        }
    }

    return (
        <Tag className={classNames(styles.button, classes, className)} style={{ ...values, ...style }} {...rest}>
            <Text className={textClassName} textTransform={textTransform} fontSize={fontSize} color={color}>
                {children}
            </Text>
            {secondaryText && <Text color={color} fontSize={12} align="center">{secondaryText}</Text>}
        </Tag>
    );
};

Button.propTypes = {
    fontSize: PropTypes.number,
    color: PropTypes.string,
    padding: PropTypes.string,
    border: PropTypes.string,
    // "none": the fill stays the same under the mouse
    backgroundColorHover: PropTypes.oneOf(["none"]),
    backgroundColor: PropTypes.string,
    // false: a plain link without fill and padding
    background: PropTypes.oneOfType([PropTypes.bool, PropTypes.string]),
    href: PropTypes.string,
    textClassName: PropTypes.string
};

export default Button;
