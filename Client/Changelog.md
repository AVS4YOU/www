# Changelog

## 1.0.130 (29.12.2026)
### New
* All pages load lighter: the HTML of a page is about 50 KB on average, and the texts of a language are downloaded once for all pages
* All pages: the pictures are WebP and weigh much less: the pictures in the HTML of an English page took 1.5 MB on average, now 0.3 MB (`avs-video-screen-recorder.aspx`: 8 MB, now 0.8 MB). They must look the same as before; small coloured details of the program screenshots are the first place to look
* `video-editor.aspx`: the header background of windows narrower than 1700px weighs about 25 KB instead of 8 MB; it must look the same
* Home page, product, download, offer, installed-* and other pages: the header backgrounds and program screenshots appear at once, without the half-second fade-in, and the screenshots that have a heading of their own have it as `alt` text

### Fixes
* Top menu of the site: a click anywhere on a highlighted item opens its link, not only a click on its text (the items of the drop-down menus and of the language list; "Download" and "Buy now" on windows wider than 1050px)
* `avs-video-editor-unlimited.aspx`, `avs-video-editor-year.aspx`, `avs-video-maker.aspx` (phones), `video-editing.aspx`, `video-editing-software.aspx`: the carousels stand in the right place also when the page is opened by its address or reloaded; before, the slides were shifted to the side
* Home page, `avs-special-offer.aspx`, `avs-special-offer-halloween.aspx`, `special-offer.aspx`, `partners.aspx`, `moneyback.aspx`, `padfiles.aspx`: buttons no longer stand inside a second, empty link; they look the same and lead to the same addresses
* `robots.txt`: the lines `/static` and `/page-data` are replaced by `/_next/data`: the first two folders do not exist any more
* `installed-audio-converter.aspx` (FR): the line "Use multi-thread conversion" says so ("Utiliser la conversion multithread") instead of "Convertir des fichiers audio"
* `avs-special-offer.aspx` (DE): the banner says "Multimedia Suite" instead of a sentence about multitrack audio projects
* The Trustpilot button in ZH no longer names Trustpilot twice: the home page and the product pages

### Removed
* Advent Calendar banner on top of all pages is hidden (`SHOW_ADVENT_BANNER = false` in `promo-banners/campaigns.js`); the code stays for the next Advent
* `advent-calendar.aspx` is removed in all 12 languages, also from `robots.txt`; the gift files in `static/advent-calendar-2026/` still open by their addresses
* `upgrade-now.aspx` is removed in all 12 languages; its texts, styles and pictures stay, so the page can be brought back from git history
* `pads/en/Paths.docx`, `pads/icons/Thumbs.db`, `pads/screenshots/Thumbs.db`: working files that were on the site by mistake

## 1.0.129 (25.12.2026)
### New
* `sitemap.xml` is a sitemap index made when the site is built: `sitemap-pages.xml` (every page in all 12 languages with its language alternates, without the 404 pages and the pages that `robots.txt` disallows; 624 URLs today) and `sitemap-guides.xml` (564 `/guides/` addresses, a list kept by hand in `static/sitemap-guides.xml`)

