A question that opens its answer: the panels of the FAQ.

The collapsible FAQ panel.

**Look.** White, radius 5px, shadow `3px 3px 24px #9A9A9A29`, title `#555` that turns `#000` when open or hovered, a plus icon that turns 45° into a cross while open (0.2s ease-out), content height animates 0.5s.

**Consumer provides.** A question (the title) and answer content. Panels stack with 20px between them.

**Rules.** One topic per panel; the title is a question in sentence case. Icon and text are 16px apart. With reduced motion the rotation should not animate: the site does not do this yet.

## Examples

Stories of `Client/stories/panel-collapse.stories.js`.

| Example | Card | Note |
|---|---|---|
| Closed | `PanelCollapse` |  |
| Open | `PanelCollapse` |  |
| Open on phone | `PanelCollapsePhone` |  |

## In code

```js
import PanelCollapse from "../components/panel-collapse";
```

In `bundle.js`: `AVS4YOU.PanelCollapse`, inside `AVS4YOU.Site`, which gives the texts and the page context.

### Properties

| Property | Type | Default | Note |
|---|---|---|---|
| `visibly` | `boolean` | `true` |  |
| `panelName` | `string` | `"Enter panelName"` |  |
| `className` |  |  |  |
| `children` |  |  |  |

## Tokens

`surface-white`, `text-black`, `text-body`, `radius-md`, `shadow-panel`

## Where it is

On 7 pages: `affiliates.aspx`, `avs-editor.aspx`, `avs-free-video-converter.aspx`, `avs-video-editor.aspx`, `register-ac.aspx`, `register-vc.aspx`, `register.aspx`.
