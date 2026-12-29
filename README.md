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
  293 animated icons and 102 React components with a little bounce.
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

## Make it yours

Copy editable files into `components/jelly`.

```sh
npx madeofjelly add mail
npx madeofjelly add ui CopyButton
```

Browse the [icon source](./source/icons), [component source](./source/ui), or [SVG files](./svg).
