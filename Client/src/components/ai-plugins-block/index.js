import React from 'react';
import classNames from "classnames";
import PropTypes from 'prop-types';
import Text from '../text';
import ImageGQL from '../image-gql';
import tokens from "../../styles/tokens";
import styles from "./ai-plugins-block.module.scss";

const Feature = ({ title, text, as }) => (
    <div className="aiFeature">
        <Text className="aiFeatureTitle" as={as} fontSize={28} fontWeight={700} color={tokens.textBlack}>{title}</Text>
        <Text className="aiFeatureText" fontSize={18} fontWeight={400} color={tokens.textBody}>{text}</Text>
    </div>
);

const AiPluginsBlock = (props) => {
    const {
        id, layout = 'split', newText, title, titleAs = 'h3', intro, introInline = false,
        features = [], featureAs = 'h4', note, imageName, imageAlt,
        marketplaceText, marketplaceHref = 'https://avs4you.github.io/', marketplaceId, marketplaceAsLink = false,
    } = props;

    const solo = features.length === 0 && !note;
    const newBadge = newText && <Text className="aiNew" as="span" fontSize={18}>{newText}</Text>;

    const head = introInline
        ? (
            <div className="aiHeadBlock">
                <div className="aiHead inline">
                    {newBadge}
                    <Text className="aiIntro aiIntroInline" fontSize={18} fontWeight={700} color={tokens.textBody}>{intro}</Text>
                </div>
            </div>
        )
        : (
            <div className={solo ? 'aiHeadBlock solo' : 'aiHeadBlock'}>
                <div className="aiHead">
                    {newBadge}
                    {title && <Text className="aiTitle" as={titleAs} fontSize={28} fontWeight={700} color={tokens.textBlack}>{title}</Text>}
                </div>
                {intro && <Text className="aiIntro" fontSize={18} fontWeight={400} color={tokens.textBody}>{intro}</Text>}
            </div>
        );

    const noteNode = note && <Text className="aiNote" fontSize={14} fontWeight={400} color={tokens.textMuted}>{note}</Text>;

    const action = marketplaceText && marketplaceHref && (
        <div className="aiAction">
            <a
                id={marketplaceId}
                className={marketplaceAsLink ? 'aiTextLink' : 'aiButton'}
                href={marketplaceHref}
                target="_blank"
                rel="noreferrer noopener"
            >
                {marketplaceText}
            </a>
        </div>
    );

    const renderFeatures = (list) => list.map((feature) => (
        <Feature key={feature.title} title={feature.title} text={feature.text} as={featureAs} />
    ));

    if (layout === 'wide') {
        const half = Math.ceil(features.length / 2);
        const right = features.slice(half);
        const last = right.length > 0 ? right[right.length - 1] : null;
        return (
            <div className={`${styles.block} wide`} id={id}>
                {head}
                <div className="aiColumns">
                    <div className="aiColumn">{renderFeatures(features.slice(0, half))}</div>
                    <div className="aiColumn">
                        {renderFeatures(right.slice(0, -1))}
                        {/* the footnote belongs to the last feature, so it sits right under it */}
                        {last && (
                            <div>
                                <Feature title={last.title} text={last.text} as={featureAs} />
                                {noteNode}
                            </div>
                        )}
                    </div>
                </div>
                {imageName && <ImageGQL className="aiWideImage" imageName={imageName} alt={imageAlt || title} />}
                {action}
            </div>
        );
    }

    return (
        <div className={classNames(styles.block, solo ? 'split solo' : 'split')} id={id}>
            <div className="aiText">
                {head}
                {features.length > 0 && <div className="aiFeatures">{renderFeatures(features)}</div>}
                {noteNode}
                {action}
            </div>
            <div className="aiMedia">
                <div className="aiImage">
                    <ImageGQL imageName={imageName} alt={imageAlt || title} />
                </div>
            </div>
        </div>
    );
};

AiPluginsBlock.propTypes = {
    id: PropTypes.string,
    layout: PropTypes.oneOf(['split', 'wide']),
    newText: PropTypes.string,
    title: PropTypes.string,
    titleAs: PropTypes.string,
    intro: PropTypes.node,
    introInline: PropTypes.bool,
    features: PropTypes.arrayOf(PropTypes.shape({
        title: PropTypes.string,
        text: PropTypes.string,
    })),
    featureAs: PropTypes.string,
    note: PropTypes.string,
    imageName: PropTypes.string,
    imageAlt: PropTypes.string,
    marketplaceText: PropTypes.string,
    marketplaceHref: PropTypes.string,
    marketplaceId: PropTypes.string,
    marketplaceAsLink: PropTypes.bool,
};

export default AiPluginsBlock;
