The request form of the partner pages.

## Examples

Stories of `Client/stories/form-partners.stories.js`.

| Example | Card | Note |
|---|---|---|
| Empty | `PartnersForm` |  |
| Errors | `PartnersForm` |  |
| Wrong address | `PartnersForm` |  |
| Sent | `PartnersForm` |  |
| Not accepted | `PartnersForm` |  |
| Phone | `PartnersFormPhone` |  |

## In code

```js
import PartnersForm from "../components/form-partners";
```

In `bundle.js`: `AVS4YOU.PartnersForm`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `formHeader` |  |  |  |
| `nameAuthor` |  |  |  |
| `emailAddressText` |  |  |  |
| `numberOfSubscriptions` |  |  |  |
| `comment` |  |  |  |
| `buttonId` |  |  |  |
| `buttonTextSend` |  |  |  |

## Tokens

`surface-white`

## Where it is

On 1 page: `partners.aspx`.
