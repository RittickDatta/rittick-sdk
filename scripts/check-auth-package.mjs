import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "vite";

const npmCli = process.env.npm_execpath;
assert.ok(npmCli, "Invoke this check with npm run check:auth-package");

const require = createRequire(import.meta.url);
const workspace = fileURLToPath(new URL("../", import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), "rittick-auth-"));
const entries = ["core", "backend", "frontend"];
const privatePaths = [
  "@rittick/auth",
  "@rittick/auth/dist/core/index.js",
  "@rittick/auth/adapters/prisma",
];
const imports = entries.map((entry) => `import "@rittick/auth/${entry}";`).join("\n");

function runNode(args, cwd) {
  return execFileSync(process.execPath, args, { cwd, encoding: "utf8" });
}

try {
  const [archive] = Object.values(
    JSON.parse(
      runNode(
        [npmCli, "pack", "--workspace=@rittick/auth", "--json", "--pack-destination", scratch],
        workspace,
      ),
    ),
  );
  assert.deepEqual(
    archive.files.map(({ path }) => path).sort(),
    [
      "README.md",
      "package.json",
      ...entries.flatMap((entry) =>
        ["d.ts", "js", "js.map"].map((ext) => `dist/${entry}/index.${ext}`),
      ),
    ].sort(),
  );

  writeFileSync(join(scratch, "package.json"), JSON.stringify({ private: true, type: "module" }));
  runNode(
    [
      npmCli,
      "install",
      "--offline",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      `./${archive.filename}`,
    ],
    scratch,
  );
  const modules = join(scratch, "node_modules");
  assert.deepEqual(readdirSync(join(modules, "@rittick")), ["auth"]);
  assert.deepEqual(readdirSync(modules).sort(), [".package-lock.json", "@rittick"]);
  const manifest = JSON.parse(
    readFileSync(join(modules, "@rittick", "auth", "package.json"), "utf8"),
  );
  assert.equal(manifest.type, "module");
  assert.deepEqual(
    manifest.exports,
    Object.fromEntries(
      entries.map((entry) => [
        `./${entry}`,
        { types: `./dist/${entry}/index.d.ts`, import: `./dist/${entry}/index.js` },
      ]),
    ),
  );

  runNode(
    [
      "--input-type=module",
      "-e",
      `
      import assert from "node:assert/strict";
      import { createRequire } from "node:module";
      ${imports}
      assert.deepEqual(Object.keys(await import("@rittick/auth/core")), []);
      const require = createRequire(import.meta.url);
      for (const path of ${JSON.stringify(privatePaths)}) {
        await assert.rejects(import(path), { code: "ERR_PACKAGE_PATH_NOT_EXPORTED" });
      }
      for (const entry of ${JSON.stringify(entries)}) {
        assert.throws(() => require("@rittick/auth/" + entry), { code: "ERR_PACKAGE_PATH_NOT_EXPORTED" });
      }
    `,
    ],
    scratch,
  );

  writeFileSync(
    join(scratch, "consumer.ts"),
    [
      imports,
      `
      import type { AccountIdentity, AccountStatus, AuthRealmId, UserId } from "@rittick/auth/core";

      declare const realmId: AuthRealmId;
      declare const userId: UserId;
      const accounts: Record<AccountStatus, AccountIdentity> = {
        pending: { realmId, userId, status: "pending" },
        active: { realmId, userId, status: "active" },
        restricted: { realmId, userId, status: "restricted" },
        disabled: { realmId, userId, status: "disabled" },
        deletion_pending: { realmId, userId, status: "deletion_pending" },
        deleted: { realmId, userId, status: "deleted" },
      };
      // @ts-expect-error Realm IDs cannot stand in for user IDs.
      const swapped: UserId = realmId;
      // @ts-expect-error A plain string has no user ID brand.
      const untyped: UserId = "unvalidated-id";
      // @ts-expect-error Identifier verification is separate from account status.
      const invalid: AccountStatus = "verified";
      // @ts-expect-error Account identity is read-only.
      accounts.active.realmId = realmId;
      `,
      ...privatePaths.map((path) => `// @ts-expect-error Private path\nimport "${path}";`),
    ].join("\n"),
  );
  for (const module of ["NodeNext", "ESNext"]) {
    runNode(
      [
        require.resolve("typescript/lib/tsc.js"),
        "--module",
        module,
        "--moduleResolution",
        module === "NodeNext" ? "NodeNext" : "Bundler",
        "--strict",
        "--noUncheckedSideEffectImports",
        "--noEmit",
        "consumer.ts",
      ],
      scratch,
    );
  }

  for (const entry of ["core", "frontend"]) {
    const input = join(scratch, `${entry}.mjs`);
    writeFileSync(input, `import * as auth from "@rittick/auth/${entry}"; export { auth };`);
    const bundle = await build({
      configFile: false,
      root: scratch,
      logLevel: "error",
      build: {
        write: false,
        lib: { entry: input, formats: ["es"] },
      },
    });
    const outputs = Array.isArray(bundle) ? bundle : [bundle];
    assert.equal(outputs.length, 1);
    const [chunk] = outputs[0].output;
    assert.equal(outputs[0].output.length, 1);
    assert.equal(chunk.type, "chunk");
    assert.deepEqual(chunk.imports, []);
    assert.deepEqual(chunk.dynamicImports, []);
    assert.deepEqual(
      Object.keys(chunk.modules)
        .filter((id) => id !== "\0rolldown/runtime.js")
        .map((id) => relative(scratch, id).replaceAll("\\", "/"))
        .sort(),
      [`${entry}.mjs`, `node_modules/@rittick/auth/dist/${entry}/index.js`],
    );
  }
  console.log(`Packed auth ESM, TypeScript and browser bundle checks passed on ${process.version}`);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
