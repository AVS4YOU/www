import i18n from "i18next";
export const defaultLocale = "en";
export const defaultNamespace = "common";

export const options = {
  fallbackLng: defaultLocale,
  ns: [defaultNamespace],
  defaultNS: defaultNamespace,

  // The keys are whole English phrases in one flat file: a "." or ":" inside a key is text,
  // not a path or a namespace. With the default separators such keys are never found.
  keySeparator: false,
  nsSeparator: false,

  debug: false,

  interpolation: {
    escapeValue: false // not needed for react!!
  },

  react: {
    wait: false
  },

  initImmediate: false // Important for SSR to work
};

export default () => {
  i18n.init(options);

  return i18n;
};
