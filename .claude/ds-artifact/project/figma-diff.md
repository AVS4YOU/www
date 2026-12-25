# Sources and differences

What was read, from where, and where the sources disagree. The site always wins.

## Read

- **avs4you.com home page**, computed styles at a 1440px viewport: hero, buttons, headings, lists, flag, cookie bar, header, footer, dropdown, category selector.
- **`AVS4YOU/www`** (`Client/src/components/**`): button, text, input, input-checkbox, free-flag, category-selector, panel-collapse, menu-wrapper, menu-item, dropdown-element, footer, footer-item, cookie-message, content-row-item, table, review-screen-new, trustSection, heroSection, sectionTitle, download-scroll-button.
- **Figma DS-AVS4you**, page UI, through the editor's side panels only (nothing was edited): page list (UI, Layouts, Icons, menu & footer, Logo, Head banners, cover); frames Colors, Buttons_Desktop, Buttons_Mobile, Inputs_Desktop and the icon-button set (30 / close, 30 and 45 / arrow left, right, down, with white or orange border); the complete text-style list (below) and the Colors frame's hex labels (below); colour style names (Blue, Red, Orange, Green, Grey, BG, TEXT incl. TEXT / Orange link, ICONS); effect styles (glass effect box, Shadows); layout grids (XL 1280 / 12 columns, XL 1432 current, S 768 / 6, XS 320 / 2); the unstyled palette hex values #157BF2, #555555, #83B92E, #CC0000, #EE0000, #FE9235, #FFF9F1, #FFFFFF, #000000.

## Figma text styles (read)

Font: **Open Sans** (confirmed in the style editor: MAIN Desktop = Open Sans SemiBold 64, menu CAPS 14 = Open Sans SemiBold 14, line height auto).

| Group | Styles (size / line height) |
|---|---|
| Top level | MAIN Desktop 64, MAIN Tablet 48, MAIN Mobile 32, menu CAPS 14 (all auto) |
| Desktop | Main Text 24/40, H1 48, H2 32, H3 24, H4 16/30, H5 14/26, XL Text 22, L text 18, M text 16/24, S text 14, Head FAQ 22 |
| Tablet | H1 40 |
| Mobile | Main Text 18/30, H1 30, H2 24, H3 16, H4 14, XL Text 18, L Text 16, M Text 14, S text 13/20, Header FAQ 18 |
| LIST | Desktop list 20, Tablet list 16, Mobile list 14 |
| LINK | Link 16, 18, 14, 13 |
| BUTTON | Button 18, Button 16, CAPS 18, Button Mobile 16 |

Weights of styles other than the two above were not opened.

## Figma colours (Colors frame, hex labels)

#299BEF, #157BF2, #83B92E, #F4FBE9, #FFF9F1, #EEF8FF, #32393E, #F9F9F9, #EEEEEE, #BBBBBB, #666666, #CC0000, #EE0000, #FE9235, plus #555555 and #000000 in fills. Colour styles: BG / Light yellow (#FFF9F1), BG / Light blue (#EEF8FF), BG / Light grey XS (#F9F9F9), BG / Light grey S (#EEEEEE), BG / Header - Footer (#32393E), BG / Light green (#F4FBE9), Orange (#FE9235), Grey, ICONS / Light blue, TEXT / Black, TEXT / Grey S, TEXT / Orange link. Style-to-hex pairs for the last four are by position and not verified.

## Figma buttons and inputs (read)

