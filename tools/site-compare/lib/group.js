// Puts equal differences together, so that one defect reads as one line whatever number of pages and
// locales it is on.
const { defaultLocale } = require("./addresses");

// The page's own locale folder in an address is the same place in every language
const neutral = (text, locale) =>
  text === null || locale === defaultLocale ? text : text.replaceAll(`/${locale}/`, "/").replace(new RegExp(`/${locale}(?=$|[ "?#])`, "g"), "/");

// The canonical and hreflang links hold the address of the page itself: it is left out, so that one
// wrong language code is one difference and not one per page
const ownAddress = new Set(["canonical", "hreflang"]);
const signature = (kind, text, locale, page) => {
  const plain = neutral(text, locale);
  if (plain === null || !ownAddress.has(kind)) return plain;
  const file = page === "index" ? "" : page === "404" ? "404.html" : `${page}.aspx`;
  return file && plain.endsWith(`/${file}`) ? plain.slice(0, -file.length) : plain;
};

const groupFindings = results => {
  // Step 1: the same difference, word for word
  const exact = new Map();
  results.forEach(({ page, locale, address, findings }) => findings.forEach(({ kind, a, b }) => {
    const key = JSON.stringify([kind, signature(kind, a, locale, page), signature(kind, b, locale, page)]);
    if (!exact.has(key)) exact.set(key, { kind, a, b, pages: new Set(), locales: new Set(), addresses: new Set(), count: 0 });
    const group = exact.get(key);
    group.pages.add(page); group.locales.add(locale); group.addresses.add(address); group.count++;
  }));

  // Step 2: the same kind on the same pages in other languages is the same defect, translated.
  // The first such difference of German joins the first one of English, the second the second.
  const merged = new Map();
  for (const group of exact.values()) {
    const shape = `${group.a === null ? "+" : ""}${group.b === null ? "-" : ""}`;
    const key = [group.kind, shape, [...group.pages].sort().join(",")].join("|");
    if (!merged.has(key)) merged.set(key, []);
    const target = merged.get(key).find(other => ![...group.locales].some(locale => other.locales.has(locale)));
    if (!target) { merged.get(key).push({ ...group, wordings: 1 }); continue; }
    group.locales.forEach(locale => target.locales.add(locale));
    group.addresses.forEach(address => target.addresses.add(address));
    target.count += group.count;
    target.wordings++;
  }
  return [...merged.values()].flat()
    .map(group => ({ ...group, pages: [...group.pages], locales: [...group.locales], addresses: [...group.addresses] }))
    .sort((x, y) => y.addresses.length - x.addresses.length || x.kind.localeCompare(y.kind));
};

module.exports = { groupFindings };
