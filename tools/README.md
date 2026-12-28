# Working on Jelly

Use Node.js 22. Run these commands from the repository root.

```sh
npm ci
npm test
npm run build:mcp
```

- [Editable icons](../source/icons) and [UI components](../source/ui) are the files copied by the [CLI](./cli.mjs).
- [SVGs](../svg) are static assets. [Compiled modules](../dist) are the React entry points.
- [MCP](./mcp) contains the icon catalog, animation engines and formatters used by the local server.

`npm run build:mcp` rebuilds only `dist/jelly-mcp.cjs`. Changes to editable JSX or TSX also need a corresponding update to the compiled React modules.