### Fixes
* `avs-video-editor.aspx` (EN), `avs-audio-editor.aspx` and `avs-editor.aspx` (EN, PL, KO, DA, NL, PT, ZH; the written reviews on the other languages stay), `avs-slideshow-maker.aspx`, `avs-video-cutter.aspx`, `avs-video-editor-imovie.aspx`, `avs-video-maker.aspx`, `video-editing.aspx`: the Gartner review carousel is hidden, because Gartner's widget server no longer opens; the stars, titles and review counts stay
* `upgrade-now.aspx`: the page fits phones and tablets (narrower than 1050px): the header, the program tabs, the comparison tables, the two price boxes and the block about a free key are no longer cut off on the right
* `audio-editor.aspx`, `video-editing.aspx`, `video-editing-software.aspx`, `avs-video-screen-recorder.aspx`, `avs-video-editor-unlimited.aspx`, `avs-video-editor-year.aspx`, `avs-special-offer-autumn.aspx`: pictures with capital letters in their file names open (the site looks a file up by its lower-case name, so the build now writes every picture under a lower-case name)
* `upgrade-now.aspx`: the heading "In ... only!" is translated in full in every language, and the page has a title of its own in the browser tab instead of the "About us" sentence; in Polish the month in this heading is in the right form, also on the `register*.aspx` pages
* `upgrade-now.aspx`, `register.aspx`, `register-ac.aspx`, `register-vc.aspx`: the line with the date the offer is valid till is worded correctly (no repeated words in IT, FR and ES; the month in KO, PL and ZH)
* `partners.aspx`: the heading above the form is translated in the 11 non-English languages
* `special-offer.aspx`, `avs-special-offer.aspx` (both buttons), `avs-special-offer-halloween.aspx`: the "download now" button downloads the installer in the 11 non-English languages too (its address started with the language code, e.g. `/dehttps://downloads.avs4you.com/...`)
* `avs-special-offer.aspx`, `avs-special-offer-autumn.aspx`, `avs-special-offer-halloween.aspx`, `special-offer.aspx`, `avs-video-cutter.aspx`, `avs-video-editor-imovie.aspx`, `avs-video-maker.aspx`, `avs-video-editor-unlimited.aspx`, `avs-video-editor-year.aspx`, `summer-sale.aspx`: the page title is shown translated instead of in English; the cutter, iMovie and video maker pages have a longer title that says what the page offers
* `summer-sale.aspx`, `education.aspx`, `register.aspx`, `register-ac.aspx`, `register-vc.aspx`: the meta description is shown translated instead of in English; the one-line descriptions of the education and register pages are rewritten
* Stray spaces and a line break are removed from the page title of `support.aspx` (NL) and `about-us.aspx` (DA) and from the meta descriptions of `avs-free-image-converter.aspx` and `avs-free-video-converter.aspx` (DE)
* `padfiles.aspx`: the page title and meta description, and `avs-slideshow-maker.aspx` and `video-editing.aspx`: the meta description, are shown translated instead of in English
* Translations: 45 missing PT texts of the AVS Video Editor, AVS Video Converter and AVS Video ReMaker pages
* Translations: 38 missing PT texts of the Affiliates, Privacy Policy and Installed pages
* Translations: 35 missing PT texts of the AI plugins blocks (AVS Video Editor and AVS Video Converter pages)
* `avs-video-screen-recorder.aspx`: 45 PT texts that were shown in English are translated
* Translations: 47 PT texts that were shown in English are translated on the landing and special offer pages (`video-editor.aspx`, `avs-special-offer.aspx`)
* Translations: missing texts are added and texts that were shown in English are translated: DA 262, KO 256, NL 259, PL 244, ES 129, JP 110, ZH 963, IT 76, FR 47, DE 31 texts
* Footer: the "Follow Us:" label above the social network icons is shown again in every language (it was empty)
* `partners.aspx`: the heading above the form is shown again and the meta description is no longer cut at the colon
* `upgrade-now.aspx`, `support.aspx`: the page title and three texts of `upgrade-now.aspx` are shown translated instead of in English
* The 404 page, `moneyback.aspx` and `privacy.aspx` have a page title and a meta description in all 12 languages (both were empty, so the browser tab and search results showed no title)
* `support.aspx`, `upgrade-now.aspx`: the meta description is added in all 12 languages (it was empty)
* `mov-video-editor.aspx`, `powerful-video-maker.aspx`, `precise-video-cutting-tools.aspx`, `youtube-video-editor.aspx`, `youtube-video-editor-2.aspx`: page title and meta description in all 12 languages (the title was missing, the description empty)
* `avs-video-cutter.aspx`, `avs-video-editor-imovie.aspx`, `avs-video-maker.aspx`, `avs-video-editor-unlimited.aspx`, `avs-video-editor-year.aspx`, `avs-video-remaker-giveaway.aspx`, `video-editor.aspx`, `video-editing-software.aspx`, `avs-video-screen-recorder.aspx`: meta description in all 12 languages (it was empty or missing)
* `avs-video-screen-recorder.aspx`, `video-editing-software.aspx`: the page title is shown translated instead of in English
* All pages: the language links in the page head (hreflang) use the valid code `ja` for Japanese instead of `jp-JA`, list the Chinese copy (`zh`) and add `x-default` (the English page); the canonical and hreflang links take the site address from one place
* `robots.txt`: the Chinese (`/zh/`) copies of `advent-calendar.aspx`, `mov-video-editor.aspx`, `powerful-video-maker.aspx`, `precise-video-cutting-tools.aspx`, `installed.aspx` and `summer-sale.aspx` are disallowed like the copies in the other languages
* `robots.txt`: the Disallow lines of the 11 non-English locales start with a slash (`/de/summer-sale.aspx` instead of `de/summer-sale.aspx`), the only form robots.txt allows
* `robots.txt` names the sitemap of the blog (`https://www.avs4you.com/blog/sitemap_index.xml`) as well as `sitemap.xml`
* `avs-special-offer.aspx`, `avs-special-offer-autumn.aspx`, `avs-special-offer-halloween.aspx`, `special-offer.aspx`, `uninstall-offer.aspx` and the seven `installed*.aspx` pages: meta description in all 12 languages (it was empty)
* Fonts: pages no longer load Google Fonts families, styles and stylesheets that nothing on the site uses; the pages look the same
* Colours that differed by a shade are now one colour on all pages. What can be noticed: borders of the fields in the forms of `education.aspx`, `partners.aspx`, `support.aspx` and `avs-video-remaker-giveaway.aspx` and thin dividing lines are a little darker; the dark grey text of the `installed-*` pages, `uninstall-offer.aspx`, `upgrade-now.aspx`, `summer-sale.aspx`, `avs-special-offer-autumn.aspx` and `avs-special-offer-halloween.aspx` is a little darker; the blue of links and buttons on `installed-audio-converter.aspx` and `installed-video-converter.aspx` is the blue of the other pages
* Windows of some widths get the layout of the neighbouring size, because close breakpoints are now one. Phones 451-470px wide: the narrow phone layout on `support.aspx`, `education.aspx`, `partners.aspx`, `moneyback.aspx`, `avs-slideshow-maker.aspx`, the three register pages and the home page. 601-620px: the tablet layout on `about-us.aspx`, `downloads.aspx`, `education.aspx`, `partners.aspx`, `support.aspx`, `moneyback.aspx` (on `affiliates.aspx` only the shared blocks). 781-800px: product rows with the picture under the title on the home, product and offer pages. 801-850px: the wide layout on `support.aspx`, `education.aspx`, `partners.aspx`, `moneyback.aspx`, `avs-video-maker.aspx`, `avs-slideshow-maker.aspx`
* `installed.aspx`, `installed-audio-converter.aspx`, `installed-video-converter.aspx`, `installed-audio-editor.aspx`, `installed-video-editor.aspx`, `installed-video-remaker.aspx`, `installed-pack.aspx`, `uninstall-offer.aspx`, `upgrade-now.aspx`, `avs-video-remaker-giveaway.aspx`, `summer-sale.aspx`: subtitles and prices written in 29px are 28px, about one pixel smaller
* Corners of cards and buttons are 1-2px rounder or squarer on `video-editing.aspx`, `avs-video-cutter.aspx`, `avs-video-editor-imovie.aspx`, `avs-video-maker.aspx`, `avs-slideshow-maker.aspx`, `advent-calendar.aspx`, `summer-sale.aspx`, `installed-audio-converter.aspx` and `installed-video-converter.aspx`
* The soft shadow is now the same around the forms of `education.aspx`, `partners.aspx` and `support.aspx`, the price blocks of the three register pages and the questions on `support.aspx`, `avs-editor.aspx`, `avs-video-editor.aspx` and `avs-free-video-converter.aspx`
* `summer-sale.aspx` and the cookie message: when the web font cannot load, the text uses a sans-serif font instead of a serif one
* `summer-sale.aspx`, `special-offer.aspx`, `avs-special-offer.aspx`, `avs-special-offer-halloween.aspx`, `avs-special-offer-autumn.aspx`, `avs-video-maker.aspx`, `avs-slideshow-maker.aspx`, `video-editing.aspx`: headings, buttons and texts written in Montserrat use Open Sans like the rest of the site. The letters are a little narrower, so some texts take one line less and buttons are a few pixels narrower. Montserrat is no longer loaded on any page
* All pages: the page no longer asks the outside service `ipapi.co` for the visitor's country on the first page of a visit; no page used the answer
* The "70% OFF" pop-up shown when the mouse leaves the page is no longer shown after a visit to `register.aspx` in the 11 non-English languages, nor after `register-ac.aspx` and `register-vc.aspx` in any language (only the English `register.aspx` switched it off)
* Forms of `education.aspx`, `partners.aspx`, `support.aspx`, `avs-video-remaker-giveaway.aspx` and the coupon form of the program pages (phones): when the request is not accepted (the server answers with an error or cannot be reached), a message under the button says that the request was not sent, in all 12 languages, and the form stays filled in. Before, `education.aspx`, `partners.aspx` and `avs-video-remaker-giveaway.aspx` said the request was sent whatever the server answered, and the other two forms showed nothing
* `support.aspx`: the request is sent only after its files are uploaded. Before, both went at the same time, so on a slow connection a request with files could be refused, and it was sent even when the upload failed; now a failed upload shows the message that the request was not sent. The button also works again after a file dialog is closed without choosing a file
* `upgrade-now.aspx`: the line "Offer prices valid till ..." shows the last day of the current month in the language of the page, as the register pages do (it showed the number of the weekday instead of the day, with the month in English, and the first of the two lines was in English in every language); the month in the heading "In ... only!" is translated too
* `register.aspx`, `register-ac.aspx`, `register-vc.aspx`, `installed.aspx`: a visitor who came from an affiliate (cookie `Site_Tracing`) gets the buy links with the affiliate id, in every language; on these pages the links stayed the ordinary store links. The other `installed*.aspx` pages and `uninstall-offer.aspx` already did this and work as before
* All pages: small pictures are no longer embedded into the HTML of every page, they are loaded as separate files. The HTML of a page is about 300 KB instead of about 1 MB; the pages look the same
* `register.aspx`, `register-ac.aspx`, `register-vc.aspx`, `installed.aspx`, `installed-pack.aspx`, `uninstall-offer.aspx`: the page is no longer blank for a visitor whose `Site_Tracing` cookie names no RegNow affiliate (e.g. `Site_Tracing=other`); such a visitor gets the usual buy links
* `register-ac.aspx`, `register-vc.aspx`: the heading "In December only!" ends with "!" in DE, ES, IT, PL and PT, as on `register.aspx`
* `register.aspx`, `register-ac.aspx`, `register-vc.aspx`: the window that offers to switch from 1 Year to Unlimited is translated in the 11 non-English languages, and a longer translation no longer runs out of the window
* `upgrade-now.aspx`: the heading "Discover the difference between Free and Full versions", the heading "Want to get the full version for free?", the tabs "All software" (was "All softaware"), "Audio Converter" and "Video ReMaker" and the line "Use multi-thread conversion" are translated in the 11 non-English languages; "1 year access" and "Unlimited access" are translated in PT and ZH; the heading and the buttons say "Actualiza ahora" in ES (was "M ahora")
* `avs-special-offer.aspx`: the line "The offer is valid till December 31, ..." is translated in ES, IT, JP, NL, DA, PL, PT, KO and ZH; in DE the sentence is complete
* `partners.aspx`: the line with the address sales@avs4you.com under the form is translated in FR, PT and ZH
* `support.aspx`: the form is translated in the 11 non-English languages: the heading, the fields, the file upload block, the button and the line about the Terms of Service
* `education.aspx`, `support.aspx`: the line about the Terms of Service under the form is a correct sentence in DE (it spoke of a download button) and JP (it ended with two full stops)
* `partners.aspx`, `support.aspx`, `education.aspx`, `avs-video-remaker-giveaway.aspx`, `padfiles.aspx` (JP): the label "Name" has no second asterisk
* The Trustpilot button "Review us on" is translated in NL, DA, PL, PT and KO: the home page, `avs-video-editor.aspx` and the other product pages
* `uninstall-offer.aspx`: the page title in EN and ZH names the offer ("AVS4YOU: Special price for Unlimited Subscription") instead of the "About us" sentence
* `installed-video-editor.aspx`: the page title in EN says "Downloader" (was "Dowloader"); in JP it is the title of this page instead of the one of the affiliate program
* Double spaces are removed from the page title of `about-us.aspx` (IT), `avs-free-video-converter.aspx` (ES), `avs-free-audio-converter.aspx` and `avs-free-registry-cleaner.aspx` (JP), and from the meta description of `avs-free-video-converter.aspx` (EN), `avs-free-document-converter.aspx` (ES), `avs-editor.aspx`, `avs-video-editor.aspx`, `video-editing-software.aspx` and `video-editor.aspx` (ES)

