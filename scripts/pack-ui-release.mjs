import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { lstatSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

const root = fileURLToPath(new URL("../", import.meta.url));
const packageRoot = join(root, "packages", "ui");
const npmCli = process.env.npm_execpath;
assert.ok(npmCli, "Invoke with npm run pack:ui-release");
assert.ok(process.argv[2], "Pass a new directory for the release candidate");
const destination = resolve(process.argv[2]);
mkdirSync(dirname(destination), { recursive: true });
mkdirSync(destination);

const result = JSON.parse(
  execFileSync(
    process.execPath,
    [
      npmCli,
      "pack",
      "--workspace=@rittick/ui",
      "--ignore-scripts",
      "--json",
      "--pack-destination",
      destination,
    ],
    { cwd: root, encoding: "utf8" },
  ),
);
const packages = Array.isArray(result) ? result : Object.values(result);
assert.equal(packages.length, 1, "Expected one UI release tarball");
const [pack] = packages;
const manifest = JSON.parse(readFileSync(join(packageRoot, "package.json"), "utf8"));
assert.equal(pack.name, "@rittick/ui");
assert.equal(pack.version, manifest.version);
assert.equal(pack.filename, `rittick-ui-${pack.version}.tgz`);
assert.equal(manifest.publishConfig.registry, "https://registry.npmjs.org/");
const files = readdirSync(join(packageRoot, "dist"), { recursive: true })
  .map((file) => join(packageRoot, "dist", file))
  .filter((file) => !lstatSync(file).isDirectory())
  .map((file) => {
    assert.ok(lstatSync(file).isFile(), `Unexpected non-file entry: ${file}`);
    const path = relative(packageRoot, file).replaceAll("\\", "/");
    assert.match(path, /^dist\/(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:css|js|js\.map|d\.ts|css\.d\.ts)$/u);
    return path;
  });
const packageDocs = ["package.json", "README.md", "CHANGELOG.md"];
assert.deepEqual(pack.files.map(({ path }) => path).sort(), [...files, ...packageDocs].sort());

const archive = readFileSync(join(destination, pack.filename));
const sri = `sha512-${createHash("sha512").update(archive).digest("base64")}`;
assert.equal(sri, pack.integrity);
const css = readFileSync(join(packageRoot, "dist", "styles.css"));
const js = files.filter((file) => file.endsWith(".js"));
const javascriptBytes = js.reduce(
  (total, file) => total + lstatSync(join(packageRoot, file)).size,
  0,
);
const commit = execFileSync("git", ["rev-parse", "HEAD"], { cwd: root, encoding: "utf8" }).trim();
const evidence = {
  commit,
  name: pack.name,
  version: pack.version,
  filename: pack.filename,
  integrity: sri,
  tarballBytes: archive.length,
  javascriptBytes,
  cssBytes: css.length,
  cssGzipBytes: gzipSync(css).length,
  files: pack.files.map(({ path }) => path),
};
const output = JSON.stringify(evidence, null, 2) + "\n";
writeFileSync(join(destination, "candidate.json"), output);
console.log(`Packed ${pack.filename} (${archive.length} bytes, ${sri}) from ${commit}`);
