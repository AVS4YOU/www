// The style modules of the components that every page shows, in the order of the stylesheet. pages/_app.js imports
// this file right after the global styles, so these rules come before the module of any page or other component,
// which can then change a Text or a Button with a class of its own. A component stands after the ones it uses.
import "../components/text/text.module.scss";
import "../components/text/text.module.scss";
import "../components/button/button.module.scss";
import "../components/page-content-wrapper/page-content-wrapper.module.scss";
import "../components/free-flag/free-flag.module.scss";
import "../components/scroll-up-button/scroll-up-button.module.scss";
import "../components/dropdown-element/dropdown-element.module.scss";
import "../components/menu-dropdown/menu-dropdown.module.scss";
import "../components/menu-item/menu-item.module.scss";
import "../components/burger-button/burger-button.module.scss";
import "../components/language-selector/language-selector.module.scss";
import "../components/menu-wrapper/menu-wrapper.module.scss";
import "../components/footer-item/footer-item.module.scss";
import "../components/footer/footer.module.scss";
import "../components/footer/tiny-footer.module.scss";
import "../components/cookie-message/cookie-message.module.scss";
import "../components/promo-banners/black-friday-banner.module.scss";
import "../components/promo-banners/advent-banner.module.scss";
import "../components/halloween-side-banner/halloween-side-banner.module.scss";
import "../components/exit-popup/exit-popup.module.scss";
import "../components/layout.module.scss";
