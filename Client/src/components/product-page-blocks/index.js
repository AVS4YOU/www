import React from "react";
import { Link as ScrollLink } from "react-scroll";
import Text from "../text";
import Button from "../button";
import ImageGQL from "../image-gql";
import PageContentWrapper from "../page-content-wrapper";
import HeaderDownloadButtons from "../header-download-buttons";
import DownloadScrollButton from "../download-scroll-button";
import ScrollUpButton from "../scroll-up-button";
import Star from "../../images/main-page/icons/star.svg";
import tokens from "../../styles/tokens";

// The blocks every program page is made of. They are styled by ProductPagesWrapper, so use them
// inside it. Texts come from the page, already translated: `scripts/check-i18n.js` finds a key
// only in a direct t("...") call.

// The first screen: background, name, description, download button and the picture of the program.
export const ProductHeader = ({ t, flag, title, description, descriptionAs, backgroundImage, image, imageStyle, mobileImageStyle, downloadHref, downloadId, windows }) => (
  <>
    <div className="headerBackground">
      <ImageGQL className="headerBackgroundImage" imageName={backgroundImage} style={{position: "absolute"}}/>
      <PageContentWrapper>
        <div id="headerContentWrapper" className="headerContentWrapper">
          {flag}
          <Text color={tokens.textOnDark} align="center" className="headerText" lineHeight="65px"
                fontSize={68} fontWeight={600} as="h1">{title}</Text>
          <Text color={tokens.textOnDark} align="center" className="headerDescription"
                as={descriptionAs} fontSize={24}>{description}</Text>
          <HeaderDownloadButtons
            t={t}
            mainHref={downloadHref}
            secondaryText={windows}
            backgroundColor="orange"
            mainPadding="12px 37px"
            margin="auto"
            id={downloadId}
          />
        </div>
      </PageContentWrapper>
      <ImageGQL className="headerImage" imageName={image} style={imageStyle} alt="header-image"/>
      <ImageGQL className="headerImage mobile" imageName={image} style={mobileImageStyle} alt="header-image-mobile"/>
    </div>
    <ScrollUpButton className="ScrollTopWrapper" ButtonClassName="ScrollTopMain"/>
  </>
);

ProductHeader.defaultProps = {
  descriptionAs: "h5",
  imageStyle: {maxWidth: "1564px"},
  mobileImageStyle: {maxWidth: "1564px"},
  windows: "Windows 11/10/8/7",
};

// The four links under the first screen. `page` is the end of their ids; without it they have none.
export const ScrollLinks = ({ t, page, reviewsDuration }) => {
  const link = (id, to, className, text, offset, duration) => (
    <ScrollLink id={page && `scroll-to-${id}_${page}`} to={to} spy={true} smooth={true} offset={offset}
                duration={duration} className={`scrollToButton ${className}`}>
      <Text color={tokens.textMuted} align="center">{text}</Text>
    </ScrollLink>
  );

  return (
    <div className="scrollLinksWrapper">
      {link("overview", "overview", "overview", t("Overview"), -70, 500)}
      {link("reviews", "reviews", "reviews", t("Reviews"), 0, reviewsDuration)}
      {link("screenshots-carousel", "screenshotsCarousel", "screentour", t("Screentour"), 0, 700)}
      {link("download-button", "downloadButton", "download", t("Download"), 0, 700)}
    </div>
  );
};

ScrollLinks.defaultProps = {
  reviewsDuration: 600,
};

export const TrustpilotButton = ({ t, id }) => (
  <Button className="trustButton" style={{margin: "auto", display: "table"}}
          href="https://www.trustpilot.com/review/www.avs4you.com" id={id} color={tokens.textOnDark}>
    {t("Review us on")} <img src={Star} alt="star" style={{filter: "brightness(5)"}}/> Trustpilot
  </Button>
);

const DownloadInfoRow = ({ name, children }) => (
  <div className="downloadInfoRow">
    <Text className="downloadInfoParam" color={tokens.textBlack} fontSize={16} fontWeight={700} align="right">{name}</Text>
    <Text className="downloadInfoText" color={tokens.textBlack} fontSize={16} fontWeight={500} align="left">{children}</Text>
  </div>
);

// Size, version and Windows versions of the program. `xpLink` adds the row about Windows XP / Vista.
export const DownloadInfo = ({ t, size, version, platforms, xpLink }) => (
  <div className="downloadInfoWrapper">
    <DownloadInfoRow name={t("File Size")}>{size}</DownloadInfoRow>
    <DownloadInfoRow name={t("Current Version")}>{version}</DownloadInfoRow>
    <DownloadInfoRow name={t("Platforms")}>{`${platforms} `}{t("(no Mac OS/ Linux support)")}</DownloadInfoRow>
    {xpLink && <DownloadInfoRow>{xpLink} — {t("dwn_col_xp_note")}</DownloadInfoRow>}
  </div>
);

DownloadInfo.defaultProps = {
  platforms: "Windows 11, 10, 8.1, 8, 7",
};

// The download button under the page content, with the link to the license agreement below it.
export const ProductDownloadButton = ({ t, id, href, licenseId }) => (
  <DownloadScrollButton
    id={id}
    className="buttonWrapper"
    href={href}
    to="headerContentWrapper"
    textDownload={t("download now")}
    textGetCoupon={t("get 5 coupon code")}
    textClicking={t("By clicking the Download button you agree to")}
    textLink={t("our End User License Agreement")}
    idLink={licenseId}
    toLink="/license-agreement.aspx"
  />
);

const Requirements = ({ header, rows }) => (
  <div>
    <Text className="requirementsHeader" fontSize={18} color={tokens.textBlack} fontWeight={600}>{header}</Text>
    {rows.map(([name, value], i) => (
      <div className="systemWrapper" key={i}>
        <Text className="pcComponents" as="span" color={tokens.textBlack} fontSize={16} fontWeight={700} align="right">{name}</Text>
        <Text as="span" color={tokens.textBlack} fontSize={16} fontWeight={500} align="left">{value}</Text>
      </div>
    ))}
  </div>
);

// `minimum` and `recommended` are lists of [name, value]. `noteMark` stands before the note about
// administrative permissions, `warningEnd` after the one about protected material.
export const TechnicalSpecification = ({ t, minimum, recommended, headingAs, style, noteMark, warningEnd }) => (
  <div className="technicalSpecificationWrapper" style={style}>
    <PageContentWrapper>
      <Text as={headingAs} className="headerSpecification" color={tokens.textBlack} fontSize={32} align="center"
            fontWeight={600}>{t("Technical specification")}</Text>
      <div className="specificationGrid">
        <Requirements header={t("MINIMUM SYSTEM REQUIREMENTS")} rows={minimum}/>
        <Requirements header={t("RECOMMENDED SYSTEM REQUIREMENTS")} rows={recommended}/>
      </div>
      <Text className="systemInfo" color={tokens.textBlack} fontSize={16}
            fontWeight={500}>{noteMark}{t("Administrative permissions for program installation and Internet connection for activation")}</Text>
      <div className="attentionBlock">
        <Text fontSize={16}
              fontWeight={500}>{t("Please note that AVS4YOU programs do not allow you to copy protected material You may use this software in copying material in which you own the copyright or have obtained permission to copy from the copyright owner")}{warningEnd}</Text>
      </div>
    </PageContentWrapper>
  </div>
);

TechnicalSpecification.defaultProps = {
  noteMark: "*",
};
