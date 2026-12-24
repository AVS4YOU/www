import React, {useState} from "react";
import cn from "classnames";

import steps from "./stepsSection.data";
import styles from "./stepsSection.module.scss";

const StepsSectionSteps = ({t}) => {
    const [activeStepIndex, setActiveStepIndex] = useState(0)

    const onClick = (idx) => {
        setActiveStepIndex(idx)
    }

    return (
        <div className={styles.stepsSectionSteps}>
            <div className={styles.stepsSectionStepsControlWrapper}>
                <ol className={styles.stepsSectionStepsControl}>
                    {
                        steps.map((step, idx) => (
                            <li
                                key={step.id}
                                className={cn(styles.stepsSectionStepsItem, cn({
                                    'active': idx === activeStepIndex,
                                    'active-mobile': idx <= activeStepIndex,
                                }))}
                                onClick={() => onClick(idx)}
                            >
                                <span className={styles.stepsSectionStepsItemIndex}>{idx}</span>
                                <h3 className={styles.stepsSectionStepsItemTitle}>{t(step.title)}</h3>
                                <p className={styles.stepsSectionStepsItemSubtitle}>{t(step.subtitle)}</p>
                            </li>
                        ))
                    }
                </ol>
                <p className={styles.stepsSectionStepsItemMobileSubtitle}>{t(steps[activeStepIndex].subtitle)}</p>
            </div>
            <div className={styles.stepsSectionStepsItemCardWrapper}>
                {
                    steps.map((step, idx) => (
                        <div
                            className={cn(styles.stepsSectionStepsItemCard, idx === activeStepIndex ? 'active' : undefined)}
                            key={step.id}
                        >
                            <video
                                autoplay muted loop
                                ref={(ref) => ref?.play()}
                                poster={step.poster}
                                className={`${styles.stepsSectionStepsItemCardImg} img`}
                            >
                                <source src={step.video}/>
                            </video>
                            <img
                                srcSet={`${step.elem2x}`}
                                src={step.elem}
                                className={`${styles.stepsSectionStepsItemCardElem} elem`}
                            />
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export const StepsSection = ({t}) => {
    return (
        <section className={styles.stepsSection}>
            <h2 className={styles.stepsSectionTitle}>{t('Make Your Video in 3 Steps')}</h2>
            <StepsSectionSteps t={t}/>
        </section>
    )
}
