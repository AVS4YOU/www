import React from "react";
import FeaturesCarousel from "../../../components/features-carousel";
import * as styled from "./featuresSectionCarousel.styled";
import features from './featuresSection.data'

const smallResponsive = [
    {breakpoint: 700, settings: {slidesToShow: 4}},
    {breakpoint: 680, settings: {slidesToShow: 3}},
    {breakpoint: 530, settings: {slidesToShow: 2}},
]

export const FeaturesSectionCarousel = ({t}) => (
    <FeaturesCarousel t={t} styled={styled} features={features} smallSlidesToShow={5} smallResponsive={smallResponsive}/>
)