### Removed
* `Client/sitemap.xml` (an old copy from 2021 that no build used) and `Client/sitemap-xml.config.js` (settings of a sitemap plugin that is not installed)
* Halloween side banner: it is no longer written into the HTML of every page (it was hidden by CSS); `SHOW_HALLOWEEN_SIDE_BANNER = false` in `src/components/promo-banners/campaigns.js` switches it, the code stays for the next Halloween

## 1.0.128 (22.12.2026)
### New
* Changed products info: version 26.1.2.8, date 21.12.2026 and sizes of the `_x64` / `_x86` installers and the installation package
* Updated pads files (version, date, file size)

## 1.0.127 (10.12.2026)
### New
* `advent-calendar.aspx`: day 21 gift is a zip with two Year in Review templates (`static/advent-calendar-2026/my-year-in-review-2026.zip`: `My_Year_in_Review_2026.pdf` and `Review_2026.pdf`)

### Removed
* `static/advent-calendar-2026/my-year-in-review-2026.pdf` (it is now inside the day 21 zip)

## 1.0.126 (10.12.2026)
### New
* `advent-calendar.aspx`: day 13 gift file (phone wallpapers, `static/advent-calendar-2026/avs-phone-wallpapers.zip`: Christmas iPhone, Christmas Android, Holly Jolly and Green Christmas Mobile sets, JPG)
* `advent-calendar.aspx`: day 17 gift file (desktop wallpapers, `static/advent-calendar-2026/avs-desktop-wallpapers.zip`: AVS4YOU Original and Green Christmas Desktop sets, PNG)
* `advent-calendar.aspx`: day 21 gift file updated (new version of My 2026 Year in Review)

