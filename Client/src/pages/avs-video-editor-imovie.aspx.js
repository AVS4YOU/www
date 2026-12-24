import React from "react";

import withI18next from "../components/withI18next";
import Layout from "../components/layout";
import ReviewsSection from "../components/reviewsSection";
import {FeaturesSection, HeroSection} from "../screens/avs-video-editor-imovie";

const AvsVideoEditorImovie = ({pageContext, t}) => {
    return (
        <Layout
            className="avs-video-editor"
            pageContext={pageContext}
            t={t}
            title={t("imovieAlternativeMetaTitle")}
            metaDescription={t("imovieAlternativeMetaDescription")}
            metaKeywords=""
            isTinyFooter
            showBanner={false}
            headerIsDisabled={true}
        >
            <HeroSection t={t}/>
            <FeaturesSection t={t}/>
            <ReviewsSection t={t} look="light" heading="Our customers say"/>
        </Layout>
    )
}

export default withI18next({ns: "common"})(AvsVideoEditorImovie);
