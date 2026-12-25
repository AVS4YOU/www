// The one list of the site's locales, in the order the pages are built in. lib/page-context.js makes
// the addresses of the pages from it and puts it into the context of every page (pageContext.availableLocales);
// scripts/build-sitemaps.js and robots-txt.config.js take the locales from it. The texts of a locale are in
// src/locales/<value>/common.json. "value" is also the folder in the address ("/de/..."); the default
// locale is at the root. Plain CommonJS, because Node reads it before the build starts.
const defaultLocale = "en";

const availableLocales = [
  { value: "en", text: "English", hreflang: "en-US" },
  { value: "de", text: "Deutsch", hreflang: "de-DE" },
  { value: "it", text: "Italiano", hreflang: "it-IT" },
  { value: "fr", text: "Français", hreflang: "fr-FR" },
  { value: "es", text: "Español", hreflang: "es-ES" },
  { value: "jp", text: "日本語", hreflang: "ja" },
  { value: "pl", text: "Polski", hreflang: "pl-PL" },
  { value: "ko", text: "한국어", hreflang: "ko-KR" },
  { value: "da", text: "Dansk", hreflang: "da-DK" },
  { value: "nl", text: "Nederland", hreflang: "nl-NL" },
  { value: "pt", text: "Português", hreflang: "pt-BR" },
  { value: "zh", text: "中文", hreflang: "zh" }
];

module.exports = { availableLocales, defaultLocale };
