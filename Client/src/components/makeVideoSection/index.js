import React from "react";
import {SectionTitle} from "../sectionTitle";
import {MakeVideSectionCarousel} from "../makeVideSectionCarousel";
import tokens from "../../styles/tokens";
import styles from "./makeVideoSection.module.scss";

export const MakeVideoSection = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <SectionTitle
                    title="Make Your Video Shine"
                    desc="Add some flair to the footage with 3D captions, themed stickers, a rich library of effects and transitions."
                    className="make-video-section__header"
                    maxWidth="456px"
                    color={tokens.textBlack}
                />
                <MakeVideSectionCarousel />
            </div>
        </section>
    )
}
