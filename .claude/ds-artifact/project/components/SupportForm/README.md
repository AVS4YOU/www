The message form of the support page: name, address, message, files, reCAPTCHA.

The card form used by the support, partners, education, coupon and giveaway pages: heading, three short fields in a row, a long description field, an optional file attachment, a reCAPTCHA row and a submit button.

**Look** (the `form-*` family shares the pattern): box white, padding 40 (20 at 460px), shadow `3px 3px 24px #00000014`; heading 24/600 `#161922`; grid of three columns with 20px gap (one column at 700px); fields use `Input` with border `#CECECE`, textarea height 160; attach button 13px, `#157BF2` text and 1px border, radius 3, padding `3px 25px`; "Add file" link 13px underlined `#157BF2`; small print 12px `#666`; error line 13/500 with a notice icon.

**Consumer provides.** `formButtonId` for the analytics and `sendErrorText`, the message for a refused request. The other texts of this form are in the component.

**Rules.** Labels float (see `Input`); errors appear under the field in `danger`. The form buttons use `Button` blue. Note that this family uses `#157BF2` for its outline attach button and link, the Figma blue, while the rest of the site uses `#1373E2`; keep it only inside forms. The token is `brand-blue-accent`.

## Examples

Stories of `Client/stories/form-support.stories.js`.

| Example | Card | Note |
|---|---|---|
| Empty | `SupportForm` |  |
| Errors | `SupportForm` |  |
| Wrong address | `SupportForm` |  |
| Sent | `SupportForm` |  |
| Not accepted | `SupportForm` |  |
| Phone | `SupportFormPhone` |  |

## In code

```js
import SupportForm from "../components/form-support";
```

In `bundle.js`: `AVS4YOU.SupportForm`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `t` |  |  |  |
| `formButtonId` |  |  |  |

## Tokens

`brand-blue-accent`, `surface-white`, `text-body`, `text-muted`, `font-size-12`, `font-size-13`, `radius-sm`

## Where it is

On 1 page: `support.aspx`.