## 1.0.125 (03.12.2026)
### New
* `advent-calendar.aspx`: day 4 gift file (Christmas planner, `static/advent-calendar-2026/christmas-planner.pdf`)
* `advent-calendar.aspx`: day 24 "Get it now" button (55% off AVS4YOU Unlimited, coupon 26Christmas), the greeting stays under it
* `advent-calendar.aspx`: day 21 gift file updated (fillable My 2026 Year in Review)

## 1.0.124 (01.12.2026)
### New
* `advent-calendar.aspx`: Advent Calendar 2026 in the new design (24 illustrated days, new pop-ups, background music); days open by the full date, so before December 1 all days stay closed; `?preview=1` opens every day for testing
* `advent-calendar.aspx` is translated into all site languages (`advent26*` keys); store links carry the language and currency of the page locale, the ONLYOFFICE Desktop Editors link opens the localized download page where it exists
* Gift files in `static/advent-calendar-2026/`: day 2 (Christmas wish list), day 5 (Christmas quiz), day 9 (AI plugins guide), day 10 (two Christmas invitations in a zip), day 21 (My 2026 Year in Review)
* Day 8: ONLYOFFICE mobile apps instead of the Capterra review; the button opens the localized ONLYOFFICE download page for mobile
* Top banner of the site leads to the Advent Calendar (`SHOW_ADVENT_BANNER` in `layout.js`), banner texts translated into DA, KO, NL, PL, PT, ZH

### Removed
* Videos and images of the 2025 calendar

## 1.0.123 (30.11.2026)
### Removed
* Black Friday "Wheel of Luck" banner and wheel are hidden on all pages (`SHOW_BLACK_FRIDAY = false` in `layout.js`); the code stays for the next Black Friday

## 1.0.122 (24.11.2026)
### New
* Site header stays on screen while the page scrolls (all pages)

### Fixes
* `avs-video-editor.aspx`: "Explore Plugins Marketplace" is a button instead of a text link

## 1.0.121 (23.11.2026)
### New
* `downloads.aspx`: add AVS Image Converter ("Image software" section next to Audio software and a row in the table of installers), the Windows XP / Vista link from `avs-free-image-converter.aspx` now leads to a listed program
* Changed products info: version 26.1.1.297, date 23.11.2026 and sizes of the `_x64` / `_x86` installers and the installation package
* Updated pads files (version, date, file size)

## 1.0.120 (20.11.2026)
### Fixes
* Screenshot headings on product pages show the current version (26.1), taken from products info instead of hardcoded 26.0
* Updated pads files: supported OS is now only Win7 x64, Windows 8, Windows 10, Windows 11 (the x64 installer); file size in KB is rounded as in earlier releases
* DE: the same "Plugin-Marktplatz entdecken" text on all AI plugins blocks
* `avs-free-video-converter.aspx`: AI plugin headings are h2 in all languages (FR and IT had h3)
* `downloads.aspx`: 64-bit / 32-bit labels are translated in all languages
* `avs-free-image-converter.aspx`: the Windows XP / Vista link leads to the classic AVS Image Converter installer (the program is not listed on `downloads.aspx`)
* `installed-video-editor.aspx`: the AVS Audio Editor button downloaded AVS Audio Converter; `installed-video-remaker.aspx`: the AVS Video Converter button downloaded AVS Audio Converter
* `audio-editor.aspx`, `mov-video-editor.aspx`, `powerful-video-maker.aspx`, `precise-video-cutting-tools.aspx`: Windows XP / Vista removed from the platforms under the download buttons
* JP `avs-video-editor-year.aspx`, `avs-video-editor-unlimited.aspx`: translated platforms text without XP / Vista (the untranslated key was shown)
* Installer auto-select: browsers that do not report bitness (Chrome / Edge 90–92) fall back to the user agent string

## 1.0.119 (19.11.2026)
### New
* Redesign page `downloads.aspx` and translate it to all languages
  - Hero with download of the AVS4YOU installation package
  - Video and audio software cards
  - Table of installers for 64-bit, 32-bit Windows and Windows XP with a hint on which one to choose
  - FAQ
* Update AI plugins block for EN, DE, ES, FR, IT, JP (other languages keep the previous blocks)
  - `avs-video-editor.aspx`: "AI Plugins" block with six plugins in two columns, new screenshot and "Explore Plugins Marketplace" link
  - `avs-free-video-converter.aspx`: four plugins with a note on saving online videos and "Explore Plugins Marketplace" button
  - `avs-audio-editor.aspx`: "AI Plugins" block with four plugins and new screenshot instead of "Extend your experience with additional features"
  - `avs-free-audio-converter.aspx`: "Create music with AI" block with new screenshot instead of "Create audio files for any purpose"
* Hide banner "Black Friday 2026" (the code of the banner and the Wheel of Luck is kept; the wheel opens only from the banner, so it is not available while the banner is hidden)
* Support three installer sets for release 26.1.1: `_x64` and `_x86` for Windows 7–11, classic installers for Windows XP / Vista
  - Download buttons on product pages, landing pages and the main page lead to the `_x64` installers; 32-bit Windows gets `_x86`, Windows XP / Vista gets the classic installer (not on `downloads.aspx`, where the visitor picks the installer)
  - Changed products info: version 26.1.1.293, date 20.11.2026 and sizes of the new installers, separate version and size of the Windows XP / Vista installers
  - `downloads.aspx`: version 26.1.1.293 in product cards, version 26.0.3.6 in the Windows XP / Vista column
  - Product pages: platforms Windows 11, 10, 8.1, 8, 7 and a link to `downloads.aspx` for Windows XP / Vista
  - Updated pads files (version, date, file size, x64 download link)

## 1.0.118 (18.11.2026)
### New
* Add banner "Black Friday 2026" that opens the Black Friday Wheel of Luck (desktop only)
* Redesign the Black Friday Wheel of Luck
  - New wheel with 8 prizes: \$10, 25%, 35%, 45% (AVS4YOU Unlimited Subscription), 30%, 40%, 50% (AVS4YOU 1 Year Subscription) and Mystery (100% AVS Video ReMaker 1 Year Subscription)
  - Coupons: `Unlim10`, `Main25`, `Top35`, `Wheel45`, `ANYeR30`, `Av40Sub`, `50AnlAV`, `Mystery26`
  - The Mystery prize drops once per 100 spins, the other prizes share the rest equally
  - Idle rotation, spin animation and sounds (spin, stop click, win bell) with a mute button
  - Result screens for percent, dollar and Mystery prizes; one spin per visitor per day

