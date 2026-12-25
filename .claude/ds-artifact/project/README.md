# AVS4YOU Website Design System

The design system of avs4you.com, the home of the AVS4YOU software family (video, audio and image tools for Windows): colours, the type scale, spacing, radii, shadows, the components the site is built from, and how a page is composed. Use it to build or review a page of the site.

**Status: version 2.** 51 colours and 78 other tokens, 76 components and pages with 254 live examples, three drawings, a brand book, a page guide, a Figma comparison, 116 logos, icons and pictures. The components are the real ones: the previews run the code of the site. See **Not synced yet** for what is not here.

## How to use this system

- **Making a page or a mockup?** Read **Page composition** first (band order, rhythm, which component for which band), then build from the components below. Every value is a CSS custom property of `tokens.css`: `color: var(--text-ink)`, `border-radius: var(--radius-md)`, `padding: var(--space-20) var(--space-25)`.
- **Components** are the React components of the site (Next 16, React 19, SCSS modules), compiled into `components/bundle.js` as `window.AVS4YOU`; the README of each names its file, its properties and its pages. Three drawings the site has no component for (`PricingTable`, `ProductHero`, `Modal`) are plain HTML with classes that begin with `avs-`.
- **A value that is not here is not invented.** Build what the page needs from tokens and report the gap.
- **Where the values come from**, in order of precedence (the site wins any conflict):
  1. The code of the site, repository `AVS4YOU/www`: `Client/src/styles/tokens.scss` for the values, `Client/src/components` and `Client/stories` for the components. Everything here but the guidance is generated from them.
  2. The live site avs4you.com, read as computed styles on 2026-12-18 (sizes, colours, paddings of the home page): the contrast figures and the text styles.
  3. Figma "DS-AVS4you" (file `OSEfVv143B6qTFvvekFFVY`): text styles, the palette, grids, icon-button names.
  4. Figma mockups (Main page, Audio Editor, ALL AVS PRODUCTS): only for what 1–3 lack. They were opened; they add no new tokens (see `figma-diff.md`).

## Visual foundations

### Bands

A page is a stack of full-width **bands**. Most are white (`surface-white`); a warm band `surface-cream` (`#fff9f1`) carries the reviews; `surface-sky` is the light blue tint. The page frame is dark: the header, the cookie bar and the footer are `surface-header` (`#32393e`), and the landing pages have one dark Trust band. Text on dark is `text-on-dark`.

### Colour roles

- **Blue is the action colour.** `brand-blue` fills the Download button; `brand-blue-hover` is its hover; `brand-blue-link` is text links and list bullets.
- **Orange is the warm accent.** `brand-orange` marks the selected state of the category selector and promo buttons; `orange-soft` is the Free flag, stars, hover on menu items; `orange-deep` is the flag's fold.
- **Greys carry text.** `text-black` for names, `text-ink` for titles, `text-body` for copy, `text-muted` for placeholders and labels, `text-grey-s` and `text-reviews` for metadata.
- **Promo** uses `navy-promo` and `gold-promo` for the announce bar only.
- **Status.** `danger` (`#ff0c3e`) for form errors; `red-strong`, `red-bright` and `success` are the Figma palette reds and green; `success-mark` is the green disc of the check icon.

### Contrast

The site's own pairs are kept exactly and flagged in each token's usage. They miss 4.5:1 in these places: white on `brand-orange` 2.2:1 (selected pill, orange button), white on `orange-soft` 2.0:1 (Free flag), `blue-label` on white 3.2:1, `text-grey-s` on white 3.3:1, `border-control` on white 1.8:1, `text-on-dark-muted` 4.0:1 and `blue-sky` 4.1:1 on `surface-header`, white on the nav hover orange 2.0:1. Everything else clears AA (white on `brand-blue` 4.6:1, `text-body` 7.5:1, white on `surface-header` 11.7:1). New work that is not copying an existing element should meet 4.5:1.

### Type

