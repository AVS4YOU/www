The table of the pads page: a number, a program with a description, a download link.

In the first version of this system: `SpecTable`.

The table of the pads page: rounded-corner first row on `#E8E8E8` and a soft shadow.

**Look.** `width: 907px`, collapsed borders, `box-shadow: 0 5px 7px rgba(0,0,0,.2)`, `th` `#3498DB` white bold, cells `10px` padding 16px, first-row cells 22px `#000` on `#E8E8E8` with radius `5px 0 0 5px` and `0 5px 5px 0`.

**Consumer provides.** `data`: the first row holds the headings, the others a number, a program and its link. Columns: 25% id, 50% name, 25% download.

**Rules.** `#3498DB` is a legacy colour of the `th` rule, which this table no longer uses: its first row is `surface-grey-table`. Do not reuse it as a brand blue (white text on it is 3.2:1). The table is 907px wide and centred, and 90% wide on tablets and phones, where its texts become 14px.

## Examples

Stories of `Client/stories/table.stories.js`.

| Example | Card | Note |
|---|---|---|
| Base | `Table` |  |
| Phone | `TablePhone` |  |

## In code

```js
import Table from "../components/table";
```

In `bundle.js`: `AVS4YOU.Table`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `headerTable` |  |  |  |
| `data` |  |  |  |
| `footerTable` |  |  |  |
| `hrefTableId` |  |  |  |
| `hrefTable` |  |  |  |

## Tokens

`surface-white`, `surface-grey-table`, `text-black`, `text-ink`, `text-on-dark`, `font-size-14`, `font-size-16`, `font-size-22`, `font-size-48`, `font-weight-medium`, `font-weight-semibold`, `font-weight-bold`, `bp-phone-l`, `bp-768`, `bp-1024`, `radius-md`, `shadow-table`

## Where it is

On 1 page: `padfiles.aspx`.
