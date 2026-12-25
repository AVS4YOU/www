import React, {useState} from "react";
import cn from 'classnames'

import steps from "./guideSection.data";
import styles from "./guideSection.module.scss";

const GuideSectionSteps = ({setStepIndex, stepIndex}) => {

    const onClick = (stepIndex) => {
        setStepIndex(stepIndex)
    }

    return (
        <div className={styles.guideSectionStepsWrapper}>
            <ol className={styles.guideSectionStepsList}>
                {
                    steps.map((step, idx) => (
                        <li className={styles.guideSectionStepsItem} key={step.id}>
                            <div
                                onClick={() => onClick(idx)}
                                className={cn(styles.guideSectionStepsItemBox, {'active': stepIndex >= idx})}
                            >{idx + 1}</div>
                        </li>
                    ))
                }
            </ol>
            <div className={styles.guideSectionStepsLineWrapper}>
                {
                    Array(steps.length - 1).fill(0).map((step, idx) => (
                        <span
                            key={idx}
                            className={cn(styles.guideSectionStepsLineSegment, {'active': stepIndex - 1 >= idx})}
                        />
                    ))
                }
            </div>
        </div>
    )
}

export const GuideSection = ({t}) => {
    const [stepIndex, setStepIndex] = useState(0)

    return (
        <section className={styles.guideSection}>
            <div className={styles.guideSectionContainer}>
                <h2 className={styles.guideSectionTitle}>
                    {t('How to Cut and Trim Video')}
                </h2>
                <GuideSectionSteps
                    stepIndex={stepIndex}
                    setStepIndex={setStepIndex}
                />
                <div>
                    {
                        steps.map((step, idx) => (
                            <div
                                key={step.id}
                                className={cn(styles.guideSectionCard, {'active': idx === stepIndex})}
                            >
                                <h3 className={styles.guideSectionCardTitle}>{t(step.title)}</h3>
                                <img className={styles.guideSectionCardImg}
                                    src={step.img.img1x}
                                    srcSet={`${step.img.img2x} 2x`}
                                />
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}
