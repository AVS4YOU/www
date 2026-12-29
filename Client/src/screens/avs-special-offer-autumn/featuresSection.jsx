import React from "react";

import icon1 from '../../images/avs-special-offer/secure-icon.webp'
import icon2 from '../../images/avs-special-offer/support-icon.webp'
import icon3 from '../../images/avs-special-offer/updates-icon.webp'
import icon4 from '../../images/avs-special-offer/market-icon.webp'
import icon5 from '../../images/avs-special-offer/customers-icon.webp'
import line from '../../images/avs-special-offer/line-why-choose-block.webp'
import lineMD from '../../images/avs-special-offer/line-why-choose-block@768px.webp'
import lineSM from '../../images/avs-special-offer/line-why-choose-block@375px.webp'
import styles from "./featuresSection.module.scss";

const list = [
    {
        title: '100% Secure',
        icon: icon1,
    },
    {
        title: 'Free support',
        icon: icon2,
    },
    {
        title: 'Free updates',
        icon: icon3,
    },
    {
        title: '20+ years on the market',
        icon: icon4,
    },
    {
        title: '20M happy customers',
        icon: icon5,
    },
]

export const FeaturesSection = () => {
    return (
        <section className={styles.featuresSection}>
            <div className={styles.featuresSectionContainer}>
                <div className={styles.featuresSectionContent}>
                    <div className={styles.featuresSectionTitleWrapper}>
                        <h2 className={styles.featuresSectionTitle}>Why Choose AVS4YOU</h2>
                    </div>
                    <ul className={styles.featuresSectionList}>
                        {
                            list.map(item => (
                                <li className={styles.featuresSectionItem} key={item.title}>
                                    <img className={styles.featuresSectionItemImg} src={item.icon}/>
                                    <h3 className={styles.featuresSectionItemTitle}>{item.title}</h3>
                                </li>
                            ))
                        }
                    </ul>
                    <img className={styles.featuresSectionLine}
                        src={line}
                    />
                    <img className={styles.featuresSectionLine}
                        src={lineMD}
                    />
                    <img className={styles.featuresSectionLine}
                        src={lineSM}
                    />
                </div>
            </div>
        </section>
    )
}
