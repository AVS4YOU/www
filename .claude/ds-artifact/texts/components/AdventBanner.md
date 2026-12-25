was: AdventAnnounce
summary: The promo bar above the header; the whole bar is one link to the Advent Calendar.

The promo announce bar above the header (Advent Calendar, special offers): `navy-promo` ground, 20/600 white copy with a `gold-promo` bold link phrase, and a promo Button.

**Look.** At least 64px high, background `#012A5A` with small dots and a picture at each side; text 20/26 600 white, link phrase 20/700 `#F4BE30`; the "Open calendar" button `#FE9235`, radius 6px, 14/600 uppercase, `8px 16px`.

**Consumer provides.** One sentence with one highlighted phrase and one button. Remove the bar when no promo runs. Its switch is `SHOW_ADVENT_BANNER` in `promo-banners/campaigns.js`.

**Rules.** Never more than one bar. It scrolls away with the page. The text is 16px at 1050px and below and 14px at 750px and below, where the button is hidden; at 600px the pictures and the first words go too, so the bar stays within two lines.
