---
name: edit-text
description: Change or add a text on www.avs4you.com in all 12 site languages - a heading, a sentence, a button, a link, a price or a coupon or store link - also when only the English or only the Russian wording is given, and translate it into the other languages. Also the shared steps for writing locale keys that the other AVS4YOU skills use. Use when asked, in any language, e.g. "change the text", "fix a typo", "translate this block", "change the price in Japanese", "replace the coupon", "update the buy link", "поменяй текст", "исправь опечатку", "переведи на все языки", "добавь текст", "поменяй цену", "замени купон", "поменяй ссылку на покупку". Not for a whole new block or page (new-page) or for switching a seasonal banner (seasonal-campaign).
argument-hint: "<page> <old text> -> <new text>"
---

# Text edit in all locales

Site texts live in `Client/src/locales/<locale>/common.json`, one flat file per locale
(`en de it fr es jp pl ko da nl pt zh`); the rules for keys, markup and the check are in
`.claude/rules/translations.md`, read it first. History: `b9983841` (banner wording in DE, ES, IT,
FR), `fe260bf5` and `0a7457ac` (store links of `uninstall-offer.aspx` in 11 locales), `fdd812d1`
and `af463cef` (JP prices), `5efebac0` (a new key in 12 locales).

`scripts/locale-keys.js` reads, writes and removes keys without reformatting the files: only the
lines of the changed keys change, every file is checked to parse before and after, a duplicated key is
refused. Use it for every locale change, in this skill and in the others; never edit 12 files by
search and replace and never run a formatter on them.

## 1. Ask before starting

- **Which page and which text**: a URL (`www.avs4you.com/de/register.aspx` is `register.aspx` in
  `de`) or a screenshot, and the exact old words.
- **The new wording**, and **which languages**. The default is all 12; a change asked for one
  language (a JP price, a DE wording fix) stays in that language.
- **Prices**: the value for every locale that changes. Each locale has its own currency and format
  (`en` "$149.00", `jp` "¥ 24000", `ko` "₩57,130"); never convert currencies yourself.
- **Coupons and store links**: the new code or the full link, and for which campaign.

Decide alone: key names and their place, the translations (section 4), the changelog line and the
commit message.

## 2. Find where the text lives

From the repository root:

```sh
node .claude/skills/edit-text/scripts/locale-keys.js find "Image software"          # en values and keys
node .claude/skills/edit-text/scripts/locale-keys.js find "Kalender" --locale de    # another locale
node .claude/skills/edit-text/scripts/locale-keys.js show dwn_image_software        # one key in all 12, and its uses
```

`show` prints the value in every locale (or `MISSING`) and every file and line of `Client/src` and
`Client/static` that names the key. Then:

- **The key is used on more than one page** (`"$69/00"` is the old price on `register.aspx`,
  `register-ac.aspx` and `register-vc.aspx`, one component, `src/components/register-page`): a change
  for all of them edits the value; a change for one page needs a new key for that page and a prop
  of that component
  (`translations.md`, "Same English, different translation"). Ask which one is meant.
- **`find` finds nothing**: the text is in the code. Search it: `grep -rn "old words" Client/src
  Client/static`. Common places: an English literal in a page's JSX (older pages, e.g.
  `summer-sale.aspx.js`), `src/screens/**/*.data.js`, product data in pages. An English literal is
  shown in English on all 12 locales; moving it into `t()` with keys in 12 files fixes that, but
  changes what 11 locales show: say so and ask before doing it.
- **A key built from parts** (`` `advent26Day${day}Text` ``) has no literal use; `show` names the
  template it may come from ("may be built from parts in ..."): read it in the page.
- **The key is `MISSING` in some locales**: those pages show the key itself today. Writing it
  fills the gap; then update the baseline as `translations.md` says ("The check and the baseline").

## 3. Write the values

Write a values file into the scratchpad (UTF-8 JSON, not in the repository):

```json
{ "dwn_image_software": { "en": "Image software", "de": "Bildsoftware", "fr": "Logiciels d'image" } }
```

```sh
node .claude/skills/edit-text/scripts/locale-keys.js write <values.json> --dry-run
node .claude/skills/edit-text/scripts/locale-keys.js write <values.json> --after dwn_audio_software
```

- A key that exists gets the new value; a key that is missing is inserted after the `--after` key,
  the keys of the file in their order. Pick as `--after` the last key of the same block (the keys
  of a page sit together under its section marker); where a locale lacks it, the script inserts
  after the nearest preceding `en` key that the locale has and says so.
