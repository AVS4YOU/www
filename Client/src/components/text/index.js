import React from 'react';
import PropTypes from "prop-types";
import classNames from "classnames";
import styles from "./text.module.scss";

// The values without a prop are in text.module.scss
const Text = ({
    as: Tag = "p",
    fontSize,
    color,
    fontWeight,
    textTransform,
    lineHeight,
    display,
    align,
    arrow = false,
    arrowColor,
    arrowDeg,
    className,
    style,
    children,
    ...rest
}) => {
    const values = {
        "--text-size": fontSize && fontSize + "px",
        "--text-color": color,
        "--text-weight": fontWeight,
        "--text-transform": textTransform,
        "--text-line-height": lineHeight,
        "--arrow-color": arrow && arrowColor,
        "--arrow-turn": arrow && arrowDeg && arrowDeg + "deg",
    };
    Object.keys(values).forEach(name => { if (!values[name]) delete values[name]; });

    return (
        <Tag
            className={classNames(styles.text, styles[display], styles[align], arrow && styles.arrow, className)}
            style={{ ...values, ...style }}
            {...rest}
        >
            {children}
        </Tag>
    );
};

Text.propTypes = {
    fontSize: PropTypes.number,
    color: PropTypes.string,
    fontWeight: PropTypes.number,
    textTransform: PropTypes.string,
    display: PropTypes.oneOf(["inline"]),
    lineHeight: PropTypes.string,
    align: PropTypes.oneOf(["left", "center", "right"]),
    arrow: PropTypes.bool,
    arrowColor: PropTypes.string,
};

export default Text;
