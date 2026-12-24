import React from "react";
import styles from "./product-pages-wrapper.module.scss";

const ProductPagesWrapper = ({children }) => {
    return (
        <div className={styles.pageWrapper}>
              {children}
        </div>
    )
}

export default ProductPagesWrapper
