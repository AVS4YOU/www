# Page composition

How an AVS4YOU page is put together, taken from the home page and the product pages in `AVS4YOU/www` (`Client/src/pages`, `Client/src/screens`).

## The frame

1. **AdventBanner** (only during a promo), 64px.
2. **Header**, 60px, `surface-header`.
3. Page bands.
4. **Footer** on `surface-header`.
5. **CookieMessage**, fixed to the bottom until accepted.

## The home page, top to bottom

| Band | Component | Ground | Notes |
|---|---|---|---|
| Hero | `PageMain`, `HeaderDownloadButtons` | photo + `overlay-hero` | H1 55/65, lead, Download now + Learn more |
| Statement | `Text`, style `band-title` | `surface-white` | "Turn your ideas into exciting content", 100px above, 80px below |
| Category switch | `ContentSelector` | `surface-white` | Video / Audio |
| Product list | `ContentRowItem` x N | `surface-white` | alternate image left / right, 180px between rows |
| Awards | badges of the group Awards | `surface-white` | eight badges with captions |
| Reviews | `ReviewScreen` | `surface-cream` | one quote at a time, stars and the number of reviews, a link to Trustpilot |

The dark Trust band (`surface-header`, stars, the number of users, a slider of reviews) is on the landing pages: `VideoEditingSections`.

Product pages follow the same grammar: Hero (product name, Download), features with `ContentRowItem`-like alternating blocks, specs, steps, reviews, a closing Download band.

## Rhythm

- Vertical: band padding 100 desktop, 50 phone (Trust 112 / 80 / 48). Between a band title and its content 32 (24 below 1200px).
- Horizontal: content 1180 wide, 15px gutters; 40px side padding at 1050px and below, 16px on phones.
- Alternation: white, cream, white, dark. Never two dark bands in a row.

## Rules

- One blue Button per band; Download now is always the blue one.
- Free products wear the `FreeFlag`.
- Titles centre in section bands; product copy is left-aligned beside its screenshot.
- At 1050px the menu becomes a burger and rows stack with the picture on top.
- Hero photographs are dark with the 40% scrim; white text only.
