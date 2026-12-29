import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const read = (path) => readFileSync(path, "utf8");
const names = JSON.parse(read("tools/names.json"));
const components = JSON.parse(read("tools/ui-names.json"));
const license = read("LICENSE").trim();
const icons = read("dist/index.js");
const ui = read("dist/ui/index.js");
const cli = (...args) =>
  execFileSync(process.execPath, ["tools/cli.mjs", "list", ...args], {
    encoding: "utf8",
  }).trim().split(/\r?\n/);

assert.deepEqual(cli(), names);
assert.deepEqual(cli("ui"), components);
assert.equal(new Set(names).size, names.length);
assert.equal(new Set(components).size, components.length);
assert.equal(names.length, 293);
assert.equal(components.length, 102);
for (const name of names) {
  for (const path of [
    `svg/Jelly${name}.svg`,
    `source/icons/Jelly${name}.jsx`,
    `dist/icons/Jelly${name}.js`,
  ]) assert(read(path).includes(license), path);
  assert(icons.includes(`Jelly${name} `), name);
}
for (const name of components) {
  for (const path of [`source/ui/${name}.tsx`, `dist/ui/${name}.js`])
    assert(read(path).includes(license), path);
  assert(read(`dist/ui/${name}.d.ts`).includes(name), name);
  assert(ui.includes(`export { ${name} }`), name);
}
for (const [, path] of read("README.md").matchAll(/(?:\]\(|src(?:set)?=")(\.\/[^")]+)/g))
  assert(existsSync(path), path);
console.log(`${names.length} icons, ${components.length} components, CLI lists and README paths verified.`);
