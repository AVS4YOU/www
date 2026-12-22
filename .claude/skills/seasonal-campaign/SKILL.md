---
name: seasonal-campaign
description: Switch a seasonal campaign of www.avs4you.com on or off, or add a new one, by reusing what the site already has - the top banner of every page (Advent Calendar, Black Friday Wheel of Luck), the Halloween side banner, the Advent Calendar page and its daily gifts, campaign store links and coupons - with what must be switched off when the campaign ends. Use when asked, in any language, e.g. "turn on the Black Friday banner", "hide the Halloween banner", "add a Valentine's banner", "add the day 13 gift to the Advent Calendar", "new coupon for the banner", "включи баннер", "выключи баннер", "убери хэллоуин", "добавь баннер к 14 февраля", "добавь подарок на 13 день календаря", "поменяй купон в баннере", "акция закончилась". Not for a text change of a banner (edit-text) or a new landing page (new-page).
argument-hint: "<campaign> on|off|new|gift <details>"
---

# Seasonal banners and campaigns

Every campaign of the last two years reused one of a few mechanisms in
`Client/src/components/layout.js`, which renders the banners on every page. History: Halloween
`b8d4c4d7` (on), `ff3b0bd9` (coupon), `452d9334` (off); Black Friday `d1682af4` (on),
`448e17c5` and `93bd2dac` (off); back to school `e49740e7` / `447b1bfe`; Valentine `dc33a93e` /
`6e2003d1`; Easter `c643ef97` / `5b802bd8`; Advent Calendar `db5bce99` (on), `454d963b`,
`bcf36f8a`, `b628b954` (daily gifts), `e1423225` (end of the 2025 calendar).

`CLAUDE.md` ("Frequently edited data") already names the two flags and the side banner; the rules
that apply here are `pages.md` (store links, `id`s), `images-and-static.md` (year in folder names,
sizes) and `translations.md`.

## What the site has now

| Campaign piece | Code | Texts (keys) | Switch |
|---|---|---|---|
| Top banner "Advent Calendar" | `layout.js`, `StyledAdventPL`, links to `/advent-calendar.aspx` | `beginningBannerSpanText1`-`4`, `adventBannerButton` | `SHOW_ADVENT_BANNER` |
| Top banner "Black Friday Wheel of Luck" and the wheel | `layout.js`, `StyledPL`; `src/components/black-friday/` (`prizes.js`: prizes, coupons, store links; `index.js`: `RESULT_COOKIE = "bfWheel2026"`) | `Black Friday`, `Wheel of Luck`, `bfBannerText`, `Spin the wheel`, `bf*` | `SHOW_BLACK_FRIDAY`; the wheel opens only from this banner, on desktop |
| Halloween side banner | `src/components/halloween-side-banner/`, links `halloweenBannerLinks` in `layout.js` (coupon `Treat26`) | `halloweenSide*` | exception: no constant yet, hidden by `display: none` in `StyledSideBanner` (section 2) |
| Advent Calendar page | `src/pages/advent-calendar.aspx.js` (`YEAR`, `FILES`, `PRODUCT`, `STORE_LOCALE`, the list of days), `src/components/calendar-item/` | `advent26*` | the page; days open by date, `?preview=1` opens all |
| Summer sale banner | commented-out JSX at the end of `layout.js`; landing page `summer-sale.aspx.js` | `Hot`, `Summer`, ... | commented out |

The top banner shows one campaign at a time: `render()` checks `SHOW_ADVENT_BANNER`, then
`SHOW_BLACK_FRIDAY`, then shows nothing, and never on pages with `headerIsDisabled` or
`plNewsIsDisabled`. Images of a campaign are in a folder with its year
(`src/images/halloween-2026/`, `black-friday-2026/`, `advent-calendar/2026/`).

## 1. Ask before starting

- **Which campaign, on or off, and from which date.** A push to a deploy branch is what makes it
  live, and that is not done here; say on which date the commit should be merged.
- **For a new campaign or season**: the mock-up (Figma link or picture) for wide and narrow
  screens, all texts in English (or Russian: `edit-text` section 4), the target of the banner (a
  site page, the store with a coupon, a pop-up), the coupon and product, the end date.
- **For a coupon change**: the new code and whether every locale gets it.
- **At the end of a campaign**: keep the code for next year (the usual answer) or remove it.

Decide alone: flag names, key names, the changelog lines, the commit split.

## 2. Switching an existing campaign on or off

Change the constant only, never `display: none` (`CLAUDE.md`, "Frequently edited data").

- **Advent banner**: `SHOW_ADVENT_BANNER = true / false`.
- **Black Friday**: `SHOW_BLACK_FRIDAY = true` **and** `SHOW_ADVENT_BANNER = false` (the advent
  banner wins otherwise). Before switching on for a new year: the prizes and coupons in
  `prizes.js` from the person (the wheel shows each sector as a picture, so a changed prize also
  needs its two sector images), and the texts (`edit-text`).
- **Halloween side banner: the exception.** It has no constant yet; a planned task gives it one
  like `SHOW_BLACK_FRIDAY`. Until then it is hidden by the first `display: none;` of
  `StyledSideBanner` in `src/components/halloween-side-banner/index.js` (the one inside
  `@media (max-width: 1023px)` hides it on narrow screens and stays). If it must be switched
  before that task lands, that line is the only switch: do not add a second mechanism, and say
  in the report that the banner still renders on every page while hidden. Before switching on,
  check the coupon in `halloweenBannerLinks` (section 4).
