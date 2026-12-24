// Every style file of the site in one stylesheet, as Gatsby loads them (scripts/build-css.js)
import "../generated/site.css";

// The site's styles and its "scroll to top" button name the root element of Gatsby, #___gatsby
// (layout.css keeps the page from scrolling sideways with it), so the page gets an element with that id.
// The key makes React build the page anew on every change of address, as Gatsby does. Without it a
// change of language keeps the page component, and the component keeps the texts of the old language.
export default function App({ Component, pageProps }) {
  const { locale, originalPath } = pageProps.pageContext || {};
  return (
    <div id="___gatsby">
      <Component key={`${locale} ${originalPath}`} {...pageProps} />
    </div>
  );
}
