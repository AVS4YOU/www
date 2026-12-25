import React from "react";
import Text from "../text";
import {Illustration1, Illustration2, Illustration3, Illustration4} from "../../images/video-editing/illustrations";
import styles from "./featuresSection.module.scss";

export const FeaturesSection = () => {
    return (
        <section className={styles.section}>
            <div className={`${styles.container} features-section__container`}>
                <Text as="h2" className="features-section__title">Powerful Video Editing</Text>
                <ul className={`${styles.list} features-section__list`}>
                    <li className={`${styles.item} features-section__item`}>
                        <Illustration1/>
                        <Text className="features-section__item-desc">
                            Turn raw footage to polished final cut in minutes.
                        </Text>
                    </li>
                    <li className={`${styles.item} features-section__item`}>
                        <Illustration2/>
                        <Text className="features-section__item-desc">
                            Transfer video from DV/HDV cameras, webcams or VHS cameras. Capture full screen or select an
                            area to be recorded. It is possible to record video with sound or disable it if necessary.
                        </Text>
                    </li>
                    <li className={`${styles.item} features-section__item`}>
                        <Illustration3/>
                        <Text className="features-section__item-desc">
                            Delete unnecessary scenes with Trim and MutiTrim options. Get rid of the black bars with
                            Crop Scale and adjust the aspect ratio to your liking.
                        </Text>
                    </li>
                    <li className={`${styles.item} features-section__item`}>
                        <Illustration4/>
                        <Text className="features-section__item-desc">
                            Rotate video 90, 180 or 270 degrees and easily correct footage filmed upside down. Merge
                            several video files together by dragging and dropping them on the Timeline.
                        </Text>
                    </li>
                </ul>
            </div>
        </section>
    )
}
