---
name: translate-locales
description: Bring the translation files of www.avs4you.com up to date - fill the missing keys and empty values of one or several of the 11 site languages from English, review the values that are still identical to English, report or remove keys that English does not have, and shrink the translation baseline - in batches a reviewer can read, keeping the terms each language file already uses and never changing an existing translation unasked. Scales to the whole backlog (about 2000 values). Use when asked, in any language, e.g. "fill the missing translations", "translate the gaps in Portuguese", "fix the translation check", "the German page shows a key instead of text", "untranslated English on the Korean site", "заполни недостающие переводы", "переведи пропуски на польский", "почему на японской странице английский текст", "уменьши baseline переводов". Not for changing or adding one text (edit-text) or translating a new page (new-page).
argument-hint: "[<locale>[,<locale>...]] [missing|empty|identical|extra]"
---

# Fill the translation gaps

The files, the rules and the check are in `.claude/rules/translations.md`; read it first. Writing
values is `edit-text` section 3 (`locale-keys.js write`, a values file in the scratchpad) and
translating is `edit-text` section 4. This skill adds the inventory, the batching and the order
of a large job. It never writes a locale file by any other means than `locale-keys.js`.

The check of 22.12.2026 (`node scripts/check-i18n.js --strict --json` in `Client/`) over the 11
locales: 1301 missing keys (1064 of them used in the code), 243 empty values (182 used), 752
extra keys, 2582 values identical to English (2295 used; `zh` alone 1078). 195 English keys
appear nowhere in the code.

## 1. Ask before starting

- **Which locales** (default: all 11) and **which kinds**: missing and empty values (errors of the
  check, they shrink the baseline), values identical to English (warnings), extra keys.
- **Who checks the translations**: they are yours and not checked by a native speaker unless the
  person says someone will; say which in every report.
- **How big a batch** the reviewer wants (default: one section of one locale, at most 60 values).

Decide alone: the batches, the wording within the terms of the file, which identical values are
legitimately English, the commit split and the changelog lines.

## 2. Inventory

In `Client/`, one locale at a time; write the report into the scratchpad, not the repository:

```sh
node scripts/check-i18n.js --strict --json --locale pt > <scratchpad>/pt.json
```

In it: `locales.pt.missing` (`key` and the English `en`, in the order of the English file),
`locales.pt.empty`, `locales.pt.extra`, `locales.pt.identical` (keys only) and
`warnings.unreferencedKeys` (English keys found nowhere in `src/` or `static/`).

- **Skip unreferenced keys**: they show on no page. List them in the report for a separate
  cleanup. The exception is a key built from parts (`` `advent26Day${day}Text` ``), which the check
  cannot find: `locale-keys.js show <key>` and a grep for its prefix tell.
- **Used does not mean shown in this locale**: some product pages render one block for
  `de en es fr it jp` and another for the rest (`const lang = [...]` in
  `src/pages/avs-video-editor.aspx.js`). Fill used keys anyway; it costs little and clears the
  check.
- **Sections**: the section markers of `en` group the keys by page
  (`grep -n '^\s*"\*\*\*' src/locales/en/common.json`); a batch is the keys of one marker, or
  several small markers of related pages.

## 3. Translate a batch

Per key, from the English value (`edit-text` section 4 for terms, product names, markup):

- **Terms and register of the file**: look up how the file already says it
  (`node .claude/skills/edit-text/scripts/locale-keys.js find "<word>" --locale pt`). Measured in
  the files: `de` "Sie", `fr` "vous", `nl` "u", `pt` "você" (Brazilian), `es` "tú", `it` "tu",
  `da` "du", `pl` informal with capitalised "Twój"; `jp` polite です/ます, `zh` Simplified, `ko`
  the polite style of its neighbours.
- **Values that stay as English**: URLs, a single space (`japanTextVideoeditor` is `" "` in `en`),
  product and brand names, reviewers' names, numbers, format lists ("MP4, AVI, MOV"). Copy them.
- **Prices, coupons and store links**: never copy the English price or a link with English store
  parameters into another locale; ask (`edit-text` section 5).
- **Split sentences**: keys that hold one part of a sentence (`beginningBannerSpanText1` to `4`,
  the top banner in `layout.js`) are translated together; a part may be empty on purpose where the
  language needs no word there (`ko` and `zh` `beginningBannerSpanText3`, the English "and"). An
  empty value is an error of the check, so ask the person before filling or keeping such a value.
- **Identical to English** (`identical`): keep a value that is legitimately English (the cases
  above, and terms the same file leaves in English elsewhere); translate the rest. List the kept
  ones with a reason; the check keeps warning about them.
- **Extra keys** (`extra`): `locale-keys.js show <key>`. Used in the code: English lacks the key;
  that is a bug of `en`, ask. Unused: it can go, but `locale-keys.js` cannot remove keys yet; list
  them, do not edit the file by hand.
- **Never change a value that is a translation** (not empty, not identical to English) unless the
  person asked; note an obviously wrong one in the report.

## 4. Write, check, commit

1. A values file per batch, only the locale being filled:
   `{ "<key>": { "pt": "..." } }`. Missing keys go after the key that precedes them in `en`: one
   `write` per run of consecutive missing keys, `--after <the en key just before the run>` (the
   script falls back to the nearest key the locale has). `--dry-run` first, then without it.
   Values of existing keys (empty, identical) need no `--after`.
2. `node scripts/check-i18n.js --locale pt` in `Client/` ends with "OK: no new errors"; then
   `node scripts/check-i18n.js --update-baseline --locale pt` and the full check again.
3. `git diff --stat` shows `src/locales/pt/common.json` and `scripts/i18n-baseline.json` only;
   the added lines of the locale file equal the values written, and the baseline lost as many
   entries as missing and empty values were filled.
4. Open one page of the batch in that locale (`/pt/<page>.aspx`, `yarn develop` restarted):
   CLAUDE.md "Before saying a change is done".
5. Commit the batch (`git-commits.md`): the locale file, the baseline, the changelog line.
   Subject like `fix: fill missing Portuguese texts of the video editor pages`; changelog under
   `### Fixes`: `* Translations: 10 missing PT texts of the AVS Video Editor pages`.

## 5. The whole backlog

About 2000 values: the used missing and empty ones (about 1250) and the identical ones that need
translating (part of 2295). Split it so that each commit is one locale and one batch, and each
session is one locale (two for `da`, `ko`, `nl`, `pl`, `pt`, `zh`, which have 120 to 170 used
missing and empty values each):

1. Missing and empty values, locale by locale, largest gap first (`da ko nl pl pt zh`, then
   `es jp fr it de`). Each session ends with its locale at zero missing and empty used keys in
   `--strict`, except the deliberate empties the person decided to keep.
2. Identical values, locale by locale; `zh` (984 used) is several sessions by section.
3. Extra keys, once `locale-keys.js` can remove keys.

Sessions run one after another on the same branch (the baseline file is shared); every commit
leaves the check passing. All lines go under one changelog version until it reaches production
(`CLAUDE.md`). Before the branch goes to `test.teststatic`: `review-branch`.

## 6. Report

In the person's language: a table per locale (filled missing, filled empty, translated identical,
kept identical, skipped unreferenced, deliberate empties left, extra keys listed), the baseline
size before and after, the commits, that the translations are yours (or who checks them), and what
was not checked (pages not opened, locales not opened).
