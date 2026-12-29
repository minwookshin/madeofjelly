#!/usr/bin/env node
import {
  existsSync,
  mkdirSync,
  copyFileSync,
  constants,
  readFileSync,
} from "node:fs";
import { resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";
const names = JSON.parse(
  readFileSync(new URL("./names.json", import.meta.url)),
);
const components = JSON.parse(
  readFileSync(new URL("./ui-names.json", import.meta.url)),
);
const [command, ...args] = process.argv.slice(2);
function add() {
  const pos = args.indexOf("--dir");
  if (pos >= 0 && (!args[pos + 1] || args[pos + 1].startsWith("-")))
    throw Error("Missing directory after --dir");
  const dir = resolve(pos < 0 ? "components/jelly" : args.splice(pos, 2)[1]);
  if (!args.length) throw Error("Example: madeofjelly add agent send");
  const ui = args[0] === "ui";
  if (ui) args.shift();
  if (ui && !args.length) throw Error("Example: madeofjelly add ui CopyButton");
  const wanted = new Set(
    args.map((arg) => {
      if (ui) {
        const name = components.find(
          (n) => n.toLowerCase() === arg.toLowerCase().replace(/-/g, ""),
        );
        if (!name)
          throw Error(
            "Unknown component: " + arg + ". Try madeofjelly list ui.",
          );
        return name + ".tsx";
      }
      const name = names.find(
        (n) => n.toLowerCase() === arg.toLowerCase().replace(/^jelly/, ""),
      );
      if (!name)
        throw Error("Unknown icon: " + arg + ". Try madeofjelly list.");
      return "Jelly" + name + ".jsx";
    }),
  );
  for (const file of wanted)
    if (existsSync(resolve(dir, file)))
      throw Error("Already exists: " + file + ". Choose another --dir.");
  mkdirSync(dir, { recursive: true });
  for (const file of wanted) {
    const target = resolve(dir, file);
    copyFileSync(
      fileURLToPath(
        new URL((ui ? ".../source/icons/ui/" : "../source/icons/") + file, import.meta.url),
      ),
      target,
      constants.COPYFILE_EXCL,
    );
    console.log(relative(process.cwd(), target));
  }
}
try {
  if (command === "add") add();
  else if (command === "list")
    console.log((args[0] === "ui" ? components : names).join("\n"));
  else if (command === "mcp") await import("../dist/jelly-mcp.cjs");
  else {
    console.log(
      "madeofjelly list [ui] | add [ui] <names...> [--dir components/jelly] | mcp",
    );
    if (command && !["--help", "-h"].includes(command)) process.exitCode = 1;
  }
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
