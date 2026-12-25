import React from "react";
import PropTypes from "prop-types";
import Head from "next/head";
import { getPageUrl } from "../../page-url";
import { GOOGLE_FONTS_URL } from "../promo-banners/campaigns";

// The <head> of every page: title, description, canonical and hreflang links, fonts of the seasonal banners.
// next/head reads the tags themselves: do not put them into a component of their own here.
const PageHead = ({ title, metaDescription, metaKeywords, pageContext }) => {
    // Address of this page in a locale: the same one for the canonical link and the hreflang links
    const pageUrl = (locale) => getPageUrl(pageContext.siteUrl, locale, pageContext.originalPath);

    return (
        <Head>
            <title>{title}</title>
            <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no"></meta>
            <meta httpEquiv="Cache-Control" content="no-store, no-cache, must-revalidate, max-age=0" />
            <meta httpEquiv="Pragma" content="no-cache" />
            <meta httpEquiv="Expires" content="0" />
            {metaDescription && <meta name="description" content={metaDescription}/>}
            {metaKeywords && <meta name="keywords" content={metaKeywords}/>}
            <link rel="canonical" href={pageUrl(pageContext.locale)}></link>
            <link rel="preconnect" href="https://fonts.googleapis.com"></link>
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"></link>

            {GOOGLE_FONTS_URL && <link rel="preload" as="style" href={GOOGLE_FONTS_URL}></link>}
            {GOOGLE_FONTS_URL && <link href={GOOGLE_FONTS_URL} rel="stylesheet" media="all"></link>}
            {pageContext.availableLocales.map(({ value, hreflang }) => (
                <link rel="alternate" key={hreflang} href={pageUrl(value)} hrefLang={hreflang}></link>
            ))}
            <link rel="alternate" href={pageUrl("en")} hrefLang="x-default"></link>
        </Head>
    );
};

PageHead.propTypes = {
    title: PropTypes.string,
    metaDescription: PropTypes.string,
    metaKeywords: PropTypes.string,
    pageContext: PropTypes.object.isRequired,
};

export default PageHead;