- `--after auto` places each missing key after the nearest preceding `en` key that the locale
  has (or that was just inserted), so one values file fills a section with gaps in one call; a key
  that `en` does not have yet still needs an explicit `--after`.
- Whole lines starting with `//` in a values file are comments. An empty or blank value is
  refused, so an unfilled template is never written; the exception is a glue key whose `en` value
  is blank on purpose (`japanTextVideoeditor` is `" "`), which gets the `en` value.
- Copy existing keys into a values file (from `show`, `find` or a `gaps` template), never retype
  them: some contain a non-breaking space. A key that `en` lacks but that matches an `en` key
  except for whitespace is named, with the character that differs.
- A locale left out of the values file is not touched, and the script lists what it left out (one
  line for the locales left out entirely, one per locale left out in part): read the list
  (`fe260bf5` changed the link in 11 locales and left `zh` with the old one).
- `gaps --locale <l> [--kind missing,empty|identical|extra] [--section "<words>"]
  [--plain skip|list]` prints a values-file template of one locale's gaps, taken from
  `check-i18n.js --strict --json`; `translate-locales` sections 2 and 3 use it.
- `remove <key> ... [--list <file>] [--locale <l>[,<l>]] [--dry-run]` deletes key lines (all 12
  locales unless `--locale`); it refuses section markers and keys the code uses, unless `--force`.
  Then `--update-baseline` as `translations.md` says.
- A warning about tags or placeholders means a translation lost `<0>...</0>`, `<br/>` or
  `{{name}}`: fix the value, the check would fail.
- Then `node scripts/check-i18n.js` in `Client/` must end with "OK: no new errors".

## 4. Wording given in one language only

English is the source of every translation; Russian is not a site language.

- **Only English given**: write it to `en` and translate it into the 11 others yourself.
- **Only Russian given**: write the English text first, show it to the person and wait for a yes
  (one short message: the English, and "the other 11 languages will be translated from it"); then
  translate from the English.
- **How to translate**: keep the register and the terms of the same locale file, look them up
  with `find "<term>" --locale <l>` (how "Download" or "subscription" is already said in `de`);
  product names stay as they are ("AVS Video Editor", "AVS4YOU"); keep tags, placeholders, `&nbsp;`
  and line breaks of `en`; `jp` is Japanese, `pt` is Brazilian Portuguese (the store uses `pt-br`),
  `zh` is Simplified Chinese. Do not change other keys of a locale "while you are there".
- In the report say that the translations are yours and were not checked by a native speaker.

## 5. Prices, coupons, store links

- **Prices** are locale values (`"$69/00"`, `"39/00"`, `"59/00"`, `"$199/00"` and others; the key is
  an old price, the value is the current one). Keep each locale's own format and currency sign.
  The site only shows the price; the charge is set in the store. Say in the report that the store
  must have the same price.
- **Coupons and store links** are in locale values (`find "COUPON="` lists them) and in code:
  `src/components/promo-banners/campaigns.js` (`halloweenBannerLinks`), `src/components/black-friday/prizes.js`,
  `src/pages/advent-calendar.aspx.js`, `src/pages/summer-sale.aspx.js`. Before changing one, list
  every place of the old code: `grep -rn "COUPON=<old>" Client/src Client/static`, and change all
  places of that campaign in all locales. Keep the other parameters of each link as they are
  (currency and store language differ per locale). A seasonal campaign's links are part of the
  `seasonal-campaign` skill.
- Open one changed store link per currency in the browser (it only shows the cart) and look at the
  price and the coupon, or say in the report that you did not.

## 6. Check, changelog, commit, report

- Check per `CLAUDE.md` ("Before saying a change is done"): the translation check, `yarn develop`
  **restarted** (it reads locale files only at start), the page in `en` and in every changed
  locale, `jp` or `de` for long texts, wide and narrow.
- Changelog: a text a visitor sees gets a line, e.g. `` * `register.aspx`: new prices in JP ``
  under `### Fixes` or `### New` (`CLAUDE.md`, "Commits and the changelog").
- Commit (`.claude/rules/git-commits.md`): only the changed locale files, the code file if any,
  `Client/Changelog.md`, and `Client/scripts/i18n-baseline.json` if the baseline was updated.
  Subject like `fix: Advent Calendar banner wording in DE, ES, IT and FR`.
- Report in the person's language: per locale the old and the new text (a table), which
  translations are yours, the commit, and what was not checked (a locale not opened, a store link
  not opened).
