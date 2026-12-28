import Cookies from "universal-cookie";

// A visitor sent by a RegNow affiliate has "=regnow:<id>:" in the cookie Site_Tracing: the buy link
// then leads to the ShareIt cart with that id, so that the affiliate gets the commission.
const regExp = /=regnow:(.*):/;

// The products of the ShareIt shop.
export const UNLIMITED = "300919255";
export const ONE_YEAR = "300919254";

// `href` is the link for everybody else, also for a visitor whose cookie names no RegNow affiliate.
const affiliateHref = (href, product = UNLIMITED) => {
  const siteTracing = new Cookies().get("Site_Tracing");
  const affiliate = typeof siteTracing === "string" && siteTracing.match(regExp);

  return affiliate
    ? `https://order.shareit.com/cart/add?vendorid=200281390&PRODUCT[${product}]=1&languageid=1&currency=USD&affiliate=${affiliate[1]}`
    : href;
};

export default affiliateHref;
