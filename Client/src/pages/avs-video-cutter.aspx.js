import React from "react";

import withI18next from "../components/withI18next";
import Layout from "../components/layout";
import ReviewsSection from "../components/reviewsSection";
import {
    GuideSection,
    HeroSection,
    UsageSection,
    FeaturesSection,
} from '../screens/avs-video-cutter'


const AvsVideoCutter = (props) => {

    return (
        <Layout
            className="avs-video-maker"
            pageContext={props.pageContext}
            t={props.t}
            title={props.t("videoCutterMetaTitle")}
            metaDescription={props.t("videoCutterMetaDescription")}
            metaKeywords=""
            isTinyFooter
            headerIsDisabled
        >
            <HeroSection t={props.t}/>
            <GuideSection t={props.t} />
            <FeaturesSection t={props.t} />
            <UsageSection t={props.t} />
            <ReviewsSection t={props.t} look="dark" />
        </Layout>
    );
};
export default withI18next({ns: "common"})(AvsVideoCutter);