**Buttons_Desktop** (layer names, one size, geometry read on MAIN Blue and Border Orange): text `Button 18`, auto layout, **padding 32 / 16, gap 10, radius 3, height 57**, width hugs (222 for MAIN Blue, 184 for Border Orange). Variants: MAIN Blue (fill #157BF2, white text), MAIN Red (#EE0000), MAIN Disabled, Orange, Border Orange (stroke style Orange, #FE9235), Border Blue, Blue, Red, Disabled, Review, a `button 18 / double` variant and a radio-button text link in orange. Each state is labelled Normal, Hover / Active, Disabled. Circle step buttons: `48 / step` ("circle buttons 48 px"). A note on the frame: transparent background at 75%.

**Inputs_Desktop**: the frame's note says: base width **348**, fields centred on the page unless the layout says otherwise, **24px between fields**. Field `input`: 348 x 42 (hug), **padding 10, radius 3, border colour style "Inputs UI / #ccc border forms"**, text TEXT / Grey S and Grey XS, labels TEXT / Black, link TEXT / Blue link. States: Normal, Hover, Active, Field (filled), Error (light yellow fill, BG / Light yellow), Disabled. Variants: single-line input, textarea (Normal, Active / Field, Disabled), and the subscribe row (input + orange button: Normal, Active, Press btn).

| Aspect | Figma | Site | Winner |
|---|---|---|---|
| Button radius | 3 | 5 | site |
| Button padding | 32 / 16, height 57 | per-button CSS (about 18/500 caps, height 50 to 60) | site |
| Primary fill | #157BF2 | #1373E2 | site |
| Red button | #EE0000 | #CC0000 / #EE0000 in places | site |
| Input radius | 3 | 3 to 5 | site |
| Input height / width | 42 / 348 | per form | site |
| Field gap | 24 | per form | site |

Not read: exact hex of the disabled states, the input's #ccc style hex (name says #ccc), hover and active colours, Buttons_Mobile, icon-button geometry (30 and 45), the textarea height.

## Figma: remaining pages and files (read by layer names, not by pixel values)

**Buttons_Mobile.** Button Mobile / Blue CAPS and Red CAPS: fixed width 272, height 50, padding 32 / 14, gap 10, radius 3, text style Button Mobile 16 (caps), fill style Blue (#157BF2). Also Button 18 variants (Red, Orange, Border Orange, Border Blue, Blue), Button 16 / Review and `button mobile / double`.

**Icon buttons.** Named by size: 30px (close normal, close hover, arrow left / right) and 45px (arrow left / right / down), each in plain, white-border and orange-border variants. 30px = small carousel arrows, 45px = large arrows. Border colours: white and Orange (#FE9235). Exact stroke widths not read.

**Icons page.** Size ladder 10, 16, 48, 56, 64, 86, 96 px. Names: 16 white search, 16 white small and big arrow menu, 10 white arrow menu, 16 star, 56 Effects&Filters, 86 label avs / collaborate / calendar / support / video / Secure, 96 talk / education / gift / secure, plus icon-moneyback, icon-rules, support, email. The site uses the same sets (see assets/Icons).

**Layouts page.** Responsive specs for the message (contact) form, Review blocks (Capterra and Review in desktop / tablet / mobile versions), FAQ_desktop, a pricing note about the 1 Year and Unlimited subscriptions, and an effects frame. Rule on the page: below 696px the message block keeps the spacing between fields and scales the fields themselves.

**menu & footer page.** Header MENU at 1920, 1680, 1124, 768 and 320 plus MENU 1680 transparent and MENU 1920 open. FOOTER at 1920, 768 and 320 with landing, open and email variants. Spacing marks: 80px and 32px. Rules on the page: the open dropdown does not scale down to the tablet header size; at 1124px the header keeps element and text sizes and only the gaps between items change.

**Logo page.** AVS Logo, `H 24 / logo white` (header, 24px high) and `H 40 / logo white` (40px high).

**Head banners page.** Seasonal promo banners per language (EN, FR, DE, ES, IT, JA): Back to school, Halloween 2026, Valentine's, Easter, Black Friday, 11.11, plus Side banner and Side banner panel sets with Left side and Right side parts. Matches the AdventBanner component in spirit; promo artwork is campaign content and is not part of the system.

**cover page.** File cover, no components.

**Mockup AVS_Main page** (pages Changes AVS, Page 1, Page 4): the Main page frame, `medals` (award row), `star icon` and a button-and-icon note. Everything is already covered by PageMain, ContentRowItem, VideoEditingSections, HappyUsers and the Awards assets.

**Mockup PRODUCTS / Audio Editor** (one page, Desktop / Tablet / Mobile frames): purple product hero with a Download button, alternating feature rows with screenshots, an award row (getapp, software advice, capterra), a cream pricing table, a dark screenshot band, a cream specification block and the footer. New to this system: the product hero, the pricing comparison table and the specification block (ProductPageBlocks, story Specification, covers the last); now added as ProductHero and PricingTable.

**Mockup ALL AVS PRODUCTS** (pages null, Download page new, Draft, screenshots, AI - Video Editor): many product pages, slider and slider-popup frames for the video converter, buy and download pages. Page-level compositions, no new tokens.

Not opened: stroke widths and hover colours of icon buttons, pixel values on the Layouts, menu & footer and Head banners pages, and the inner layers of the two product mockups.

## Differences

| Topic | Figma | Site | Decision |
|---|---|---|---|
| Hero title | MAIN Desktop 64 / 48 / 32 | home page 55/65, 47 at 1370px, 34 at 1050px; landing pages 64 (the Figma size), 48 at 1200px, 32 at 470px | site |
| Blue | #157BF2 in the palette | Button fill `#1373E2`, hover `#428FE8`; `#157BF2` only on hover rules | site for the button; `brand-blue-accent` keeps the Figma value |
| Body font | not read | Open Sans 500 | site |
| Cream band | #FFF9F1 (BG / Light yellow) | `rgb(255,249,241)` | same |
| Menu text | menu CAPS 14, SemiBold | 12 / 500 uppercase (11 and 9 on narrow screens) | site; the footer headings do match Figma (14 / 600 caps) |
| Body text | Main Text 24/40 desktop, 18/30 mobile; L text 18 | 18 / 500, line height normal | site |
| Page H1 | H1 48 (Desktop), 40 (Tablet), 30 (Mobile) | Hero 55 / 48 / 32 | site for the Hero; Figma H1 ladder kept in this note for inner pages |
| Headings | H2 32, H3 24, H4 16/30 | section title 32, block title 30, product title 28 | site |
| Orange | #FE9235 | `#FE9235` / `#FDA050` / `#FB8A29` | same, with the tints named |

## Not checked

Weights of all text styles except two; Buttons_Mobile, disabled and hover colours of buttons and inputs; the 30 / 45px icon-button geometry; Layouts, Icons, Logo, Head banners, menu & footer pages; the three mockup files.
