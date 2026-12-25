The Wheel of Luck: the start, and each kind of prize; off now.

## Examples

Stories of `Client/stories/black-friday.stories.js`.

| Example | Card | Note |
|---|---|---|
| Start | `BlackFridayWheel` |  |
| Percent won | `BlackFridayWheel` |  |
| Dollars won | `BlackFridayWheel` |  |
| Mystery box won | `BlackFridayWheel` |  |
| Start on tablet | `BlackFridayWheelTablet` |  |

## In code

```js
import { BlackFriday as BlackFridayWheel } from "../components/black-friday";
```

In `bundle.js`: `AVS4YOU.BlackFridayWheel`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `locale` (required) | `string` |  |  |
| `t` (required) | `function` |  |  |
| `onCloseBanner` (required) | `function` |  |  |

## Tokens

`grey-light`, `text-on-dark`, `font-sans`, `font-size-14`, `font-size-16`, `font-size-18`, `font-size-22`, `font-size-24`, `font-size-26`, `font-size-28`, `font-size-32`, `font-size-38`, `font-size-46`, `font-size-48`, `font-weight-regular`, `font-weight-semibold`, `font-weight-bold`, `bp-tablet`, `radius-sm`, `radius-md`
