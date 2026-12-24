// What gatsby-ssr.js, gatsby-plugin-google-fonts and gatsby-plugin-styled-components do in Gatsby
import Document, { Html, Head, Main, NextScript } from "next/document";
import { ServerStyleSheet } from "styled-components";

// The same address as gatsby-plugin-google-fonts writes. No "display=swap": with it the text is first
// drawn in a fallback font and then jumps when Open Sans arrives.
const FONTS = "https://fonts.googleapis.com/css?family=Open+Sans:200,300,400,400i,500,600,700,800";

export default class SiteDocument extends Document {
  static async getInitialProps(ctx) {
    const sheet = new ServerStyleSheet();
    const renderPage = ctx.renderPage;
    try {
      ctx.renderPage = () => renderPage({ enhanceApp: App => props => sheet.collectStyles(<App {...props} />) });
      const initialProps = await Document.getInitialProps(ctx);
      return { ...initialProps, styles: <>{initialProps.styles}{sheet.getStyleElement()}</> };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html>
        <Head>
          <link href={FONTS} rel="stylesheet" />
        </Head>
        <body className="avs4you-body">
          <Main />
          <NextScript />
          <noscript>
            <iframe src="https://www.googletagmanager.com/ns.html?id=GTM-WMB2TZX" height="0" width="0" style={{ display: "none", visibility: "hidden" }}></iframe>
          </noscript>
        </body>
      </Html>
    );
  }
}
