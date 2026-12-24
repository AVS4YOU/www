import React from "react";
import {SectionTitle} from "../sectionTitle";
import {CreatorsSectionCarousel} from "../creatorsSectionCarousel";
import tokens from "../../styles/tokens";
import styles from "./creatorsSection.module.scss";

export const CreatorsSection = () => {
    return (
        <section className={styles.section}>
            <SectionTitle title="Video Maker for All Creators" color={tokens.textBlack} className="creators-section__header" />
            <CreatorsSectionCarousel />
        </section>
    )
}
