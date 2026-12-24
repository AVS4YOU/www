import React from 'react';
import classNames from "classnames";
import styles from "./page-content-wrapper.module.scss";

const PageContentWrapper = (props) => {
    return(
        <div className={classNames(styles.wrapper, props.className)}>
            {props.children}
        </div>
    )
}

export default PageContentWrapper
