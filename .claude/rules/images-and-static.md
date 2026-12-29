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
| Picture, icon, video, sound used by a page or component | `Client/src/images/<page-or-feature>/` (e.g. `images/download/`, `images/advent-calendar/2026/`) | `import pic from "../images/<page>/pic.webp"`; webpack bundles it under a hashed name |
| Picture shown through `ImageGQL` (lazy, found by name) | `Client/src/images/` | `<ImageGQL imageName="pic.webp" />`; `scripts/build-pictures.js` makes the list of names before the build |
| File the visitor downloads or that needs a fixed URL (PDF, ZIP, pads XML, verification HTML, affiliate scripts) | `Client/static/<feature>/` (e.g. `static/advent-calendar-2026/`) | Copied as is to the site root: `static/a/b.pdf` is `https://www.avs4you.com/a/b.pdf` |

A new folder for a season or a year gets the year in its name (`halloween-2026`,
`advent-calendar-2026`), so next year's files do not overwrite this year's.

## File names

- **Lower case, words joined by `-`, no spaces, ASCII only.** S3, which serves the site, is
  case-sensitive, while Windows and macOS file systems usually are not. Never add a file whose
  name differs only in case from another one anywhere in `src/images` or `static`, and never rely
  on case to tell files apart. A real case, removed in December 2026: `ve.png` and `VE.png` in two
  folders of `src/images` had the same content, so the build wrote them into one folder as
  `ve-<hash>.png` and `VE-<hash>.png`; a build made on Windows kept only one, and the other URL
  would return 404 on S3.
- **A file with a capital letter in its name does not open on the site at all**: the site
  lowercases the path of a request before it looks the file up in S3, so `/a/Hero.png` returns 403
  even when the file is there under that name (seen on teststatic in December 2026, 42 pictures).
  The build gives lower-case names to the pictures of `src/images`, but a file in `Client/static`
  keeps the name it has, so it must be lower case from the start. It does not show in `npm run dev`;
  `npm run build` fails on it (`scripts/check-lower-case.js`).
- **A name the code refers to must match the file exactly, case included**: `Hero.png` in the
  import and `hero.png` on disk works on Windows and fails on the Linux build server.
- **Unique within `src/images` for anything used by `ImageGQL`**: it finds the picture by
  the file name without the folder, and takes the first match. The name must stand in the code or in
  a locale file as a whole string (`"pic.webp"`): the build collects the names from there. 32 file names
  already occur in more than one folder (`award-getapp.webp`, ...); none of those is requested
  through `ImageGQL` today. Before adding a file for `ImageGQL`, check the name:
  `find Client/src/images -iname "<name>"`.

## `alt` text

- A picture that carries meaning (a screenshot, a product box, a chart) gets `alt` with a short
  description, through `t()` when it is a sentence, so it is translated like the rest of the page.
- A decorative picture (background, ornament, icon next to a text that says the same) gets
  `alt=""`, as `halloween-side-banner` does. Never leave `alt` out: screen
  readers read the file name instead, and no tool here warns about it.

## Size

- `src/images` is 159 MB and `static` 140 MB; every file is uploaded to S3 on every deploy, and an
  imported picture is downloaded by every visitor of the page. **Turn a PNG or JPG into WebP before adding
  it**: `npm run webp -- src/images/<page>/pic.png` in `Client/` (`scripts/to-webp.js`; it removes the PNG,
  or keeps it when WebP is not smaller). A drawing or an icon stays SVG. No picture wider than twice its
  largest display width: the build does not resize it, so a phone downloads the same file.
- Do not turn a WebP into WebP again: each time it loses quality. The PNG and JPG originals of the pictures
  converted in December 2026 are in the git history.
- Large downloads (ZIP, PDF, video over a few MB) go to `static/` only when they must be on the
  site domain; say the size in the report. The biggest files today are
  `static/advent-calendar-2026/avs-desktop-wallpapers.zip` (69 MB) and
  `images/advent-calendar/christmas.wav` (23 MB). Ask before adding anything over 10 MB.
- Do not commit a file that is already in the repository under another name: search first
  (`no-duplicates.md`).
- A replaced file is removed in the same commit if nothing else uses it (`grep -rn "<name>"
  Client/src Client/static`), and the change goes into `Client/Changelog.md` under `### Removed`
  when it was a download the visitor could see.
