import { build } from "esbuild";
import { readFileSync } from "node:fs";
import { notice } from "../mcp/license.js";
import { samples, playSound } from "../mcp/sound.js";
import { punch } from "../mcp/detail.js";

const licenses = readFileSync("licenses/THIRD-PARTY.txt", "utf8").replaceAll("*/", "* /");

await build({
  entryPoints: ["tools/mcp/mcp.js"],
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node22",
  minify: true,
  define: {
    punchSource: JSON.stringify(punch.toString()),
    playSoundSource: JSON.stringify(playSound.toString()),
    samplesSource: JSON.stringify(samples.toString()),
  },
  banner: { js: notice.trimEnd() },
  footer: { js: "\n/*! Third-party notices\n" + licenses + "\n*/" },
  legalComments: "inline",
  outfile: "dist/jelly-mcp.cjs",
});
