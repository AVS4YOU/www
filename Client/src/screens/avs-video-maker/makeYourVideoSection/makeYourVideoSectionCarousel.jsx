import React from "react";
import FeaturesCarousel from "../../../components/features-carousel";
import features from './makeYourVideoSection.data'
import styles from "./makeYourVideoSectionCarousel.module.scss";

const smallResponsive = [
    {breakpoint: 1250, settings: {slidesToShow: 5}},
    {breakpoint: 1050, settings: {slidesToShow: 4}},
    {breakpoint: 680, settings: {slidesToShow: 3}},
    {breakpoint: 530, settings: {slidesToShow: 2}},
]

export const MakeYourVideoSectionCarousel = ({t}) => (
    <FeaturesCarousel t={t} styles={styles} features={features} smallSlidesToShow={6} smallResponsive={smallResponsive}/>
)
