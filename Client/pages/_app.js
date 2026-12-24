import React from "react";
import { textsOf, loadTexts } from "../lib/texts";
// Every style file of the site (src/styles/style-files.js) in one stylesheet, made by scripts/build-css.js
import "../generated/site.css";

// The site's styles and its "scroll to top" button name the root element of Gatsby, #___gatsby
// (layout.css keeps the page from scrolling sideways with it), so the page gets an element with that id.
const Root = props => <div id="___gatsby" {...props} />;

export default function App({ Component, pageProps }) {
  const { pageContext } = pageProps;
  const locale = pageContext && pageContext.locale;
  const texts = pageContext && textsOf(locale);
  const isReady = !pageContext || Boolean(texts);
  const shown = React.useRef(null);
  const [, redraw] = React.useState(0);

  React.useEffect(() => {
    if (isReady) return;
    // The address is already the new one: if its texts do not come, the browser loads the page itself
    loadTexts(locale).then(() => redraw(count => count + 1), () => { if (shown.current) window.location.reload(); });
  }, [isReady, locale]);

  if (isReady) {
    // The key makes React build the page anew on every change of address, as Gatsby does. Without it a
    // change of language keeps the page component, and the component keeps the texts of the old language.
    shown.current = pageContext
      ? <Component key={`${locale} ${pageContext.originalPath}`} {...pageProps} pageContext={{ ...pageContext, data: [{ content: texts, ns: "common" }] }} />
      : <Component {...pageProps} />;
  }
  // Without texts the old page stays until they come; on the first page that is the HTML from the server
  return shown.current ? <Root>{shown.current}</Root> : <Root suppressHydrationWarning dangerouslySetInnerHTML={{ __html: "" }} />;
}
