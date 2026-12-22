import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), "utf8"));
const root = read("../package.json");
const ui = read("../packages/ui/package.json");
const auth = read("../packages/auth/package.json");
const lock = read("../package-lock.json");
assert.equal(root.private, true);
assert.equal(root.type, "module");
assert.deepEqual(root.workspaces, ["packages/*"]);
assert.equal(ui.name, "@rittick/ui");
assert.equal(ui.private, undefined);
assert.equal(ui.publishConfig.access, "public");
assert.equal(ui.type, "module");
assert.equal(auth.name, "@rittick/auth");
assert.equal(auth.private, true);
assert.equal(auth.type, "module");
assert.equal(auth.engines.node, root.engines.node);
assert.equal(lock.packages["node_modules/@rittick/auth"].resolved, "packages/auth");
assert.equal(lock.packages["node_modules/@rittick/auth"].link, true);
assert.equal(lock.packages["packages/auth"].version, auth.version);
for (const layer of ["core", "backend", "frontend"])
  assert.ok(existsSync(new URL(`../packages/auth/src/${layer}/index.ts`, import.meta.url)));
for (const name of ["ARCHITECTURE.md", "PROGRESS.md", "DEVELOPMENT_PROGRESS.md"])
  assert.ok(existsSync(new URL(`../${name}`, import.meta.url)), `${name} missing`);
console.log("UI and auth workspace checks passed");
