import React from "react";
import NextLink from "next/link";
import styled, { createGlobalStyle, css } from "styled-components";
import Text from "../text";
import SingleCell from "../single-cell";
import ImageGQL from "../image-gql";
import Layout from "../layout";
import BenefitsCarousel from "../benefits-carousel";
import Logo from "../../images/common/logo.svg";
import affiliateHref from "../../affiliate-href";
import tokens from "../../styles/tokens";

// The parts of the pages a program opens after it is installed (/installed-*.aspx). Their styles are
// the mixins of `styles/installed-pages.less`. `name` is the page name without "installed-"; the ids
// of the links are made from it. Texts come from the page, already translated:
// `scripts/check-i18n.js` finds a key only in a direct t("...") call.

const FixStyles = createGlobalStyle`
    .fix-style1 {
      padding-top: 0 !important;
    }
`

const LogoWrapper = styled.div`
    width: 69px;
    height: 60px;
    display: table;
    &>img{
        position: absolute;
        top: 0;
        bottom: 0;
        margin: auto;
    }
`;

const OfferLink = styled.a`
  background-color: ${tokens.blueCyan};
  color: ${tokens.textOnDark};
  text-decoration: none;
  padding: 6px 18px;
  margin: auto;
  font-size: ${tokens.fontSize17};
  letter-spacing: 1.5px;
  font-weight: ${tokens.fontWeightRegular};
  
  &:hover {
    text-decoration: none;
  }
`

const largeBuyLink = css`
  font-size: ${tokens.fontSize22};
  text-transform: uppercase;
  font-weight: 100;
`

const BuyLink = styled.a`
  background-color: ${tokens.blueCyan};
  color: ${tokens.textOnDark};
  text-decoration: none;
  padding: 12px 50px 12px;
  border-radius: ${tokens.radiusMd};
  margin: auto;
  letter-spacing: 1.5px;
  ${props => props.isSmall ? `font-weight: ${tokens.fontWeightRegular};` : largeBuyLink}

  &:hover {
    text-decoration: none;
  }
`

const DownloadLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${tokens.fontSize17};
  color: ${tokens.textOnDark};
  text-transform: uppercase;
  background-color: ${tokens.blueCyan};
  width: 100%;
  height: 48px;
  text-align: center;
  white-space: nowrap;
