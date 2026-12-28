---
name: product-release
description: Put a new release of the AVS4YOU programs on www.avs4you.com - version, release date and installer sizes in Client/static/products-info.js and in the pads files (Client/static/pads/en and de), plus the changelog entry, with sizes read from the download server. Use when someone says that new builds or installers are out and the site must show them, in any language, e.g. "update versions", "new release 26.1.2.8", "update products info and pads", "обнови версии", "вышел релиз 26.1.2.8", "обнови размеры установщиков", "обнови пады", "поменяй версию на сайте". Not for prices (edit-text) or for adding a new program to the site (new-page).
argument-hint: "<version> <DD.MM.YYYY>"
---

# Product release: versions, dates, sizes, pads

A release on the site is one commit that changes `Client/static/products-info.js`, the 14 pads
files of the seven current programs (`Client/static/pads/{en,de}/avs*.xml`) and
`Client/Changelog.md`. History: `33989d05` (26.1.2.8), `edbc8e63` (26.1.1.297), `c28b1c10`,
`f659fff0`, `a1b0cfe1`. `products-info.js` explains its fields in its header comment; the pages read
`size` (next to the download buttons), the versions (product pages show `shortVersion()`, e.g.
"26.1") and the three sizes on `downloads.aspx`.

`scripts/release.js` makes the edit: it reads the byte size of every installer from the download
server (`DISTR_URL` in `src/components/download-links/index.js`, HTTP HEAD), writes MB = bytes /
1048576 with two decimals, KB = bytes / 1024 rounded, the version and the date, and changes only
those values. Do not edit these numbers by hand: 8 objects and 14 XML files invite a missed one.

## 1. Ask before starting

- **Version** (four numbers, `26.1.2.8`) and **release date**. Nothing on the server tells the
  version; if the person has none, ask, do not guess. The date usually equals the day the
  installers were uploaded, which the dry run shows.
- **All programs or some?** Every release in the history changed all seven plus the installation
  package; take that as the default and ask only if the person names programs.
- **Windows XP / Vista installers too?** They change rarely (`versionXP` 26.0.3.6 of 03.11.2026);
  only when the person says so (`--xp-version`, `--xp-date`).
- **Anything else in this release?** Supported Windows versions, a new program, new installer
  names: see section 5; each is its own commit.

Decide alone: the sizes (from the server), the changelog wording, the commit message.

## 2. Dry run

From the repository root, on the working branch, with `git status` clean:

```sh
node .claude/skills/product-release/scripts/release.js --version 26.1.2.8 --date 21.12.2026 --dry-run
```

It prints a table: program, x64 / x86 (/ XP) size in MB, and the date of the x64 installer on the
server. **Stop and ask** when it warns that

- an installer on the server is older or newer than the release date, or
- a size did not change: the new installers are probably not uploaded yet, and the site would show
  the old sizes with the new version.

No network (the HEAD requests fail): ask the person for the byte sizes and pass them as a JSON file,
`--sizes sizes.json` with `{"AVSVideoEditor_x64.exe": 240625992, "AVSVideoEditor_x86.exe": ...}`
for every program in the table (the script names a missing one). Put the file in the scratchpad,
not in the repository.

Options: `--products VideoEditor,AudioEditor` (names as in `products-info.js`), `--xp-version
26.0.3.7 --xp-date 05.01.2027`, `--client <path to Client>` for a copy of the repository.

## 3. Write and look at the diff

Run the same command without `--dry-run`. Then `git diff --stat` must show
`Client/static/products-info.js` and 14 pads files, up to 7 lines each
(`File_Size_Bytes`, `File_Size_K`, `File_Size_MB`, `Program_Version`, `Program_Release_Month`,
`_Day`, `_Year`). The pads of AVS Disc Creator, Document Converter, Photo Editor and Registry
Cleaner link to old `download.avs4you.com/...exe` installers of discontinued programs; the script
leaves them alone, and so do you.

The script fails rather than guesses when a file does not look as expected (a tag twice, a
`let X = {` it does not know). Read the message; a new program in `products-info.js` means adding it
to `PRODUCTS` at the top of the script, in the same commit as the program (`new-page`).

## 4. Changelog, check, commit

- **Changelog**: the script prints the lines. Add them under the version that `CLAUDE.md`
  ("Commits and the changelog", "One version per production release") says to use. The real
  entry for 26.1.2.8 was:

  ```
  ## 1.0.128 (22.12.2026)
  ### New
  * Changed products info: version 26.1.2.8, date 21.12.2026 and sizes of the `_x64` / `_x86` installers and the installation package
  * Updated pads files (version, date, file size)
  ```

- **Check** (`CLAUDE.md`, "Before saying a change is done"; `static/` changed, so it includes
  `yarn build`, and on this machine's Node the recipe of `Client/README.md`, "Local work on Node
  18 and later"). In `yarn develop` open `/downloads.aspx` (versions in the program cards, sizes in
  the installer table), `/avs-video-editor.aspx` (the "AVS Video Editor 26.1" heading and the size
  under the download button), `/de/downloads.aspx`, and `/pads/en/avsvideoeditor.xml` (the XML,
  served from `static/`). A failed `yarn build` is not "done": say so.
- **Commit** (`.claude/rules/git-commits.md`): `feat: update products info and pads files for
  release 26.1.2.8`, body `Version 26.1.2.8, date 21.12.2026, sizes of the _x64 / _x86 installers
  and the installation package.` Stage `Client/static/products-info.js Client/static/pads
  Client/Changelog.md` only.

## 5. What else a release sometimes brings (separate commits)

Seen in the history around releases; ask, do not assume:

| Change | Files | Example |
|---|---|---|
| Supported Windows versions | `<Program_OS_Support>` in the same 14 pads files; the platforms text on product pages is in locale values (`edit-text`). The `platforms` field of `products-info.js` is not read by any page. | `3e7f3035` |
| A new major or minor version (26.1 -> 27.0) | nothing: headings use `shortVersion()` since `eb819a01`; before, `7d6d7d06` edited the number in 19 files. Check that no page writes the old number: `grep -rn "26\.1" Client/src --include=*.js` | `7d6d7d06`, `eb819a01` |
| New installer names or a new installer set | `src/components/download-links/index.js` and every page with download buttons: a code change, plan it with the person | `129a7ff8` |
| A new program on the site | `products-info.js`, `PRODUCTS` in `scripts/release.js`, pads, `downloads.aspx`: the `new-page` skill | `5efebac0` |
| Prices | locale values, per locale: the `edit-text` skill (`af6a6749` mixed JP prices into a release commit; keep them apart) | `af463cef` |

## 6. Report

In the person's language, plainly: the version and date written; a table of the programs with the
old and new x64 size; the files changed; the changelog version; the commit hash and subject; what
was not checked (for example "`yarn build` not run", "pages not opened in the browser"). Do not
push (`CLAUDE.md`, "Branches and deploy").