## 1.0.117 (09.11.2026)
### New
* Changed products info (version, date, file size)
* Updated pads files

## 1.0.116 (02.11.2026)
### New
* Remove banner "Halloween 2026"
* Remove side banner "Halloween 2026"

## 1.0.115 (16.10.2026)
### New
* Add banner "Halloween 2026"
* Add side banner "Halloween 2026"

## 1.0.114 (17.09.2026)
### New
* Remove banner "Back to school"

## 1.0.113 (03.09.2026)
### New
* Remove banner "AI-POWERED"
* Add banner "Back to school"

## 1.0.112 (22.04.2026)
### Fixes
* Update quality of ai-block image at `avs-video-editor.aspx`
* Update quality of ai-block image at `avs-free-video-converter.aspx`
* Update quality of ai-block image at `avs-free-image-converter.aspx`

## 1.0.111 (20.02.2026)
### New
* Changed products info (version, date, file size)
* Updated pads files

## 1.0.110 (16.02.2026)
### New
* Removed banner "Valentine's day"
* Add banner "AI-POWERED"

## 1.0.109 (10.02.2026)
### New
* Add banner "Valentine's day"

## 1.0.108 (06.02.2026)
### New
* Changed products info (version, date, file size)
* Updated pads files

## 1.0.107 (05.02.2026)
### New
* Added new block about ai into `avs-video-editor.aspx`
* Added new block about ai into `avs-free-video-converter.aspx`
* Added new block about ai into `avs-free-image-converter.aspx`

## 1.0.106 (19.01.2026)
### New
* Added X-Frame-Options header to prevent clickjacking attacks

## 1.0.105 (30.12.2025)
### New
* Removed `advent-calendar.aspx` page
* Hide banner for `advent-calendar.aspx` page

## 1.0.104 (22.12.2025)
### New
* Add new file christmas_video_ideas_checklist_2026.pdf in static folder for link

## 1.0.103 (18.12.2025)
### New
* Update zip file for download and image from card of 19 December

## 1.0.102 (16.12.2025)
### New
* Update zip file for download and image from card of 17 December

## 1.0.101 (12.12.2025)
### New
* Update zip file for download and image from card of 14 December

## 1.0.100 (09.12.2025)
### New
* Update zip file for download and image from card of 10 December

## 1.0.99 (05.12.2025)
### New
* Update zip file for download and image from card of 5 December

## 1.0.98 (28.11.2025)
### New
* Removed banner 'Black Friday 2025' with Black Friday Lucky Wheel
* Add banner 'Advent Calendar 2025'
* Changed products info (version, date, file size)
* Updated pads files

## 1.0.97 (27.11.2025)
### New
* Returned opening of expired cards
* Corrected popup height of open cards
* Valid date and texts of cards fixed
* Returned the music header from 2024 year, header of Layout hidden

## 1.0.96 (26.11.2025)
### New
* Updated links in `uninstall-offer.aspx`
* Languages dropdown-menu at tablets adaptive fixed 
* Add `advent-calendar.aspx` page for advent-calendar event 2025

## 1.0.95 (11.11.2025)
### New
* Added banner 'Black Friday 2025' with Black Friday Lucky Wheel
  - Added 8 prize options: \$10, 10%, 20%, 30%, 100%, and Surprise (50%)
  - Integrated coupon system with the following codes:
    - `Unlim10`, `Friday10` - \$10 discount
    - `10BlackF` - 10% discount
    - `BFunlim20`, `AVSYear20` - 20% discount
    - `AVUnlim30` - 30% discount
    - `ALuck50` - 50% Unlimited Subscription (Surprise prize)
    - `BRe8maker` - 100% AVS Video ReMaker 1 Year Subscription
  - Added cookie-based limitation (one spin per day per user)
  - Implemented audio player with casino music (`operation_casino.mp3`)
  - Created congratulations screen with coupon display and redeem button

## 1.0.94 (31.10.2025)
### New
* Removed banner 'Halloween 2025'

## 1.0.93 (29.10.2025)
### New
* Updated links in `uninstall-offer.aspx`

## 1.0.92 (28.10.2025)
### New
* Added banner 'Halloween 2025'
* Removed 'Refer Friends' button

## 1.0.91 (10.10.2025)
### New
* Updated price block layout in `register.aspx` only for fr locale

## 1.0.90 (03.10.2025)
### New
* Changed prices for jp locale in `uninstall-offer.aspx`
* Changed prices for jp locale in `installed-video-editor.aspx`
* Changed prices for jp locale in `installed-video-converter.aspx`
* Changed prices for jp locale in `installed-video-remaker.aspx`
* Changed prices for jp locale in `installed-audio-editor.aspx`
* Changed prices for jp locale in `installed-audio-converter.aspx`
* Changed prices for jp locale in `installed-pack.aspx`
* Changed products info (version, date, file size)
* Updated pads files

## 1.0.89 (01.10.2025)
### New
* Changed prices for jp locale in `register.aspx`

## 1.0.88 (17.09.2025)
### New
* Changed products info (version, date, file size)
* Updated pads files

## 1.0.87 (01.08.2025)
### New
* remove banners 'Summer Sale 2025'
* add Disallow for page `/summer-sale.aspx`
* Changed products info (version, date, file size)
* Updated pads files

## 1.0.86 (11.07.2025)
### New
* Updated buy links on `/register.aspx` (all languages)
* Added banners 'Summer Sale 2025'
* Added page `/summer-sale.aspx`

## 1.0.85 (19.06.2025)
### New
* Restore buy links on `/register.aspx` (all languages)

## 1.0.84 (27.05.2025)
### New
* Updated buy links on `/register.aspx` (all languages)

## 1.0.83 (16.05.2025)
### New
* Updated buy links on `/register.aspx` (en)

## 1.0.82 (24.04.2025)
### New
* Removed banner 'Easter 2025'

## 1.0.81 (08.04.2025)
### New
* Added banner 'Easter 2025'

## 1.0.80 (25.02.2025)
### New
* Changed products info (version, date, file size)
* Updated pads files

### Fixes
* Fixed links for Unlimited and 1 year subscription

## 1.0.79 (17.02.2025)
### New
* Removed banner 'St. Valentine 2025'

## 1.0.78 (11.02.2025)
### New
* Added banner 'St. Valentine 2025'