- **Open Sans** (400, 500, 600, 700) on every page, hosted by Google Fonts on the site; here the files are in `fonts/`. Weight 500 is the default body weight. Never set body copy in 400 unless it is a link (16/400) or a description under a section title.
- **Poppins**, Montserrat and Magnolia Script are no longer in the code of the site; the family `promo` stays here only as a name. The campaigns have faces of their own: Creepster (Halloween), Sora and Unbounded (Black Friday). Do not use any of them in new work.
- The scale (see Typography): Hero 55/65 600 (home page: 47 at 1370px, 34 at 1050px; landing pages: 48 at 1200px, 32 at 470px); band title 46; section title 32/700 (24 at 700px); block title 30/600; product title 28/700; sub 20/600; body 18/500; body small 14/500; caption 13/500; nav 12/500 uppercase; button 18/500 uppercase.
- **Figma differs**: DS-AVS4you sets the same family (Open Sans) but names three Hero sizes MAIN Desktop 64, Tablet 48, Mobile 32, a menu style of 14/600 and an H1 ladder 48 / 40 / 30; the site renders the Hero at 55 and the menu at 12/500. The site wins; the Figma ladder is in **Sources and differences**.

### Spacing and grid

- Band padding 100px top and bottom (50px at 750px); Trust band 112 / 80 / 48.
- Inside a band: title to description 20–32, description to buttons 25, between buttons 25, list items 10 apart.
- Content width 1180px (cards 1181), footer 1210px, menu 1550px, Hero copy 750px. Main breakpoints: 470 (phone), 600, 700 (titles step down), **1050** (menu becomes a burger, footer an accordion, rows stack), 1200 (Hero title of the landing pages 48), 1400; the tokens `bp-*` hold all 17 in use.
- Figma layout grids: XL 1280 (12 columns), XL 1432 (current), S 768 (6 columns), XS 320 (2 columns).

### Radii, shadows, borders

- **Radius 5px** is the site's one standard: buttons, inputs, panels, table cells. The landing pages have cards of 10, 15 and 20px and pills of 50px. 6px for the promo button, 60px pill for the category selector, 50% for round arrows, 1px for the checkbox box.
- **Shadows** are soft and grey: dropdown `0 3px 12px rgba(0,0,0,.16)`, FAQ panel `3px 3px 24px rgba(154,154,154,.16)`, table `0 5px 7px rgba(0,0,0,.2)`. Cards do not otherwise carry shadows; screenshots carry a 1px `border-card` frame.

### Imagery and motion

- Product screenshots (Windows UI on white or on a photo) sit in a 1px `border-card` frame; behind a corner of the screenshot sits a dotted pattern (orange on the right-hand image, blue on the left-hand one). Heroes are dark photographs under a 40% black scrim.
- Motion is short: 0.2s linear for menu hover and background colour; 0.2s ease-out for the FAQ icon; 0.5s for FAQ height and the mobile drawer. Honour `prefers-reduced-motion`.

## Components: which one for which job

- **Actions.** `Button` blue for Download and Buy; orange for promo; white and outline on photos and dark bands. `DownloadScrollButton` adds the EULA line. `Link` is the second action. `SliderArrow` for sliders, `ScrollUpButton` for back to top.
- **Forms.** `Input` (floating label), `Checkbox`; whole forms: `SupportForm`, `PartnersForm`, `EducationForm`, `GiveawayForm`, `CouponForm`; `FormIsSent` after them.
- **Content.** `SectionTitle` and the heading ladder, `Text` and bullet list, `FreeFlag`, `ContentSelector`, `PanelCollapse` (FAQ), `HappyUsers` (stars), `Table`, `ContentCard`, `ImageGQL`, `PricingTable` (a drawing).
- **Navigation and overlays.** `AdventBanner`, `Header`, `LanguageSelector`, `Footer`, `CookieMessage`, `InfoPopup`, `ExitPopup`, `Modal` (a drawing).
- **Sections.** `ContentRowItem`, `ProductPageBlocks`, `VideoEditingSections` (hero, trust band, steps, specs), `ReviewScreen`, `ReviewsSection`, `ProductHero` (a drawing); whole pages: `PageMain`, `PageProduct`, `PageBuy` and others.

