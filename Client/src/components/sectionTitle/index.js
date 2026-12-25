import React from "react";
import classNames from "classnames";
import PropTypes from "prop-types";
import styles from "./sectionTitle.module.scss";

export const SectionTitle = (props) => {
    const {
        title,
        color,
        desc,
        maxWidth,
        className,
    } = props;
    return (
        <div className={classNames(styles.wrapper, className)} style={{ color, "--section-title-width": maxWidth }}>
            <h2 className={styles.title}>{title}</h2>
            {
                desc !== undefined && <p className={styles.desc}>{desc}</p>
            }
        </div>
    )
}

SectionTitle.propTypes = {
    title: PropTypes.string.isRequired,
    color: PropTypes.string,
    desc: PropTypes.string,
    maxWidth: PropTypes.string,
    className: PropTypes.string,
}
