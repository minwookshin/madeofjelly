<p align="center">
  <a href="https://madeofjelly.com">
    <picture>
      <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./.github/media/jelly-dark.png">
      <source media="(prefers-reduced-motion: reduce)" srcset="./.github/media/jelly.png">
      <source media="(prefers-color-scheme: dark)" srcset="./.github/media/jelly-dark.gif">
      <img src="./.github/media/jelly.gif" width="660" alt="Jelly — Home, Bell, Agent, Like, Mail and Timer in motion">
    </picture>
  </a>
</p>

<p align="center">
  293 animated icons, 102 React components and 23 sound cards with a little bounce.
</p>
<p align="center">
  <a href="https://madeofjelly.com">Icons</a> ·
  <a href="https://madeofjelly.com/components">Components</a> ·
  <a href="https://www.npmjs.com/package/madeofjelly">npm</a> ·
  <a href="./LICENSE">MIT</a>
</p>

## Install

Import icons from `madeofjelly` (React), `madeofjelly/vue`, `madeofjelly/solid` or `madeofjelly/vanilla`. UI components use React.

```sh
npm install madeofjelly
```

## Use in React

```jsx
import { JellyMail } from "madeofjelly";
import { CopyButton } from "madeofjelly/ui";

export function Contact({ email }) {
  return (
    <div>
      <JellyMail size={24} trigger="hover" />
      <CopyButton text={email} label="Copy email" />
    </div>
  );
}
```

## Interaction sounds

[Try the sounds](https://madeofjelly.com/sounds) or import one in browser code after installing `madeofjelly`.

```js
import { playHeartPop } from 'madeofjelly/sounds/pop'

document.querySelector('#like').addEventListener('click', () => playHeartPop({ volume: 0.5 }))
```

Call from a user gesture. Volume ranges from 0 to 1. Speed ranges from 0.5 to 2 and changes pitch. Each cue cycles through three takes. The gallery groups both toggle directions into one card. The package exports both separately.

To match the gallery's timing and sound for any of the 293 icons, import `playIconSound` from `madeofjelly/sounds/icons` and call `playIconSound('Star')` on click. Use `{ reverse: true }` for the return gesture. This helper includes the full bank. For smaller bundles use individual imports. Existing icons and components stay silent by default.

## Make it yours

Copy editable files into `components/jelly`.

```sh
npx madeofjelly add mail
npx madeofjelly add ui CopyButton
```

Browse the [icon source](./source/icons), [component source](./source/ui), or [SVG files](./svg).
