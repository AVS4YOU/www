import React from "react";

import {Photos, Musics, Share,} from "../../images/avs-slideshow-maker/illustrations";
import styles from "./stepsSection.module.scss";

const data = [
    {
        id: 1,
        illustration: <Photos style={{opacity: 0.9}} />,
        title: 'Import your photos'
    },
    {
        id: 2,
        illustration: <Musics />,
        title: 'Add music and text'
    },
    {
        id: 3,
        illustration: <Share />,
        title: 'Export and share'
    },
]

export const StepsSection = ({t}) => {
    return (
        <section className={styles.stepsSection}>
            <h2 className={styles.stepsSectionTitle}>{t("Create slideshows in 3 easy steps")}</h2>
            <ul className={styles.stepsSectionCardsList}>
                {
                    data.map((card, index) => (
                        <li className={styles.stepsSectionCard} key={card.id}>
                            {card.illustration}
                            <h3 className={styles.stepsSectionCardTitle}>{index + 1}. {t(card.title)}</h3>
                        </li>
                    ))
                }
            </ul>
        </section>
    )
}
