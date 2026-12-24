import React from "react";
import FeaturesCarousel from "../../../components/features-carousel";
import features from './featuresSection.data'
import styles from "./featuresSectionCarousel.module.scss";

const smallResponsive = [
    {breakpoint: 700, settings: {slidesToShow: 4}},
    {breakpoint: 680, settings: {slidesToShow: 3}},
    {breakpoint: 530, settings: {slidesToShow: 2}},
]

export const FeaturesSectionCarousel = ({t}) => (
    <FeaturesCarousel t={t} styles={styles} features={features} smallSlidesToShow={5} smallResponsive={smallResponsive}/>
)
