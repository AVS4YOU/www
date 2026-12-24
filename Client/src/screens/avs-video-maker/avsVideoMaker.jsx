import React from "react";
import tokens from "../../styles/tokens";
import styles from "./avsVideoMaker.module.scss";

// The page moves the parts of the header, which is outside of it. A module can only reach what is under one of its own
// classes, so these rules are a style element that stands while the page is shown.
const headerStyles = `
    .header-wrapper {
        padding: 0 40px;
    }

    .mobileBlock {
        right: 40px !important;
    }

    @media screen and (max-width: ${tokens.bp400}) {
        .mobileBlock {
            right: 16px !important;
        }

        .header-wrapper {
            padding: 0 16px;
        }
    }
`;

export const GlobalStyles = () => <style>{headerStyles}</style>;

export const AvsVideoMakerContainer = ({children}) => (
    <div className={styles.avsVideoMakerContainer}>{children}</div>
)
