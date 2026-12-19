import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const npmCli = process.env.npm_execpath;
assert.ok(npmCli, "Invoke this check with npm run check:consumer");

const workspace = fileURLToPath(new URL("../", import.meta.url));
const fixture = new URL("./fixtures/ui-react-consumer/", import.meta.url);
const tempRoot = realpathSync(tmpdir());
const scratch = mkdtempSync(join(tempRoot, "rittick-ui-consumer-"));
const consumer = join(scratch, "app");

function npm(args, cwd) {
  const result = spawnSync(process.execPath, [npmCli, ...args], { cwd, stdio: "inherit" });
  if (result.error) throw result.error;
  assert.equal(result.status, 0, `npm ${args.join(" ")} failed`);
}

try {
  const tarballOption = process.argv.find((argument) => argument.startsWith("--tarball="));
  let tarball;
  if (tarballOption) {
    tarball = resolve(tarballOption.slice("--tarball=".length));
  } else {
    npm(["pack", "--workspace=@rittick/ui", "--pack-destination", scratch], workspace);
    const archives = readdirSync(scratch).filter((file) => file.endsWith(".tgz"));
    assert.equal(archives.length, 1, "Expected exactly one packed UI archive");
    tarball = join(scratch, archives[0]);
  }
  const sha256 = createHash("sha256").update(readFileSync(tarball)).digest("hex");
  console.log(`Testing ${basename(tarball)} (SHA-256 ${sha256})`);

  mkdirSync(consumer);
  for (const file of [
    "package.json",
    "index.html",
    "main.tsx",
    "client.tsx",
    "server.tsx",
    "tsconfig.json",
    "verify.mjs",
  ]) {
    copyFileSync(new URL(file, fixture), join(consumer, file));
  }

  npm(["install", "--no-save", "--no-audit", "--no-fund", tarball], consumer);
  npm(["run", "typecheck"], consumer);
  npm(["run", "build"], consumer);
  npm(["run", "build:ssr"], consumer);
  if (process.argv.includes("--install-browser")) {
    npm(["run", "install:browser"], consumer);
  }
  npm(["run", "verify"], consumer);
} catch (error) {
  console.error(`Consumer fixture retained at ${consumer} (archive and build at ${scratch})`);
  throw error;
}

assert.equal(dirname(realpathSync(scratch)), tempRoot);
rmSync(scratch, { recursive: true, force: true });
