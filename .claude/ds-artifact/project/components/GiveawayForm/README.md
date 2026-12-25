The form of the giveaway pages: an address in exchange for a licence key.

## Examples

Stories of `Client/stories/form-giveaway.stories.js`.

| Example | Card | Note |
|---|---|---|
| Empty | `GiveawayForm` |  |
| Errors | `GiveawayForm` |  |
| Wrong address | `GiveawayForm` |  |
| Sent | `GiveawayForm` |  |
| Not accepted | `GiveawayForm` |  |
| Phone | `GiveawayFormPhone` |  |

## In code

```js
import GiveawayForm from "../components/form-giveaway";
```

In `bundle.js`: `AVS4YOU.GiveawayForm`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `nameAuthor` |  |  |  |
| `emailAddressText` |  |  |  |
| `checkboxGiveaway` |  |  |  |
| `buttonTextSendId` |  |  |  |
| `buttonTextSend` |  |  |  |

## Tokens

`surface-white`, `text-black`, `text-ink`, `border-control`, `font-size-18`, `font-size-24`, `font-weight-semibold`, `bp-500`, `bp-tablet-s`, `radius-md`

## Where it is

On 1 page: `avs-video-remaker-giveaway.aspx`.