## 1.0.77 (06.02.2025)
### New
* Changed products info (version, date, file size)
* Updated pads files
* Added Blog on header

### Fixes
* Fixed blog link for footer

## 1.0.76 (20.01.2025)
### New
* Added Upsellit tag
### Fixes
* Fixed Facebook link on site

## 1.0.75 (19.12.2024)
### New
* Removed event 'Advent Calendar 2025'

## 1.0.74 (29.11.2024)
### New
* Added event 'Advent Calendar 2025'

## 1.0.73 (21.11.2024)
### New
* Added event 'Black Friday 2024'

## 1.0.72 (02.10.2024) 
### New
* Removed banner 'French Days Sale'

## 1.0.71 (16.09.2024)
### New
* Added banner 'French Days Sale'

## 1.0.70 (12.08.2024)
### New
* Changed products info (version, date, file size)
* Removed banner 'Olympic deal'

## 1.0.69 (23.07.2024)
### New
* Updated pads files
* Added banner 'Olympic deal'

## 1.0.68 (03.06.2024)
### New
* Changed products info (version, date, file size)
* Added video on first screen `/avs-video-editor-imovie.aspx`

## 1.0.67 (15.04.2024)
### New
* Added award 'Netzwelt' in `/de/avs-video-editor.aspx`

## 1.0.66 (04.04.2024)
### New
* Removed banner 'Easter 2024'

## 1.0.65 (25.03.2024)
### New
* Added banner 'Easter 2024'

## 1.0.64 (19.02.2024)
### New
* Removed banner 'Valentine's Day'

## 1.0.63 (13.02.2024)
### New
* Added banner 'Valentine's Day'

## 1.0.62 (05.02.2024)
### New
* Changed products info (version, date, file size)

## 1.0.61 (18.01.2024)
### New
* Changed products info (version, date, file size) for release 

## 1.0.60 (26.12.2023)
### New
* Deleted banner 'Advent Calendar'

## 1.0.59 (18.12.2023)
### New
* Added landing page `avs-video-cutter.aspx`
* Added landing page `avs-video-maker-imovie.aspx`
### Fixes
* Added id attribute for links and buttons

## 1.0.58 (29.11.2023)
### New
* Added banner 'Advent Calendar'
* Added new coupons on page `advent-calendar.aspx`

### Fixes
* Fixed date on page `avs-special-offer.aspx`

## 1.0.57 (27.11.2023)
### New
* Deleted banner 'Black Friday'

### Fixes
* Fixed buttons on pages `installed.aspx`, `installed-audio-converter.aspx`,`installed-audio-editor.aspx`, `installed-pack.aspx`, `installed-video-converter.aspx`, `installed-video-editor.aspx`, `installed-video-remaker.aspx`, `uninstall-offer.aspx`

## 1.0.56
### New
* Added banner 'Black Friday'

## 1.0.55
### New
* Added landing page `avs-video-maker.aspx`
* Added landing page `avs-slideshow-maker.aspx`

## 1.0.54
### New
* Removed banner "Halloween treat!"

## 1.0.53
### New
* Added banner "Halloween treat!"
* Added landing page `avs-special-offer-halloween.aspx`

## 1.0.52
### New
* Added banner
* Added page `avs-special-offer-autumn.aspx`

### Fixes
* Changed styles for "Download now" button in `video-editing.aspx`

## 1.0.51

### New
* Added landing page `video-editing.aspx`

## 1.0.50

### New
* Added InLine 2Сheckout at register page
* Added landing page `avs-editor.aspx`

### Fixes
* Fixed Company name
* Fixed pads
* Changed products info

## 1.0.49

### Fixes
* Fixed products version 
* Added award GetApp 2023

## 1.0.48

### New
* Deleted event "Easter Hunt 2023" 

## 1.0.47

### New
* Added event "Easter Hunt 2023" for en/de/fr/es/it/jp
* Added new styles for `affiliates.aspx` for en

## 1.0.46

### New
* Deleted event "St. Valentine's Day" 

## 1.0.45

### New
* Added banner "St. Valentine's Day"
* Changed styles on `register.aspx`, `register-ac.aspx`, `register-vc.aspx` 

## 1.0.44

### New
* Added new awards on `/avs-video-editor.aspx` and `/avs-free-video-converter.aspx`
* Added new review carousel on `/avs-video-editor.aspx` and `/avs-audio-editor.aspx` for en 

### Fixes
* Fixed prices on `/installed-audio-converter.aspx`, `/installed-audio-editor.aspx`, `/installed-video-converter.aspx`, `/installed-video-editor.aspx`, `/installed-video-remaker.aspx`, `/installed-pack.aspx`

## 1.0.43

### Fixes
* Deleted event "24 days of Magic Christmas"
* Updated versions, dates and file sizes products

## 1.0.42

### New
* Added popup "24 days of Magic Christmas"
* Added zh translations on `/avs-video-editor.aspx`
* Added de, fr translation on `/avs-special-offer.aspx`
* Added check of reCAPTCHA on `/education.aspx`, `/partners.aspx`, `/support.aspx`

## 1.0.41

### Fixes
* Fixed dates and prices on `/avs-special-offer.aspx`
* Fixed banner "24 days of Magic Christmas"

## 1.0.40

### New
* Added banner "24 days of Magic Christmas"

### Fixes
* Fixed coupons on `/advent-calendar.aspx`

## 1.0.39

### New
* Deleted event Black Friday 2022

## 1.0.38

### New
* Added event Black Friday 2022

## 1.0.37

### New
* Deleted event Halloween Treat!
* Changed layout on `/register.aspx`
* Added coupon banner for zh
### Fixes
* Fixed address, phone, map on `/about-us.aspx`
* Fixed translation on `/fr/register.aspx`

## 1.0.36

### New
* Added event Halloween Treat!
* Styled register.aspx page for Halloween!
### Fixes
* Fixed footer text
* Update buy now links

## 1.0.35

### New
* Added page `/avs-video-remaker-giveaway.aspx`
### Fixes
* Fixed products version
* Fixed price for ru location /ru/installed-pack.aspx


## 1.0.34

### New
* Added de, fr translations on `/video-editor.aspx`

### Fixes
* Fixed pads
* Fixed video header on `/avs-video-editor.aspx`

## 1.0.33

### New
* Added Safety Award on main page
* Added utm links on `/special-offer`

