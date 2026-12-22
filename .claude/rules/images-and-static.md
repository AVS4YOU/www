---
paths:
  - "Client/src/images/**"
  - "Client/static/**"
  - "Client/src/components/image-gql/**"
  - "Client/src/pages/**"
  - "Client/src/components/**"
---

# Images and static files

## Where a file goes

| File | Folder | How it reaches the page |
|---|---|---|
| Picture, icon, video, sound used by a page or component | `Client/src/images/<page-or-feature>/` (e.g. `images/download/`, `images/advent-calendar/2026/`) | `import pic from "../images/<page>/pic.png"`; webpack bundles it under a hashed name |
| Picture shown through `ImageGQL` (resized, lazy, `fluid`) | `Client/src/images/` | `<ImageGQL imageName="pic.png" />`, processed by `gatsby-plugin-sharp` at build time |
| File the visitor downloads or that needs a fixed URL (PDF, ZIP, pads XML, verification HTML, affiliate scripts) | `Client/static/<feature>/` (e.g. `static/advent-calendar-2026/`) | Copied as is to the site root: `static/a/b.pdf` is `https://www.avs4you.com/a/b.pdf` |

A new folder for a season or a year gets the year in its name (`halloween-2026`,
`advent-calendar-2026`), so next year's files do not overwrite this year's.

## File names

- **Lower case, words joined by `-`, no spaces, ASCII only.** S3, which serves the site, is
  case-sensitive, while Windows and macOS file systems usually are not. Never add a file whose
  name differs only in case from another one anywhere in `src/images` or `static`, and never rely
  on case to tell files apart. A real case: `src/images/avs-video-editing-software/ve.png` and
  `src/images/avs-video-editor-final/VE.png` have the same content, so the build writes them into
  one folder as `ve-<hash>.png` and `VE-<hash>.png`; a build made on Windows keeps only one, and
  the other URL returns 404 on S3.
- **A name the code refers to must match the file exactly, case included**: `Hero.png` in the
  import and `hero.png` on disk works on Windows and fails on the Linux build server.
- **Unique within `src/images` for anything used by `ImageGQL`**: it finds the picture by
  `originalName`, the file name without the folder, and takes the first match. 28 file names
  already occur twice (`header-image.png`, `video-editor.png`, ...); none of those is requested
  through `ImageGQL` today. Before adding a file for `ImageGQL`, check the name:
  `find Client/src/images -iname "<name>"`.

## `alt` text

- A picture that carries meaning (a screenshot, a product box, a chart) gets `alt` with a short
  description, through `t()` when it is a sentence, so it is translated like the rest of the page.
- A decorative picture (background, ornament, icon next to a text that says the same) gets
  `alt=""`, as `halloween-side-banner` does. Never leave `alt` out: Gatsby's ESLint warns about
  it in `yarn develop`, and screen readers read the file name instead.

## Size

- `src/images` is 692 MB and `static` 140 MB; every file is uploaded to S3 on every deploy, and an
  imported picture is downloaded by every visitor of the page. Compress before adding: a photo as
  JPG or WebP, a flat picture as PNG or SVG, and no wider than twice its largest display width.
- Large downloads (ZIP, PDF, video over a few MB) go to `static/` only when they must be on the
  site domain; say the size in the report. The biggest files today are hero videos of
  `images/avs-video-maker/` (30-61 MB each) and `static/advent-calendar-2026/avs-desktop-wallpapers.zip`
  (69 MB). Ask before adding anything over 10 MB.
- Do not commit a file that is already in the repository under another name: search first
  (`no-duplicates.md`).
- A replaced file is removed in the same commit if nothing else uses it (`grep -rn "<name>"
  Client/src Client/static`), and the change goes into `Client/Changelog.md` under `### Removed`
  when it was a download the visitor could see.
