<p align="center">
  <a href="https://madeofjelly.com">
    <picture>
      <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset="./media/jelly-dark.png">
      <source media="(prefers-reduced-motion: reduce)" srcset="./media/jelly.png">
      <source media="(prefers-color-scheme: dark)" srcset="./media/jelly-dark.gif">
      <img src="./media/jelly.gif" width="660" alt="Jelly — Home, Bell, Agent, Like, Mail and Timer in motion">
    </picture>
  </a>
</p>

<p align="center">
  100 animated icons and 50 UI components for React, with a little bounce.<br>
  <a href="https://madeofjelly.com">Icons</a> · <a href="https://madeofjelly.com/components">Components</a> · <a href="https://www.npmjs.com/package/madeofjelly">npm</a> · <a href="./svg">SVG</a> · <a href="./LICENSE">MIT</a>
</p>

```sh
npm install madeofjelly
```

```jsx
import { JellyMail } from "madeofjelly";

export function Inbox({ onOpen }) {
  return (
    <button type="button" onClick={onOpen}>
      <JellyMail size={24} /> Inbox
    </button>
  );
}
```

Want just one icon? Run `npx madeofjelly add mail` to copy [JellyMail.jsx](./source/JellyMail.jsx) into your project.

```jsx
import { CopyButton } from "madeofjelly/ui";

export function ShareLink() {
  return <CopyButton text="https://madeofjelly.com" />;
}
```

Run `npx madeofjelly add ui CopyButton` for [editable TSX](./source/ui) or `npx madeofjelly list ui` for all 50 components.
