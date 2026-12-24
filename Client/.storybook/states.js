// States of a story that do not come from the properties of the component.

// A narrow screen: export const Phone = { ...Base, ...onPhone };
export const onPhone = { globals: { viewport: { value: "phone", isRotated: false } } };
export const onLaptop = { globals: { viewport: { value: "laptop", isRotated: false } } };
export const onTablet = { globals: { viewport: { value: "tablet", isRotated: false } } };

const PHONE_BROWSER = "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36";

// Some components look at the name of the browser and not at the width: a phone gets a coupon instead of an installer
export const inPhoneBrowser = {
  ...onPhone,
  beforeEach: () => {
    Object.defineProperty(navigator, "userAgent", { value: PHONE_BROWSER, configurable: true });
    return () => delete navigator.userAgent;
  },
};

// The answer of the forms API, without a request: { beforeEach: formsAnswer(200) }, or 500 for a refusal
export const formsAnswer = status => () => {
  const realFetch = window.fetch;
  window.fetch = async (address, options = {}) => (options.method === "POST" ? new Response("", { status }) : realFetch(address, options));
  return () => { window.fetch = realFetch; };
};
