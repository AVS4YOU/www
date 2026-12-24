// Reads the texts of a locale while the pages are built; never reaches the browser
const fs = require("fs");
const path = require("path");

const cache = {};

const read = locale => {
  if (cache[locale] && process.env.NODE_ENV === "production") return cache[locale];
  return (cache[locale] = fs.readFileSync(path.resolve(process.cwd(), "../Client/src/locales", locale, "common.json"), "utf8"));
};

module.exports = { read };
