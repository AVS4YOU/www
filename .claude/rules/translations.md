---
paths:
  - "Client/src/locales/**"
  - "Client/scripts/check-i18n.js"
  - "Client/scripts/i18n-baseline.json"
  - "Client/scripts/i18n-same-as-en.json"
---

# Translations: `Client/src/locales/<locale>/common.json`

Twelve flat JSON files, one per locale: `en de it fr es jp pl ko da nl pt zh`. A page loads only
its own locale's file (`gatsby-node.js` puts it into the page context), and there is no fallback
to English at run time: a key missing from `de` shows the key itself on `/de/` pages. The check
is `node scripts/check-i18n.js` in `Client/`; `Client/README.md` ("Check the translations")
explains its output.

## A new key

- **Goes into all 12 files in the same commit**: `en` and the 11 others. Translate it; if you
  cannot, say so and ask, and never leave a value empty (an empty value is an error of the check
  and shows nothing on the page).
- **Put it next to the keys of the same page or block**, under that page's section marker (see
  below), in the same place in every locale file, so the files stay comparable line by line.
- **Name**: new keys are short ids with a page or feature prefix, as the newest code does
  (`advent26PageTitle`, `halloweenSideTitle`, `dwn_meta_title`), not the English phrase. A phrase
  key changes when the wording changes, and the same phrase on two pages becomes one key with one
  translation (the 193 duplicate keys with different texts removed in December 2026). Use the
  prefix and casing the page already uses (`dwn_` on `downloads.aspx`, `advent26` on
  `advent-calendar.aspx`); for a new page, camelCase with a prefix named after the page.
  Existing phrase keys stay as they are: renaming a key means changing every file that uses it.
- **Markup** in a value uses the tags `Trans` expects (`<0>...</0>`, `<1>...</1>`, `<br/>`) and
  `{{placeholders}}`; every locale has the same tags and placeholders as `en`, or the check fails.

## Never a duplicate key

The same key twice in one file is valid-looking JSON, but `JSON.parse` keeps only the last
value, so the earlier text silently disappears. The check reports it as a structural error that
can never be baselined. Before adding a key, grep for it:
`grep -n '"myKey"' Client/src/locales/en/common.json`.

## Same English, different translation

When an English phrase that already has a key must be translated differently in another place
(a button and a heading, a different context in German or Japanese), add a distinct key for the
new place. Do not change the shared value: it would change the other page too.

## Section markers

Keys such as `"************************HEADER***************************"` (with the same text as
the value) are comments that group the keys of a page or block (`HEADER`, `FOOTER`, `MAIN PAGE`,
`Download page`, ...). They are not used by the code. The check ignores them except for duplicate
keys, so two markers with the same text in one file are an error too. Keep the existing markers
in place; a new page may get its own marker in all 12 files.

## The check and the baseline

- Run `node scripts/check-i18n.js` after every change of a locale file or of a `t("...")` key in
  the code. It must end with `OK: no new errors` (exit 0). `--locale de,fr` narrows it,
  `--strict` shows every known problem.
- `scripts/i18n-baseline.json` lists the problems the files already had, so the check fails only
  on new ones. **Never edit it by hand** and never regenerate it to make a new error pass. When a
  change fixes baselined problems (fills a missing translation, removes an extra key), run
  `node scripts/check-i18n.js --update-baseline` (or `--update-baseline --locale de`) and commit
  the smaller file with that change.
- Warnings never fail the check (a value identical to English, an English key not found in the
  code, a `t()` key missing from `en`), but a `t()` key missing from `en` that your change added
  is a bug: add the key.
- A value that stays identical to English on purpose (a product or brand name, a number, a list
  of formats, a URL) is recorded, after a review, in `scripts/i18n-same-as-en.json`: the sorted
  list of such keys of that locale. The check then counts it as accepted instead of warning.
  `node scripts/check-i18n.js --list-identical --locale <l>` prints the candidates; never add a
  key to the list only to make a warning go away.

## After editing

Restart `yarn develop`: `gatsby-node.js` reads the locale files only when it starts. Open the
page in `en` and in at least one other locale, and in `jp` or `de` when the text is long.
