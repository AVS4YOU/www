// Turns src/locales/<locale>/common.json into a small script that keeps the texts of the locale for
// lib/texts.js. The texts stay a string: withI18next of the site parses it itself.
const path = require("path");

module.exports = function (source) {
  const locale = path.basename(path.dirname(this.resourcePath));
  const texts = JSON.stringify(JSON.stringify(JSON.parse(source)));
  return `(window.__texts=window.__texts||{})[${JSON.stringify(locale)}]=${texts};`;
};