`

// The page frame. `children` is a function that gets the link of the "buy" buttons; `source` marks
// the orders that come from this page.
export class InstalledPage extends React.PureComponent {
  constructor(props) {
    super(props);

    this.state = {
      hrefUnlim: props.t("defaultHrefUnlim") + `&SRC=ThanksInstallation_${props.source}_${props.t("en")}`,
      documentLoaded: false,
    };
  }

  componentDidMount() {
    // The cookies are read after the first render: the built page has the links for everybody, and React
    // changes a link of the built page only when the state changes
    this.setState({
      hrefUnlim: affiliateHref(this.state.hrefUnlim),
      documentLoaded: true
    })
  }

  render() {
    const { t, name, title, pageContext, children } = this.props;

    return (
      <Layout
        headerIsDisabled={true}
        className={`installed-${name}-page`}
        pageContext={pageContext}
        t={t}
        title={title}
        metaDescription={t("installedMetaDescription")}
        metaKeywords=""
      >
        {children(this.state.hrefUnlim)}
      </Layout>
    );
  }
}

const InstalledLogo = ({ id }) => (
  <LogoWrapper id={id} href="/">
    <img src={Logo} alt="avs4you logo"/>
  </LogoWrapper>
);

// The first screen: thanks, the offer and its price. Without `logoLinkId` the logo is not a link.
export const InstalledHeader = ({ t, name, hrefUnlim, backgroundImage, logoLinkId, logoId, isLogoFirst, heading, program, subtitle, subtitleAs = "h3", subtitleStyle, isBuyLinkSmall }) => {
  const picture = <ImageGQL className="installedSuper" imageName="installed-video-editor-super.png" style={{margin: "auto"}}/>;

  return (
    <div className="header">
      <FixStyles />
      <ImageGQL className="headerBackgroundImage" imageName={backgroundImage} style={{position: "absolute"}}/>
      <div className="header__body">
        {!isLogoFirst && picture}
        <div className="avs-logo">
          {logoLinkId
            ? <NextLink className="headerLogo" href="/" prefetch={false} id={logoLinkId}><InstalledLogo id={logoId}/></NextLink>
            : <InstalledLogo id={logoId}/>}
        </div>
        {isLogoFirst && picture}
        <Text as="h1" className="header__heading installed">{heading} <br /> {program}</Text>
        <table style={{margin: '0 auto'}}>
          <SingleCell>
            <OfferLink id={`exclusive-offer-only-today_installed-${name}`} href={t(hrefUnlim)}>
              {t("Exclusive Offer Only Today")}
            </OfferLink>
          </SingleCell>
        </table>
        <Text as={subtitleAs} className="header__subtitle installed" style={subtitleStyle}>{subtitle}</Text>
        {/* the two prices are table cells by their style; a div draws the table around them */}
        <div className="header__price__block" style={{display: 'table', borderSpacing: 2}}><Text as="h4" className="header__price">{t("199")}</Text>
        <Text as="h4" className="header__new__price">{t("590")}</Text></div>
        <table style={{margin: '0 auto'}}>
          <SingleCell>
            <BuyLink id={`buy-now_installed-${name}`} href={t(hrefUnlim)} isSmall={isBuyLinkSmall}>
              {t("Buy now")}
            </BuyLink>
          </SingleCell>
        </table>
      </div>
    </div>
  );
};

// `benefits` is a list of [class name of the card, text]; other props go to the carousel.
export const InstalledBenefits = ({ t, benefits, ...carouselProps }) => (
  <div className="body-company">
    <Text as="h2" className="common__heading">{t("Your benefits")}</Text>
    <BenefitsCarousel className="benefitsCarousel" {...carouselProps}>
      {benefits.map(([card, text]) => (
        <div className={`carouselItem ${card}`} key={card}>
          <Text>{text}</Text>
        </div>
      ))}
    </BenefitsCarousel>
    <div className="screenshotImageBlock"></div>
  </div>
);

// The four other programs, as gifts: the page puts `GiftProgram` blocks inside.
export const GiftPrograms = ({ t, children }) => (
  <div className="contact-body">
    <div className="contact-body__max-width">
      <Text as="h2" className="common__heading">
        + {t("Get 4 professional multimedia programs as a gift")}
      </Text>
      <div className="contact-body__wrapper">
        {children}
      </div>
    </div>
  </div>
);

export const GiftProgram = ({ t, id, href, style, title, description }) => (
  <div className="common-info-block">
    <div className="gift">{t("Gift")}</div>
    <div className="download-product fix-style1"><DownloadLink id={id} href={href} style={style}>{t("Download now")}</DownloadLink></div>
    <Text as="h4" className="common-info-block__headline">{title}</Text>
    <Text className="common-info-block__text">{description}</Text>
  </div>
);

const inkLink = { color: tokens.textInk };

export const HelpfulResources = ({ t, name, tipsId = `tips_installed-${name}`, knowledgeHref, tipsHref, supportHref }) => (
  <div className="resourcesTable" style={{margin: "auto"}}>
    <div className="helpful">{t("Helpful resources")}</div>
    <div className="knowledge">
      <div className="knowledgeIcon"><a id={`knowledge-center_installed-${name}`} href={knowledgeHref} style={inkLink}>{t("Knowledge center")}</a></div>
      <div className="tipsIcon"><a id={tipsId} href={tipsHref} style={inkLink}>{t("Tips tricks")}</a></div>
      <div className="questionIcon">
        {t("Got a question")}
        <br/>{t("Contact our")} <a id={`support-team_installed-${name}`} href={supportHref} style={inkLink}>{t("support team")}</a>
      </div>
    </div>
  </div>
);
