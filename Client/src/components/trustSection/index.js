import React from "react";
import { Star} from "../../images/video-editing/icons";
import users from '../../images/video-editing/users.webp'
import Text from "../text";
import {TrustSectionCarousel} from "../trustSectionCarousel";
import { SHOW_GARTNER_REVIEWS } from "../gartner-snippet";
import tokens from "../../styles/tokens";
import styles from "./trustSection.module.scss";

export const TrustSection = () => {
    return (
        <section className={`${styles.section} trust-section`}>
            <div className={`${styles.container} trust-section__container`}>
                <div className={styles.users}>
                    <div className={styles.stars}>
                        <Star/>
                        <Star/>
                        <Star/>
                        <Star/>
                        <Star/>
                    </div>
                    <div style={{textAlign: 'center'}}>
                        <Text
                            display="inline"
                            fontSize={24}
                            fontWeight={700}
                            color={tokens.textOnDark}
                            className="trust-section__title"
                        >Trusted by </Text>
                        <Text
                            display="inline"
                            fontSize={24}
                            fontWeight={700}
                            color={tokens.brandOrange}
                            className="trust-section__title"
                        >20,000,000 </Text>
                        <Text
                            display="inline"
                            fontSize={24}
                            fontWeight={700}
                            color={tokens.textOnDark}
                            className="trust-section__title"
                        >happy users</Text>
                    </div>
                </div>
                <img className={styles.image} src={users}/>
                <Text
                    fontSize={18}
                    fontWeight={600}
                    color={tokens.textMuted}
                    className="trust-section__reviews"
                >421937 Reviews</Text>
                {SHOW_GARTNER_REVIEWS && <TrustSectionCarousel />}
            </div>
        </section>
    )
}
