import React, {useEffect, useState} from "react";

import withI18next from "../components/withI18next";
import Layout from "../components/layout";
import ReviewsSection from "../components/reviewsSection";
import {
    HeroSection,
    SpecsSection,
    MakeYourVideoSection,
    PowerSection,
    GetStartedSection,
    StepsSection,
    GlobalStyles,
    AvsVideoMakerContainer
} from '../screens/avs-video-maker'


const AvsVideoMaker = (props) => {
    const [isActive, setIsActive] = useState(true)

    console.log(isActive)

    const onResize = () => {
        setIsActive(window.innerWidth > 800)
    }
    useEffect(() => {
        onResize()
        window.addEventListener('resize', onResize)

        return () => window.removeEventListener('resize', onResize)
    }, []);

    return (
        <Layout
            className="avs-video-maker"
            pageContext={props.pageContext}
            t={props.t}
            title={props.t("videoMakerMetaTitle")}
            metaDescription={props.t("videoMakerMetaDescription")}
            metaKeywords=""
            isTinyFooter
            headerIsDisabled={isActive}
        >
            <GlobalStyles/>
            <HeroSection t={props.t}/>
            <AvsVideoMakerContainer>
                <ReviewsSection
                    t={props.t}
                    look="card"
                    title={["Over", "20,000,000", "of satisfied clients!"]}
                />
                <PowerSection t={props.t} />
                <StepsSection t={props.t} />
                <MakeYourVideoSection t={props.t} />
            </AvsVideoMakerContainer>
            <SpecsSection t={props.t} />
            <GetStartedSection t={props.t} />
        </Layout>
    );
};
export default withI18next({ns: "common"})(AvsVideoMaker);