- **Switching off at the end** of any campaign, also check:
  - its store links and coupons, which stop working in the store after the end date
    (`grep -rn "COUPON=<code>" Client/src`); a link with an expired coupon on a page that stays
    visible must change or go;
  - other places that point to the campaign page (`grep -rn "advent-calendar.aspx" Client/src`):
    header, footer, other pages;
  - the campaign page: keep it, or remove it (`e1423225` removed `advent-calendar.aspx` at the end
    of 2025, `db5bce99` added it again for 2026). Removing a page is `new-page` section 5; ask.
- Changelog, as in 1.0.123:

  ```
  ### Removed
  * Black Friday "Wheel of Luck" banner and wheel are hidden on all pages (`SHOW_BLACK_FRIDAY = false` in `layout.js`); the code stays for the next Black Friday
  ```

## 3. A new campaign or a new season of an old one

1. **Reuse before you build** (`.claude/rules/no-duplicates.md`). A new season of an existing
   campaign changes its texts, images, coupons and year in place: new images go into a new
   `<campaign>-<year>` folder, the imports switch to it, last year's images are removed in the same
   commit when nothing else uses them (`images-and-static.md`, "Size"). A new campaign that is a
   banner (top or side) is switched by its own `SHOW_<NAME>` constant next to the others; a top
   banner adds one more branch to the chain in `render()` with that flag,
   placed so that at most one flag is `true` at a time, and the same
   `!this.props.headerIsDisabled && !this.props.plNewsIsDisabled` condition. Take the markup of
   the nearest existing banner as the pattern (`StyledAdventPL`: pictures, text with accents,
   button); a styled block holds only this campaign's look, and anything the two banners share is
   reused, not copied. Ask before restructuring an existing banner.
2. **Texts**: new keys with a campaign prefix (`halloweenSideTitle`, `advent26Greeting`), in all 12
   locales, written with `edit-text` section 3 next to the keys of the previous campaign. Banner
   texts are short and must fit one line on wide screens in `de` and `jp`.
3. **Links**: to a site page with `CustomLink` / `Link` (`pages.md`); to the store with the coupon,
   currency and store language of each locale. The per-locale store parameters exist three times
   today (`halloweenBannerLinks`, `CHECKOUT_LOCALE_PARAMS` in `prizes.js`, `STORE_LOCALE` in
   `advent-calendar.aspx.js`); do not add a fourth: reuse one, or ask whether to move one into a
   shared helper first, in its own `refactor:` commit. Give every new link an `id`
   (`<what>_banner`, as `advent-calendar_banner`).
4. **Fonts**: a campaign font is added to the Google Fonts URL in `layout.js`, which is written
   twice (the `preload` link and the stylesheet link): change both.
5. **Changelog** (version and format: `CLAUDE.md`, "Commits and the changelog"): `* Add banner
   "<Name> <year>"` and what it does, under `### New`.

## 4. Coupons and store links of a running campaign

List every place of the old code first: `grep -rn "COUPON=<old>" Client/src Client/static`.
`halloweenBannerLinks` has 12 links, one per locale; change the coupon in all 12 and nothing else
of the links (`ff3b0bd9`). A coupon inside a locale value is `edit-text` section 5.

## 5. Advent Calendar: a day's gift

Gift files are in `Client/static/advent-calendar-<year>/` (fixed URL
`/advent-calendar-<year>/<file>`, lower-case names), listed in `FILES` at the top of
`advent-calendar.aspx.js`; a day's button is `download("<id>", FILES.<name>)` or `shop(...)` for a
coupon. Usually the page already points at the file and only the file is missing (`454d963b`
added `christmas-planner.pdf` and nothing else).

1. Ask for the file and the day. Over 10 MB: ask (`images-and-static.md`); say the size. List
   the gift files the page expects and the ones still missing (a day that opens with a missing
   file gives the visitor a 404):
   `grep -o "\"/advent-calendar-[0-9]*/[^\"]*\"" Client/src/pages/advent-calendar.aspx.js | tr -d "\"" | while read f; do [ -f "Client/static$f" ] || echo "missing: $f"; done`
2. Copy it under the name `FILES` expects, or add a `FILES` entry and point the day's `button` at
   it. A replaced file whose name changes: remove the old file (`b628b954` replaced
   `my-year-in-review-2026.pdf` with a zip) and list it under `### Removed`.
3. Check: `yarn develop`, `/advent-calendar.aspx?preview=1`, open the day, the button downloads
   the file (`/advent-calendar-2026/<file>` answers 200); `/de/advent-calendar.aspx?preview=1`.
4. Changelog, as in 1.0.125: `` * `advent-calendar.aspx`: day 4 gift file (Christmas planner,
   `static/advent-calendar-2026/christmas-planner.pdf`) ``, in the same commit as the file.

## 6. Check, commit, report

- Check per `CLAUDE.md` ("Before saying a change is done"; `layout.js` changed, so `yarn build`
  too). Open `/`, `/downloads.aspx`, `/de/` and `/jp/` (long texts) at 1440, 1024, 768 and 375 px
  (the top banners change at 1250, 1050, 750 and 600 px, the side banner hides below 1024 px), a
  page with
  `plNewsIsDisabled` (`/advent-calendar.aspx`) where no banner may show, and the banner's link
  target in two locales. No new errors in the browser console.
- Commit: one switch or one campaign per commit (`git-commits.md`), e.g.
  `feat: add Halloween 2027 top banner and side banner`, `fix: hide Black Friday banner and wheel
  until next year`.
- Report in the person's language: what visitors will see and where, the flags and their values,
  coupons and links changed, files added or removed with sizes, the commit, and what was not
  checked (a store link not opened, a width, a locale).
