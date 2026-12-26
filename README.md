# Jelly

[Website](https://madeofjelly.com) · [npm](https://www.npmjs.com/package/madeofjelly) · [License](LICENSE)

![A selection of Jelly icons](preview.png)

50 animated icons for React. [Try them](https://madeofjelly.com).

Install with `npm install madeofjelly` in a React 18.2 or 19 app.

```jsx
import { JellyAgent } from "madeofjelly";

export function Assistant({ onOpen }) {
  return <button onClick={onOpen}><JellyAgent size={28} /> Assistant</button>
}
```

Named exports support tree shaking. Use one decorative icon per accessible button.
Size defaults to 24px. Set color to #RRGGBB, speed to 0.5–2, trigger to click, hover or manual.
For manual playback use a JellyHandle ref and call ref.current?.play() or reset().
Sound is off unless you choose soft or crisp for click/manual. Cutout removes white details where available.
Toggle icons control aria-pressed. Keep a separate app state if needed.

## CLI

On Node 22+, run `npx madeofjelly list` or `npx madeofjelly add agent send --dir components/jelly`.
These standalone JSX files need only React. Existing files are never replaced.
The local stdio server is available with `npx -y madeofjelly@0.1.1 mcp` (search_icons and get_icon).
The server itself does not require network access.

## License

Jelly icons, animations and code are available under the [MIT License](https://madeofjelly.com/LICENSE.txt). Personal and commercial use are welcome. Keep the copyright and permission notice in copies or substantial portions, including when redistributing an icon on its own. You can include the notice in your project's third-party notices. No visible branding is required.

See LICENSE and THIRD-PARTY.txt in the package for the terms covering Jelly and bundled dependencies.

## Files

- [source](source) contains the individual, editable React components used by the CLI.
- [svg](svg) contains standalone artwork.
- [icons](icons) and effects.js contain compiled React modules.
- cli.mjs and jelly-mcp.cjs provide the CLI and bundled local server.

Run `npm test` on Node 22+ to check the exported files and license notices.

## Icons

JellyReply, JellyRepost, JellyLike, JellyViews, JellyBookmark, JellyShare, JellyBell, JellyCamera, JellyMail, JellyLock, JellyMusic, JellyTimer, JellyCloud, JellySun, JellyMoon, JellyHome, JellySearch, JellySettings, JellyFolder, JellyDownload, JellyTrash, JellyCalendar, JellyLocation, JellyStar, JellyCart, JellyWallet, JellyGift, JellyPlay, JellyVolume, JellyMic, JellyAgent, JellySparkles, JellyAttach, JellySend, JellyStop, JellyRetry, JellyCopy, JellyEdit, JellyFile, JellyImage, JellyGlobe, JellyCode, JellyTerminal, JellyTools, JellyBranch, JellyCheck, JellyUndo, JellyPlus, JellyUser, JellyMore

## MCP source

The [server](src/mcp.js) uses a local [catalog](src/data.json) of SVG artwork and motion engines. Run `npm install` then `npm run build:mcp` to bundle it. Keep THIRD-PARTY.txt up to date if you change dependencies.
