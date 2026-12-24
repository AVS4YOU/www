import React from "react";
import Text from "../text";
import styles from "./getStartedSection.module.scss";

export const GetStartedSection = () => {
    return (
        <div className={styles.section}>
            <Text className="get-started-section__title">
                Ready to make your own video?
            </Text>
            <a id="get-started_video-editing" className={`${styles.button} get-started-section__button`} href="https://downloads.avs4you.com/distributives/AVSVideoEditor_x64.exe">
                Get started!
            </a>
        </div>
    )
}
