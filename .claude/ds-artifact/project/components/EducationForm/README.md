The request form of the education page.

## Examples

Stories of `Client/stories/form-education.stories.js`.

| Example | Card | Note |
|---|---|---|
| Empty | `EducationForm` |  |
| Errors | `EducationForm` |  |
| Wrong address | `EducationForm` |  |
| Sent | `EducationForm` |  |
| Not accepted | `EducationForm` |  |
| Phone | `EducationFormPhone` |  |

## In code

```js
import EducationForm from "../components/form-education";
```

In `bundle.js`: `AVS4YOU.EducationForm`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `formHeader` |  |  |  |
| `formName` |  |  |  |
| `formEmailAddress` |  |  |  |
| `formOccupation` |  |  |  |
| `formInstitution` |  |  |  |
| `formNumberOfSub` |  |  |  |
| `formComment` |  |  |  |
| `formButtonId` |  |  |  |
| `formButton` |  |  |  |
| `formAgreeTermsWrapper` |  |  |  |
| `id` |  |  |  |
| `formAgreeLink` |  |  |  |

## Tokens

`surface-white`, `surface-cream`, `text-muted`, `font-size-12`, `bp-tablet-s`

## Where it is

On 1 page: `education.aspx`.