## 1.0.32

### New
* Added page `/special-offer.aspx`

### Fixes
* Fixed version, date, file size
* Fixed price

## 1.0.31

### Fixes
* Changed links on `register.aspx`
* Changed styles on `/avs-video-editor.aspx` 

## 1.0.30

### New
* Updated screenshots on `/avs-free-image-converter.aspx`
* Changed styles on `/avs-video-editor.aspx`, `/avs-free-audio-converter.aspx` for en/de/fr/es/it/jp/ru
* Added landing `/video-editor.aspx`
* Added Chinese in language selector for `zh/register.aspx`

### Fixes
* Fixed CURRENCY in nl links

## 1.0.29

### New
* Deleted event Easter 2022
* Changed styles on `/installed-audio-converter.aspx`, `/installed-video-converter.aspx` for en/de/fr/es/it/jp

## 1.0.28

### New
* Added event Easter 2022

## 1.0.27

### New
* Added page AVS Image Converter
* Added link AVS Image Converter on navigation menu

### Fixes
* Fixed styles on `installed-video-converter.aspx`, `installed-audio-converter.aspx`

## 1.0.26

### Fixes
* Deleted event St. Valentine
## 1.0.25

### New
* Added event St. Valentine

## 1.0.24


### New
* Added translation `zh/installed-video-editor.aspx`

## 1.0.23

### Fixes
* Changed currency for pl and pt 
* Updated versions, dates and file sizes products

## 1.0.22

### Fixes
* Fixed translations on `/installed-audio-converter.aspx`, `/installed-audio-editor.aspx`, `/installed-video-converter.aspx`, `/installed-video-editor.aspx`, `/installed-video-remaker.aspx`
* Added correct links on `/uninstall-offer.aspx` 

## 1.0.21

### New
* Added translation `zh/register.aspx`

### Fixes
* Bugfix src on `/installed-audio-converter.aspx`, `/installed-audio-editor.aspx`, `/installed-video-converter.aspx`, `/installed-video-editor.aspx`, `/installed-video-remaker.aspx`
* Added translations da/ko/nl/pl/pt
* Bugfix pads files

## 1.0.20

### New
* Added page `/register-ac.aspx`

### Fixes
* Bugfix src on `/installed-pack.aspx`
* Changed versions and file sizes on `/avs-free-document-converter.aspx`, `/avs-free-photo-editor.aspx`, `/avs-free-disc-creator,aspx`, `/avs-free-registry-cleaner.aspx`, `/avs-free-image-converter.aspx`
* Bugfix pads files
* Fixed padding on `/register-vc.aspx`

## 1.0.19

### Fixes
* Bugfix cookies for src
* Changed versions Windows

## 1.0.18

### Fixes
* Deleted event Magic Christmas Sale
* Changed header on main page
* Deleted page `/avs-christmas.aspx`

## 1.0.17

### Fixes
* Updated versions, dates and file sizes products

## 1.0.16

### New
* Added event Magic Christmas Sale
* Changed header on main page
* Added page `/avs-christmas.aspx`

### Fixes
* Added Windows 11 support information to product pages

## 1.0.15

### Fixes
* Deleted event Black Friday
* Changed background on `register.aspx/register-vc.aspx`

## 1.0.14

### New
* Added event Black Friday

### Fixes
* Changed background on `register.aspx/register-vc.aspx`
* Fixed translation nl "Get 5 professional multimedia programs in 1 package + Free upgrades + Free support" on `/register.aspx`

## 1.0.13

### New
* Added page `/avs-special-offer.aspx`
* Added awards on main page
* Added button Trustpilot on main page

### Fixes
* Fixed translations on `/es/license-agreement.aspx`

## 1.0.12

### Fixes

* Fixed meta on `/avs-video-editor.aspx` da/ko/nl/pl 

## 1.0.12

### Fixes
* Fixed translations da/de/fr/it/jp/ko/nl/pl/pt/ru for meta on `/avs-free-audio-converter.aspx, /avs-video-editor.aspx, /avs-audio-editor.aspx`

## 1.0.11

### Fixes
* Updated sitemap 

## 1.0.10

### Fixes
* Updated pads file en/de `avsaudioconverter.xml / avsaudioeditor.xml / avsimageconverter.xml / avsmediaplayer.xml / avsvideoconverter.xml / avsvideoeditor.xml  / avsvideoremaker.xml / ` example: `/static/en/avsaudioconverter.xml`

## 1.0.9

### New
* Added page `audio-editor.aspx`

### Fixes
* Updated versions of products avs
* Changed screenshots ` Free upgrades / Unlimited access to the program `, on page: `installed-audio-converter.aspx`, `installed-audio-editor.aspx`, `installed-pack.aspx`, `installed-video-converter.aspx`, `installed-video-editor.aspx`, `installed-video-remaker.aspx`
* Changed html tags for header on pages `avs-free-video-converter.aspx/avs-free-audio-converter.aspx` fr/it: `Convert and edit all key audio formats` h2 to h3, `Technical specification` - p

## 1.0.8

### Fixes
* Deleted MyCommerce on `/affiliates.aspx`

## 1.0.7

### Fixes
* Deleted format FLV on `/avs-free-video-converter.aspx`
* Changed html tags for header on `avs-free-video-converter.aspx/avs-free-audio-converter.aspx`: AVS Audio Converter h5 to h2, Convert and edit all key audio formats h3 to h2, Technical specification - h3

## 1.0.6

### New
* Added link `/moneyback.aspx` on `register.aspx/register-vc.aspx` in block "Why choose AVS4YOU?"

## 1.0.5

### Fixes
* Fixed styles for the modal window of the payment system in head on `register.aspx/register-vc.aspx`
* Fixed styles for sliders on the page `/avs-video-screen-recorder.aspx`
* Fixed translations "¿Por qué elegir AVS4YOU?" on `/es/register.aspx`
## 1.0.4

### New
* Added translations it/fr/de/jp on `avs-video-screen-recorder.aspx`
* Added page `avs-video-screen-recorder.aspx`
* Added styles for the modal window of the payment system in head on `register.aspx/register-vc.aspx`

### Fixes
* Fixed problem with changing language

## 1.0.3

### New
* Added a modal window for the payment system on the page `register.aspx`