| Group | Components |
|---|---|
| Welcome | Welcome |
| Foundations | BreakpointsAndWidths, Colours, RadiiAndShadows, Spacing, Typography |
| Assets | IconsAndLogos |
| Base | Button, ContentSelector, FreeFlag, ImageGQL, InfoPopup, LastDay, Link, PageContentWrapper, PanelCollapse, ScrollArea, ScrollUpButton, SectionTitle, SliderArrow, Table, Text |
| Forms | Checkbox, CouponForm, EducationForm, FormIsSent, GiveawayForm, Input, PartnersForm, SupportForm |
| Navigation | BurgerButton, DropdownElement, FooterItem, LanguageSelector, MenuDropdown, MenuItem, MenuWrapper |
| Page frame | CookieMessage, ExitPopup, Footer, Header, Layout |
| Product page | AIPluginsBlock, ContentCard, ContentRowItem, DownloadScrollButton, HappyUsers, HeaderDownloadButtons, HeaderRowItem, InstalledPage, ProductPageBlocks, Testimonials, VideoEditingSections, VideoEditorBlocks, VideoEditorSubscription |
| Carousels | BenefitsCarousel, FeaturesCarousel, GartnerSnippet, PowerSection, ReviewCarouselItem, ReviewScreen, ReviewsCarousel, ReviewsSection, ScreenshotCarousel, ToolsSlider |
| Campaigns | AdventBanner, BlackFridayBanner, BlackFridayWheel, HalloweenSideBanner |
| Templates | PageMain, PageProduct, PageBuy, PageSpecialOffer, PageWithForm, PageAfterInstallation, PagePlainText |
| Drawings, not in the code | Modal, PricingTable, ProductHero |

Each has a live preview and a README: the source file, its stories, properties, the tokens and pages that use it, what the consumer provides, states, and rules. A name that ends in Phone, Tablet or Laptop is the same component in a window of that width.

## Known traps

- **One blue Button per band.** A second action is a `Link`.
- **Orange is not a second primary.** Orange fills mark selection and promo; never put Download on orange.
- **Don't recolour the logo.** Use `avs4you-logo-white.svg` on `surface-header` and photos, `avs4you-logo-black.svg` on light bands.
- **`#3498db`** (an old table header) and the `#0000ee` default link of unstyled anchors are legacy; do not reuse them.
- **Open Sans 500 is the body weight**; copying a 400 body from another site makes the page look thin.
- **Hover is not enough for the menu**: provide a visible focus style (in new work a 3px `blue-focus` outline).
- **Segoe UI** is only the spare font of the Halloween banner; Poppins, Montserrat and Magnolia Script are gone from the site CSS.

## Page composition

See the **Page composition** section: the usual band order of the home and product pages (announce bar → header → Hero → category selector and product rows → awards → reviews → footer), spacing and the rules that hold them together.

## Assets

- **Logos**: the AVS4YOU mark as the site ships it, white and black (2 files).
- **Icons**: the interface icons of `Client/src/images/common/icons` and `main-page/icons` (mostly two-ink SVG).
- **Awards**: the award badges of the home page (PNG).
- **Flags** and **Social**: the icons of the language selector and of the footer.
- **Program pictures** and **Shared pictures**: what more than one file of the site uses.

Each group's README says where its files come from and how to use them.

## Content

- Product names stay as written: AVS Video Editor, AVS Video Converter, AVS Video ReMaker, AVS Audio Editor, AVS Media Player, AVS Image Converter. The family is **AVS4YOU** (all caps in headings, `avs4you.com` in URLs).
- Button labels are short and uppercase by CSS: "Download now", "Buy now", "Learn more", "Open calendar", "I Agree". Write them in sentence case in the source.
- Free products carry a **Free** flag. Headlines are plain declarative English sentences ("Produce spectacular video, audio content and even more, without any limitations"). No emoji.
- Locale switcher, `English` default; the site is translated, copy lives in i18n files.

## Open questions

- **Figma, read.** All seven pages and the three mockup files were opened. Layer names, sizes, paddings, radii and style names were read; pixel-level hover and stroke values on the icon buttons, Layouts, menu & footer and Head banners were not. Details in **Sources and differences**.
- The product-page mockup (Audio Editor) shows a product hero and a pricing comparison table that the site has no component for: `ProductHero` and `PricingTable` are drawings.
- The README of a component names the pages that use it; which pages should move to it is not decided.

## Not synced yet

- Dark theme (the site has none); hover and focus of the components: point at them in a preview.
- Product screenshots and hero photos as files: they are only in the previews, as smaller copies.
- The texts are English; the longest menu is shown in French. The other languages are in the Storybook of the site.
- What needs a server is a stand-in: reCAPTCHA, the reviews of Gartner, the forms API, analytics.
- Figma: hover colours and stroke widths of icon buttons, the `#ccc` hex, disabled-state hex, pixel values on Layouts, menu & footer and Head banners.

## Keeping it in sync

Generated by `.claude/ds-artifact` of the repository from `Client/stories`, `Client/src/components` and `Client/src/styles/tokens.scss`. When the site changes, run the build again; change a value in `tokens.scss`, an example in a story, a rule in `.claude/ds-artifact/texts`. Do not edit the generated files.
