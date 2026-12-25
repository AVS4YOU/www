Five stars and the number of users or reviews.

In the first version of this system: `Rating`.

Five orange stars with the review count, shown beside the home reviews and in the Trust band.

**Look.** `star.svg` (16 x 16, fill `#FDA050`) and the rating line (18/500 `#505B63`, "659133 Reviews"). The same stars stand beside the reviews of `ReviewScreen` and in the section Trust of `VideoEditingSections`.

**Consumer provides.** The count as text. The stars are decoration (`alt=""`); the number is the information.

**Rules.** Stars are always five and always `orange-soft`. The count line is 18/500 `text-reviews` on light (7.0:1) or `text-on-dark` on `surface-header`.

## Examples

Stories of `Client/stories/happy-users.stories.js`.

| Example | Card | Note |
|---|---|---|
| Mov video editor | `HappyUsers` |  |
| Powerful video maker | `HappyUsers` |  |
| Cutting tools | `HappyUsers` |  |
| Phone | `HappyUsersPhone` |  |

## In code

```js
import HappyUsers from "../components/happy-users";
```

In `bundle.js`: `AVS4YOU.HappyUsers`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `t` (required) | `function` |  |  |
| `starsClass` (required) | `string` |  |  |
| `usersText` (required) | `string` |  |  |

## Where it is

On 3 pages: `mov-video-editor.aspx`, `powerful-video-maker.aspx`, `precise-video-cutting-tools.aspx`.
