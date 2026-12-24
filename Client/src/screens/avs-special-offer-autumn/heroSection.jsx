import React from "react";

import Link from '../../components/link';
import leaves1 from '../../images/avs-special-offer-autumn/leaves1.png'
import leaves2 from '../../images/avs-special-offer-autumn/leaves2.png'
import products from '../../images/avs-special-offer-autumn/products.png'
import title from '../../images/avs-special-offer-autumn/grab70.png'
import desc from '../../images/avs-special-offer-autumn/on-avs4you.png'
import desc2 from '../../images/avs-special-offer-autumn/multimedia-suite.png'
import leaf3 from "../../images/avs-special-offer-autumn/leaf3.png";
import leaf4 from "../../images/avs-special-offer-autumn/leaf4.png";
import leaf5 from "../../images/avs-special-offer-autumn/leaf5.png";
import leaf7 from "../../images/avs-special-offer-autumn/leaf7.png";
import leaf8 from "../../images/avs-special-offer-autumn/leaf8.png";
import leaf9 from "../../images/avs-special-offer-autumn/leaf9.png";
import leaf10 from "../../images/avs-special-offer-autumn/leaf10.png";
import styles from "./heroSection.module.scss";

export const HeroSection = () => {
    return (
        <section className={styles.heroSection}>
            <div className={styles.heroSectionContainer}>
                <div className={styles.heroSectionContent}>
                    <div>
                        <span className={styles.heroSectionDesc1}>Special Offer</span>
                        <div className={styles.heroSectionSale}>
                            <img className={styles.heroSectionSaleImg} src={title}/>
                            <img className={styles.heroSectionSaleImg} src={desc}/>
                            <img className={styles.heroSectionSaleImg} src={desc2}/>
                            <Link to="/register.aspx" className="buy-now" id="buy-now1_special-offer-autumn">
                                Buy NOW
                            </Link>
                        </div>
                    </div>
                </div>
                <img className={styles.heroSectionProducts} src={products}/>
                <img className={`${styles.heroSectionLeaves} leaves1`} src={leaves1}/>
                <img className={`${styles.heroSectionLeaves} leaves2`} src={leaves2}/>
            </div>
            <img className={`${styles.specialOfferLeaf} leaf3`} src={leaf3}/>
            <img className={`${styles.specialOfferLeaf} leaf4`} src={leaf4}/>
            <img className={`${styles.specialOfferLeaf} leaf5`} src={leaf5}/>
            <img className={`${styles.specialOfferLeaf} leaf6`} src={leaf3}/>
            <img className={`${styles.specialOfferLeaf} leaf7`} src={leaf7}/>
            <img className={`${styles.specialOfferLeaf} leaf8`} src={leaf8}/>
            <img className={`${styles.specialOfferLeaf} leaf9`} src={leaf9}/>
            <img className={`${styles.specialOfferLeaf} leaf10`} src={leaf10}/>
        </section>
    )
}
