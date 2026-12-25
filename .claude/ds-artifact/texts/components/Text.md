was: Text
summary: Every text of the site: size, weight and colour are properties, 18/500 text-ink without them.

Body copy. The default `Text` of the site is 18px, weight 500, colour `#333`; product descriptions and lists use `text-body` `#555`.

| Role | Properties | Size / weight | Colour |
|---|---|---|---|
| Body large | none | 18 / 500 | `text-ink` |
| Body, muted | `color={tokens.textBody}` | 18 / 500 | `text-body` |
| Small | `fontSize={14}` | 14 / 500 | `text-body`, `text-muted` |
| Caption | `fontSize={13}` | 13 / 500 | `text-body` |

**Bullet list**: 18/500 `text-body`, 20px left inset, a 5px round bullet in `brand-blue-link` placed 10px from the top, 10px between items. Used for feature lists beside every product. In the code it is the class `ListItem` inside `ContentRowItem`.

**Rules.** Line height is the font's `normal` (about 1.36). Keep a measure of about 45 characters beside a screenshot. `text-grey-s` (3.3:1 on white) is for names and metadata only.
