// The style modules of the components that every page shows, in the order of the stylesheet. pages/_app.js imports
// this file right after the global styles, so these rules come before the module of any page or other component,
// which can then change a Text or a Button with a class of its own. A component stands after the ones it uses.
import "../components/text/text.module.scss";
import "../components/text/text.module.scss";
import "../components/button/button.module.scss";
