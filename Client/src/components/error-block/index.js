import React from "react";
import classNames from "classnames";
import Text from '../text';
import styles from "./error-block.module.scss";

function ErrorBlock(props){
    return(
        <div className={classNames(styles.errorBlock, props.className)}>
            <Text color="#FE1646" fontSize={13} fontWeight={500}>{props.children}</Text>
        </div>
    )
}

export default ErrorBlock;