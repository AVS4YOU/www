was: Link
summary: A link inside the site: it puts the locale of the page before the address.

Text links. The brand blue `brand-blue-link` on light bands, white on dark, no underline until hover.

`Link` has no look of its own: the text inside it, or the class of the block around it, gives the size and the colour.

| Variant | Where it is made | Size / weight | Colour |
|---|---|---|---|
| Blue | `Button` with `background={false}`, `Text` in a `Link` | 18 / 500 | `brand-blue-link` |
| Upper | the same with `textTransform="uppercase"` | 18 / 500, uppercase | `brand-blue-link` |
| Plain | a bare link in text | 16 / 400 | `text-ink` |
| Note | legal lines, footnotes | 14 / 500 | `brand-blue-link` |
| On dark | the hero | 16 / 400 | `text-on-dark` |
| Footer | `Footer` | 14 / 500 | `text-on-dark` |

**Rules.** Hover underlines. Links are the second action next to a Button ("Learn more" under "Download now"). `brand-blue-link` on `surface-white` is 4.8:1, on `surface-cream` 4.6:1. Write `to="/downloads.aspx"`, never with a locale: the component adds it.
