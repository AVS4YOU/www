// Seasonal campaigns: every banner switch and the data of the banners.
// The banners are rendered by layout.js. Switch one here, never with display: none.

// Advent Calendar banner on top of every page. Hidden until the next Advent:
// before setting it to true, bring back the page it opens, src/pages/advent-calendar.aspx.js (removed in December 2026).
export const SHOW_ADVENT_BANNER = false;
// Black Friday "Wheel of Luck" banner and wheel. Hidden until the next Black Friday:
// set to true (and SHOW_ADVENT_BANNER to false) to bring them back.
export const SHOW_BLACK_FRIDAY = false;
// Halloween side banner (the tab on the right edge of every page). Hidden until the next Halloween:
// set to true to bring it back (check the coupon in halloweenBannerLinks first).
export const SHOW_HALLOWEEN_SIDE_BANNER = false;

// Fonts of the seasonal banners, each loaded only while its switch above is on. The font of the site,
// Open Sans, comes from pages/_document.js. With all switches off there is no stylesheet to link: null.
const BANNER_FONTS = [
    SHOW_HALLOWEEN_SIDE_BANNER && "family=Creepster",
    SHOW_BLACK_FRIDAY && "family=Sora:wght@700",
    SHOW_BLACK_FRIDAY && "family=Unbounded:wght@300;800",
].filter(Boolean);
export const GOOGLE_FONTS_URL = BANNER_FONTS.length > 0
    ? "https://fonts.googleapis.com/css2?" + [...BANNER_FONTS, "display=swap"].join("&")
    : null;

export const halloweenBannerLinks = {
    en: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    fr: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=fr&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    de: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=de&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    es: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=es&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    it: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=it&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    jp: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=JPY&LANGUAGES=ja&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    nl: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=nl&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    pt: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=USD&LANGUAGES=pt-br&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    pl: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=pl&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    zh: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=CNY&LANGUAGES=zh&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    da: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=EUR&LANGUAGES=da&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
    ko: "https://store.avs4you.com/order/checkout.php?PRODS=604132&QTY=1&CART=1&CARD=2&SHORT_FORM=1&CURRENCY=KRW&LANGUAGES=ko&ORDERSTYLE=nLW0m5S5iLk=&COUPON=Treat26&CLEAN_CART=ALL",
};