### Fixes
* Fixed robots.txt
* Fixed sitemap.xml
* Fixed rel in head
* Fixed links with a redirect in the menu (redirection from a URL with a slash at the end to a URL without a slash is configured)
* Fixed translation header on `jp/video-editing-software.aspx`

## 1.0.2

### Fixes
* Deleted event "Easter hunt"

## 1.0.1

### New
* Added translations fr/it/de/jp/es for event "Easter hunt"
* Added event "Easter hunt"
* Added robots.txt
* Added sitemap.xml

### Fixes
* Changed screenshots on the page `pl/avs-free-media-player.aspx`
* Changed screenshots on the page `pl/avs-video-remaker.aspx`
* Changed screenshots on the page `pl/avs-free-audio-converter.aspx`
* Changed screenshots on the page `pl/avs-audio-editor.aspx`
* Changed screenshots on the page `pl/avs-video-editor.aspx`
* Changed screenshots on the page `pl/avs-free-video-converter.aspx`
* Changed screenshots on the page `pl/education.aspx`
* Changed screenshots on the page `nl/avs-free-audio-converter.aspx`
* Changed screenshots on the page `nl/avs-audio-editor.aspx`
* Changed screenshots on the page `nl/avs-video-editor.aspx`
* Changed screenshots on the page `nl/avs-free-video-converter.aspx`
* Changed screenshots on the page `nl/education.aspx`
* Changed screenshots on the page `da/avs-video-editor.aspx`
* Changed screenshots on the page `da/avs-free-video-converter.aspx`
* Changed screenshots on the page `da/education.aspx`
* Changed screenshots on the page `ko/avs-free-video-converter.aspx`
* Fixed rel canonical/alternative
* Added script for modal window on pages `/register.aspx`, `/register-vc.aspx`
* Fixed translations "Program AVS4YOU" `pl/partners.aspx`
* Fixed translations "Dlaczego AVS4YOU" and form `pl/education.aspx`
* Fixed translations "Firma" `pl/about-us.aspx`
* Fixed translations "Więcej powodów" `pl/affiliates.aspx`
* Fixed translations of buttons on `pl/avs-video-editor.aspx`
* Fixes block "Outils de montage vidéo innovants" on `fr/powerful-video-maker.aspx`
* Fixed footer on `/powerful-video-maker.aspx`
* Fixed menu /pl
* Fixed buttons on `pl/downloads.aspx`
* Fixed header on `pl/downloads.aspx`
* Fixed translations of button "GET $5 COUPON CODE" on main page for da/nl/pl/de/fr/jp/ko
* Fixed text in block with unlimited subscription `ru/register.aspx`
* Fixed prices on `/pt/register.aspx` 
* Fixed domains dk/kr to da/ko 

## 1.0.0


### New
* Added folder pads with xml files
* Added google-verification
* Added pr/pl/ko/nl/da languages
* Added a pop-up window with a warning about cookies on the site


### Fixes
* Updated language selector
* Updated cookie expiration time - The expiration date is 365 days
* Updated information on AVS4YOU products
* Updated gatsby - deleted font Montserrat
* Updated page `/register-vc.aspx`
* Updated links in header en/de/es/it/fr/jp in help center block
* Updated links in footer en/de/es/it/fr/jp in help center block
* Updated links on shopping buttons on pages `/register-vc.aspx`, `/register.aspx`
* Fixed editing slider styles on the page `/register-vc.aspx`
* Changes made to errors in the browser console `/installed.aspx`, `/precise-video-cutting-tools.aspx`, `/mov-video-editor.aspx`, `/youtube-video-editor-2.aspx`
* Updated video on `/powerful-video-maker.aspx`, `/precise-video-cutting-tools.aspx`
* Updated paths for images on pages `/youtube-video-editor.aspx`, `/mov-video-editor.aspx`
* Changed fonts from Montserrat to Open Sans for `/avs-video-editor-year.aspx`, `/avs-video-editor-unlimited.aspx`
* Changed styles of the forms on `/partners.aspx`, `/education.aspx`, `/support.aspx`
* Updated links in header in help center block for dk/nl/pt/kr/pl languages
* Edits to the page slider component `/installed-pack.aspx`
* Edits to the page slider component `/avs-video-editor-year.aspx`, `/avs-video-editor-unlimited.aspx`
* Updated images for languages en/de/es/it/fr/jp on `/installed.aspx`
* Removed the ability to swipe a slide with a touch on the page `/installed.aspx`
* Updated styles for desktop and tablet versions in the Moneyback procedure block on the `moneyback.aspx page`
* Updated styles for block Advantages of AVS4YOU software on `/education.aspx`
* Updated styles of slider on `/precise-video-cutting-tools.aspx`
* Changed styles of the footer and links on the page `/powerful-video-maker.aspx`
* Fixed component scroll-button
* Deleted components link-href, link-image
* Updated map on `/about-us.aspx`
* Updated styles for Why choose AVS4YOU? block on `/register.aspx`
* Updated table component on the page `/padfiles.aspx`
* Updated links for languages en/de/fr/es/jp/pl in Frequently asked questions block on `/affiliates.aspx`
* Updated links for languages en/de/fr/es/jp/pl in Сonvert all key video formats block on `/avs-free-video-converter.aspx`
* Updated links for languages en/de/fr/es/jp/pl in Work with all key formats and HD videos block on `avs-video-editor.aspx`
* Updated links for languages en/de/fr/es/jp/pl in Read first block on `/downloads.aspx`
* Updated links for languages en/de/fr/es/jp/pl on button "DOWNLOAD RESELLER PRISE LIST" on `/partners.aspx`
* Updated links for languages en/de/fr/es/jp/pl in Frequently asked questions block on `/register.aspx`
* Updated links for languages en/de/fr/es/jp/pl in Customer Support block on `/about-us.aspx`
* Updated links for the russian language on the site
* Updated links for languages nl/kr/dk/pt in Work with all key formats and HD videos block on `avs-video-editor.aspx`
* Updated links for languages nl/kr/dk/pt in Read first block on `/downloads.aspx`
* Updated links for languages nl/kr/dk/pt on button "DOWNLOAD RESELLER PRISE LIST" block on `/partners.aspx`
* Updated links for languages nl/kr/dk/pt in Frequently asked questions block on `/register.aspx`
* Updated links for languages nl/kr/dk/pt in Customer Support block on `/about-us.aspx`
