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
const modulesByEntry = {
  core: [
    "index",
    "authorization-policy",
    "captcha-policy",
    "config",
    "email",
    "events",
    "identity",
    "normalize-email",
    "normalize-phone",
    "otp",
    "passwordless-otp-policy",
    "persistence",
    "recovery-policy",
    "registration-policy",
    "session-policy",
    "tokens",
    "validation",
  ],
  backend: [
    "index",
    "backend",
    "csrf",
    "environment",
    "login",
    "password-hasher",
    "registration",
    "router",
    "session",
    "session-authentication",
    "session-cookie",
    "session-revocation",
  ],
  frontend: ["index"],
};
const privatePaths = [
  "@rittick/auth",
  "@rittick/auth/core/config",
  "@rittick/auth/core/config.js",
  "@rittick/auth/dist/core/index.js",
  "@rittick/auth/dist/core/index.d.ts",
  "@rittick/auth/adapters/prisma",
  "@rittick/auth/adapters/mongodb",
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
        modulesByEntry[entry].flatMap((name) =>
          ["d.ts", "js", "js.map"].map((ext) => `dist/${entry}/${name}.${ext}`),
        ),
      ),
    ].sort(),
  );

  writeFileSync(join(scratch, "package.json"), JSON.stringify({ private: true, type: "module" }));
  runNode(
    [
      npmCli,
      "install",
      "--prefer-offline",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      `./${archive.filename}`,
    ],
    scratch,
  );
  const modules = join(scratch, "node_modules");
  assert.deepEqual(readdirSync(join(modules, "@rittick")), ["auth"]);
  assert.deepEqual(readdirSync(modules).sort(), [
    ".package-lock.json",
    "@rittick",
    "libphonenumber-js",
  ]);
  const manifest = JSON.parse(
    readFileSync(join(modules, "@rittick", "auth", "package.json"), "utf8"),
  );
  assert.equal(manifest.type, "module");
  assert.equal(manifest.peerDependencies.express, "^5.0.0");
  assert.equal(manifest.peerDependenciesMeta.express.optional, true);
  assert.equal(manifest.peerDependencies["@node-rs/argon2"], "2.2.2");
  assert.equal(manifest.peerDependenciesMeta["@node-rs/argon2"].optional, true);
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
      const { calculateTokenExpiry, generateOpaqueToken, hashOpaqueToken, isTokenExpired, parseAuthConfig,
        otpInputSchema, registrationIdentifiersSchema, meetsRegistrationVerificationRequirement, calculateSessionDeadlines,
        calculateSessionRenewal, evaluateRecoveryPolicy, isSessionTimeValid } =
        await import("@rittick/auth/core");
      assert.equal(parseAuthConfig({ registrationMode: "both" }).rememberMeTimeoutMs, null);
      assert.deepEqual(Object.keys(await import("@rittick/auth/core")), [
        "calculateSessionDeadlines", "calculateSessionRenewal", "calculateTokenExpiry",
        "createAuthorizationPolicy", "emailInputSchema", "evaluateCaptchaPolicy", "evaluateRecoveryPolicy", "evaluateRoleAssignment", "generateOpaqueToken", "hashOpaqueToken",
        "isSessionTimeValid", "isTokenExpired", "issueOtpChallenge", "meetsRegistrationVerificationRequirement",
        "normalizeEmailIdentity", "normalizePhoneIdentity",
        "otpInputSchema", "parseAuthConfig", "parseCaptchaPolicy", "parseRoleDefinition", "passwordInputSchema",
        "phoneInputSchema", "registrationIdentifiersSchema", "resolvePasswordlessOtpLoginTarget",
        "validateOtpChallenge",
      ]);
      const { createAuthorizationPolicy, evaluateCaptchaPolicy, evaluateRoleAssignment, parseCaptchaPolicy, parseRoleDefinition, resolvePasswordlessOtpLoginTarget } =
        await import("@rittick/auth/core");
      const authorizationScope = { kind: "global" };
      const authorizationSubject = { realmId: "store", userId: "reader", status: "active" };
      const authorizationPolicy = createAuthorizationPolicy(
        [{ id: "reports:read", scope: "global" }],
        async () => ({
          realmId: "store",
          assignments: [{ actorId: "admin", subjectId: "reader", roleId: "reader", scope: authorizationScope }],
          roles: [parseRoleDefinition({ realmId: "store", id: "reader", scope: authorizationScope, permissions: ["reports:read"] })],
        }),
      );
      assert.equal(await authorizationPolicy.evaluate({
        subject: authorizationSubject, permission: "reports:read", scope: authorizationScope,
        resource: { realmId: "store", scope: authorizationScope }, organizationIds: [],
      }), "allow");
      const delegatedRole = parseRoleDefinition({
        realmId: "store", id: "reader", scope: authorizationScope, permissions: ["reports:read"],
      });
      const grantOutcome = await evaluateRoleAssignment({
        actor: { realmId: "store", userId: "admin", status: "active" },
        subject: authorizationSubject, role: delegatedRole,
        assignment: { actorId: "admin", subjectId: "reader", roleId: "reader", scope: authorizationScope },
        actorOrganizationIds: [], subjectOrganizationIds: [],
      }, {
        permissions: [
          { id: "reports:read", scope: "global" },
          { id: "roles:assign-global", scope: "global" },
        ],
        evaluate: async ({ permission }) => permission === "roles:assign-global" ? "allow" : "deny",
      }, [delegatedRole]);
      assert.equal(grantOutcome, "allow");
      assert.equal(evaluateCaptchaPolicy({
        mode: parseCaptchaPolicy().registration, rateLimit: "allowed", risk: "allow",
      }), "challenge");
      const owner = { realmId: "test-realm", userId: "test-user" };
      const phone = { ...owner, kind: "phone", normalizedValue: "+12025550110",
        displayValue: "(202) 555-0110", verification: { status: "verified", verifiedAt: 1 } };
      const loginAccount = { ...owner, status: "active", email: null, phone };
      assert.equal(resolvePasswordlessOtpLoginTarget({}, loginAccount), null);
      assert.deepEqual(resolvePasswordlessOtpLoginTarget({ enabled: true }, loginAccount),
        { channel: "sms", destination: "+12025550110" });
      const email = { ...owner, kind: "email", normalizedValue: "person@example.test",
        displayValue: "person@example.test", verification: { status: "unverified", verifiedAt: null } };
      assert.equal(resolvePasswordlessOtpLoginTarget({ enabled: true }, { ...loginAccount, email }), null);
      const recovery = { operation: "password-reset", attemptId: "test-attempt",
        pathId: "code-v1", realmId: "test-realm", userId: "test-user" };
      const recoveryPolicy = { "password-reset": [{ id: "code-v1", steps: ["recovery-code"] }] };
      assert.deepEqual(evaluateRecoveryPolicy(recoveryPolicy, recovery, []),
        { status: "pending", nextFactor: "recovery-code" });
      assert.deepEqual(evaluateRecoveryPolicy(recoveryPolicy, recovery, [{ ...recovery, factor: "recovery-code" }]),
        { status: "satisfied" });
      const { issueOtpChallenge, validateOtpChallenge } = await import("@rittick/auth/core");
      const binding = {
        realmId: "test-realm", tokenId: "test-otp", purpose: "verification",
        identifier: { kind: "email", normalizedValue: "person@example.test" },
        subjectOperationId: "pending-operation",
      };
      const digestKey = {
        id: "test-key",
        key: await crypto.subtle.generateKey({ name: "HMAC", hash: "SHA-256", length: 256 }, false, ["sign", "verify"]),
      };
      const otp = await issueOtpChallenge(binding, digestKey, 100);
      assert.match(otp.code, /^[0-9]{6}$/);
      assert.equal(await validateOtpChallenge(otp.code, binding, otp.challenge, digestKey, 300099), true);
      assert.equal(await validateOtpChallenge(otp.code, binding, otp.challenge, digestKey, 300100), false);
      const { normalizeEmailIdentity, normalizePhoneIdentity } = await import("@rittick/auth/core");
      assert.equal(normalizeEmailIdentity("Local@BÜCHER.test").value.normalizedValue, "Local@xn--bcher-kva.test");
      assert.equal(normalizePhoneIdentity("020 7946 0018", "GB").value.normalizedValue, "+442079460018");
      assert.equal(meetsRegistrationVerificationRequirement("either", { email: false, phone: true }), true);
      assert.equal(meetsRegistrationVerificationRequirement("both", { email: false, phone: true }), false);
      assert.deepEqual(otpInputSchema.parse("001234"), { ok: true, value: "001234" });
      assert.deepEqual(registrationIdentifiersSchema("both").parse({ email: "a@example.test" }),
        { ok: false, error: { code: "invalid_input" } });
      const sessionPolicy = parseAuthConfig({
        registrationMode: "either", idleTimeoutMs: 10, absoluteTimeoutMs: 20,
      });
      const timing = { ...calculateSessionDeadlines(sessionPolicy, 100),
        createdAt: 100, lastSeenAt: 100, revokedAt: null };
      assert.equal(isSessionTimeValid(timing, 109), true);
      assert.equal(isSessionTimeValid(timing, 110), false);
      assert.equal(calculateSessionRenewal(timing, sessionPolicy, 109), 119);
      const token = generateOpaqueToken();
      assert.match(token, /^[0-9a-f]{64}$/);
      assert.match(await hashOpaqueToken(token), /^[0-9a-f]{64}$/);
      assert.equal(isTokenExpired(calculateTokenExpiry(1, 2), 3), true);
      `,
    ],
    scratch,
  );

  runNode(
    [
      "--input-type=module",
      "-e",
      `
      import assert from "node:assert/strict";
      import { createRequire } from "node:module";
      assert.deepEqual(Object.keys(await import("@rittick/auth/frontend")), []);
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

  const { devDependencies } = JSON.parse(
    readFileSync(join(workspace, "packages", "auth", "package.json"), "utf8"),
  );
  runNode(
    [
      npmCli,
      "install",
      "--prefer-offline",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      `express@${devDependencies.express}`,
      `@types/express@${devDependencies["@types/express"]}`,
    ],
    scratch,
  );
  runNode(
    [
      "--input-type=module",
      "-e",
      `
      import assert from "node:assert/strict";
      import { once } from "node:events";
      import express from "express";
      import { clearSessionCookie, createArgon2idPasswordHasher, createAuthBackend, createAuthRouter, createLogoutHandler,
        createPreAuthCsrfTokenHandler, createSessionCsrfTokenHandler, parseAuthEnvironment, readSessionCookie,
        registerAccount, requireAuthenticatedSession, requirePreAuthCsrf, requireSessionCsrf, setSessionCookie,
        validateSessionCsrf } from "@rittick/auth/backend";
      import { hashOpaqueToken } from "@rittick/auth/core";
      assert.equal(typeof registerAccount, "function");
      assert.deepEqual(await createArgon2idPasswordHasher().hash("synthetic"), {
        ok: false, error: { code: "unavailable" },
      });

      assert.equal(parseAuthEnvironment({
        AUTH_REGISTRATION_MODE: "both",
        AUTH_TRUSTED_ORIGINS: "https://example.test",
      }).cookie.name, "__Host-rittick.sid");
      assert.throws(() => parseAuthEnvironment({ AUTH_REGISTRATION_MODE: "both" }), /AUTH_TRUSTED_ORIGINS/);

      const app = express();
      const token = "a".repeat(64);
      const tokenHash = await hashOpaqueToken(token);
      const realmId = "fixture-realm";
      const userId = "fixture-user";
      let revokedAt = null;
      const persistence = {
        async checkCompatibility(version) {
          assert.equal(version, "auth-v1");
          return { ok: true, value: undefined };
        },
        repositoriesFor() { throw new Error("unexpected repository access"); },
        transaction(context, work) {
          assert.equal(context.realmId, realmId);
          return work({
            repositories: {
              async findSessionByTokenHash(digest) {
                assert.equal(digest, tokenHash);
                const now = Date.now();
                return { ok: true, value: {
                  realmId, userId, tokenHash, revokedAt, sessionId: "fixture",
                  authorizationVersion: 2, createdAt: now, lastSeenAt: now,
                  idleExpiresAt: now + 20000, absoluteExpiresAt: now + 30000,
                } };
              },
              async findUser(id) {
                assert.equal(id, userId);
                return { ok: true, value: { realmId, userId, status: "active" } };
              },
            },
            commands: {
              async revokeSession(input) {
                assert.equal(input.userId, userId);
                assert.equal(input.sessionId, "fixture");
                assert.equal(input.expectedTokenHash, tokenHash);
                revokedAt = input.now;
                return { ok: true, value: undefined };
              },
            },
          });
        },
      };
      const passwordHasher = {
        hash() { throw new Error("unexpected hash"); },
        verify() { throw new Error("unexpected verification"); },
      };
      const backend = await createAuthBackend({
        env: { AUTH_REGISTRATION_MODE: "both", AUTH_TRUSTED_ORIGINS: "https://example.test" },
        expectedSchemaVersion: "auth-v1",
        dependencies: { persistence, passwordHasher },
      });
      const { config, dependencies, router } = backend;
      assert.equal(config.policy.registrationMode, "both");
      assert.equal(dependencies.persistence, persistence);
      assert.equal(dependencies.passwordHasher, passwordHasher);
      router.get("/probe", (_request, response) => response.sendStatus(204));
      app.use("/auth", router);
      app.use("/other-auth", createAuthRouter());
      app.get("/auth/fallback", (_request, response) => response.sendStatus(202));
      app.get("/cookie/protected", requireAuthenticatedSession(backend, {
        resolveRealm: () => realmId,
        readAuthorizationVersion: async () => 2,
      }), (_request, response) => {
        const session = response.locals.authSession;
        assert.deepEqual(Object.keys(session).sort(), ["authorizationVersion", "metadata", "realmId", "userId"]);
        response.json({ userId: session.userId });
      });
      app.post("/cookie/logout", createLogoutHandler(backend, {
        resolveRealm: () => realmId,
        readAuthorizationVersion: async () => 2,
        authorizeRequest: (request, session) => validateSessionCsrf(request, config, session),
      }));
      const authenticate = requireAuthenticatedSession(backend, {
        resolveRealm: () => realmId,
        readAuthorizationVersion: async () => 2,
      });
      app.post("/cookie/session-proof", authenticate, createSessionCsrfTokenHandler(config));
      app.post("/cookie/change", authenticate, requireSessionCsrf(config), (_request, response) =>
        response.status(204).end());
      app.post("/cookie/preauth-proof", createPreAuthCsrfTokenHandler(config));
      app.post("/cookie/login", requirePreAuthCsrf(config), (_request, response) =>
        response.status(204).end());
      app.get("/cookie/set", (_request, response) => {
        const now = Date.now();
        const issued = setSessionCookie(response, config, {
          token, metadata: { sessionId: "fixture", createdAt: now, lastSeenAt: now,
            idleExpiresAt: now + 20000, absoluteExpiresAt: now + 30000, revokedAt: null },
        });
        response.sendStatus(issued ? 204 : 400);
      });
      app.get("/cookie/read", (request, response) => {
        response.sendStatus(readSessionCookie(request, config) === token ? 204 : 400);
      });
      app.get("/cookie/clear", (_request, response) => {
        response.sendStatus(clearSessionCookie(response, config) ? 204 : 400);
      });
      const server = app.listen(0, "127.0.0.1");
      try {
        await once(server, "listening");
        const origin = "http://127.0.0.1:" + server.address().port;
        for (const [path, status] of [["/auth/probe", 204], ["/other-auth/probe", 404],
          ["/probe", 404], ["/auth/fallback", 202]]) {
          const response = await fetch(origin + path, { signal: AbortSignal.timeout(5000) });
          assert.equal(response.status, status, path);
          await response.arrayBuffer();
        }
        const proxyHeaders = { "x-forwarded-proto": "https" };
        const requestCookie = (path, headers = proxyHeaders) =>
          fetch(origin + "/cookie/" + path, { headers, signal: AbortSignal.timeout(5000) });
        const untrusted = await requestCookie("set");
        assert.equal(untrusted.status, 400);
        assert.equal(untrusted.headers.get("set-cookie"), null);
        await untrusted.arrayBuffer();
        app.set("trust proxy", "loopback");

        const issued = await requestCookie("set");
        assert.equal(issued.status, 204);
        const [pair, ...attrs] = issued.headers.get("set-cookie").split("; ");
        assert.equal(pair, "__Host-rittick.sid=" + token);
        assert.deepEqual(attrs.sort(), ["HttpOnly", "Path=/", "SameSite=Lax", "Secure"].sort());
        assert.equal((await requestCookie("read", { ...proxyHeaders, cookie: pair })).status, 204);
        const protectedRoute = await requestCookie("protected", { ...proxyHeaders, cookie: pair });
        assert.equal(protectedRoute.status, 200);
        assert.equal(protectedRoute.headers.get("cache-control"), "no-store");
        assert.deepEqual(await protectedRoute.json(), { userId });
        const browserOrigin = "https://example.test";
        const post = (path, headers) => fetch(origin + "/cookie/" + path, {
          method: "POST", headers: { ...proxyHeaders, ...headers },
          signal: AbortSignal.timeout(5000),
        });
        const loginProof = await post("preauth-proof", { origin: browserOrigin });
        assert.equal(loginProof.status, 200);
        assert.equal(loginProof.headers.get("cache-control"), "no-store");
        const preAuthPair = loginProof.headers.get("set-cookie").split("; ")[0];
        assert.match(preAuthPair, /^__Host-rittick.sid.csrf=[a-f0-9]{64}$/);
        const { csrfToken: preAuthToken } = await loginProof.json();
        const loginHeaders = { origin: browserOrigin, cookie: preAuthPair, "x-rittick-csrf": preAuthToken };
        assert.equal((await post("login", loginHeaders)).status, 204);
        assert.equal((await post("login", { ...loginHeaders, cookie: pair })).status, 403);
        assert.equal((await post("login", { ...loginHeaders, origin: "https://sibling.example.test" })).status, 403);

        const browserHeaders = { origin: browserOrigin, cookie: pair };
        const sessionProof = await post("session-proof", browserHeaders);
        assert.equal(sessionProof.status, 200);
        const { csrfToken } = await sessionProof.json();
        const proofHeaders = { ...browserHeaders, "x-rittick-csrf": csrfToken };
        assert.equal((await post("change", proofHeaders)).status, 204);
        assert.equal((await post("change", { cookie: pair, "x-rittick-csrf": csrfToken })).status, 403);
        assert.equal((await post("change", { ...proofHeaders, origin: "https://sibling.example.test" })).status, 403);
        assert.equal((await post("change", { ...proofHeaders, origin: [browserOrigin, browserOrigin] })).status, 403);
        assert.equal((await post("change", { ...proofHeaders, "x-rittick-csrf": [csrfToken, csrfToken] })).status, 403);
        const unguarded = await post("logout", browserHeaders);
        assert.equal(unguarded.status, 403);
        assert.equal(unguarded.headers.get("set-cookie"), null);
        assert.equal(revokedAt, null);
        const logout = await post("logout", proofHeaders);
        assert.equal(logout.status, 204);
        assert.match(logout.headers.get("set-cookie"), /^__Host-rittick.sid=;/);
        assert.ok(revokedAt !== null);
        const denied = await requestCookie("protected", { ...proxyHeaders, cookie: pair });
        assert.equal(denied.status, 401);
        assert.match(denied.headers.get("set-cookie"), /^__Host-rittick.sid=;/);
        assert.equal(await denied.text(), "");
        const duplicate = await requestCookie("read", { ...proxyHeaders, cookie: pair + "; " + pair });
        assert.equal(duplicate.status, 400);
        await duplicate.arrayBuffer();
        const cleared = await requestCookie("clear");
        assert.equal(cleared.status, 204);
        const [clearedPair, ...clearedAttrs] = cleared.headers.get("set-cookie").split("; ");
        assert.equal(clearedPair, "__Host-rittick.sid=");
        const expires = clearedAttrs.find((attribute) => attribute.startsWith("Expires="));
        assert.ok(Date.parse(expires.slice("Expires=".length)) < Date.now());
        assert.deepEqual(clearedAttrs.filter((attribute) => attribute !== expires).sort(), attrs);
      } finally {
        await new Promise((resolve, reject) =>
          server.close((error) => error ? reject(error) : resolve()));
      }
      `,
    ],
    scratch,
  );

  runNode(
    [
      npmCli,
      "install",
      "--prefer-offline",
      "--ignore-scripts",
      "--no-audit",
      "--no-fund",
      `@node-rs/argon2@${devDependencies["@node-rs/argon2"]}`,
    ],
    scratch,
  );
  runNode(
    [
      "--input-type=module",
      "-e",
      `
      import assert from "node:assert/strict";
      import { createArgon2idPasswordHasher, createAuthBackend, createAuthenticatedSession, verifyPasswordLogin } from "@rittick/auth/backend";
      import { hashOpaqueToken } from "@rittick/auth/core";
      const hasher = createArgon2idPasswordHasher();
      const result = await hasher.hash("synthetic");
      assert.equal(result.ok, true);
      assert.ok(result.value.startsWith("$argon2id$"));
      assert.deepEqual(await hasher.verify("synthetic", result.value), { ok: true, value: true });
      assert.deepEqual(await hasher.verify("different", result.value), { ok: true, value: false });
      const dummy = await hasher.hash("unrelated fixture password");
      assert.equal(dummy.ok, true);
      const realmId = "fixture-realm";
      const userId = "fixture-user";
      const backend = await createAuthBackend({
        env: { AUTH_REGISTRATION_MODE: "email-only", AUTH_TRUSTED_ORIGINS: "https://example.test" },
        expectedSchemaVersion: "1",
        dependencies: {
          passwordHasher: hasher,
          persistence: {
            async checkCompatibility() { return { ok: true, value: undefined }; },
            repositoriesFor(realm) {
              assert.equal(realm, realmId);
              return {
                async findPasswordLogin(key) {
                  if (key.normalizedValue !== "User@example.test") return { ok: true, value: null };
                  return { ok: true, value: {
                    account: { realmId, userId, status: "active" },
                    identity: { ...key, realmId, userId, verification: { status: "verified", verifiedAt: 1 } },
                    credential: { realmId, userId, passwordHash: result.value, updatedAt: 1 },
                  } };
                },
              };
            },
            transaction() { throw new Error("Password verification must not write"); },
          },
        },
      });
      const context = { realmId, dummyPasswordHash: dummy.value, authorize: async () => "allow" };
      const input = { email: "User@EXAMPLE.TEST", password: "synthetic" };
      assert.deepEqual(await verifyPasswordLogin(backend, context, input), {
        ok: true, value: { realmId, userId },
      });
      assert.deepEqual(
        await verifyPasswordLogin(backend, context, { ...input, password: "different" }),
        await verifyPasswordLogin(backend, context, { ...input, email: "Other@example.test" }),
      );

      const writes = [];
      const sessionBackend = await createAuthBackend({
        env: { AUTH_REGISTRATION_MODE: "email-only", AUTH_TRUSTED_ORIGINS: "https://example.test" },
        expectedSchemaVersion: "1",
        dependencies: {
          passwordHasher: hasher,
          persistence: {
            async checkCompatibility() { return { ok: true, value: undefined }; },
            repositoriesFor() { throw new Error("Expected a transaction-scoped lookup"); },
            async transaction(context, work) {
              assert.deepEqual(context, { realmId, operationId: "fixture-session" });
              return work({
                repositories: { async findUser(id) {
                  assert.equal(id, userId);
                  return { ok: true, value: { realmId, userId, status: "active" } };
                } },
                commands: { async createSession(session) {
                  writes.push(session);
                  return { ok: true, value: undefined };
                } },
              });
            },
          },
        },
      });
      const issued = await createAuthenticatedSession(sessionBackend, {
        realmId, operationId: "fixture-session",
        authorize: async () => ({ realmId, userId, authorizationVersion: 3 }),
      });
      assert.equal(issued.ok, true);
      assert.equal(issued.value.token.length, 64);
      assert.deepEqual(writes, [{
        ...issued.value.metadata, userId, authorizationVersion: 3,
        tokenHash: await hashOpaqueToken(issued.value.token),
      }]);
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
      import type {
        AuthorizationContext, AuthorizationDecision, AuthorizationPolicy, AuthorizationResource,
        AuthorizationRoleState, AuthorizationScope, PermissionDefinition, PermissionId, RoleDefinition,
        GlobalRoleDefinition, GlobalRoleScope, OrganizationRoleDefinition, OrganizationRoleScope, RoleAssignmentContext,
      } from "@rittick/auth/core";
      import { createAuthorizationPolicy, evaluateRoleAssignment, parseRoleDefinition } from "@rittick/auth/core";
      {
        const rbacRealm = "store" as AuthRealmId;
        const rbacUser = "reader" as UserId;
        const orgScope = { kind: "organization", organizationId: "shop" } satisfies AuthorizationScope;
        const readPermission: PermissionId = "orders:read";
        const definition = { id: readPermission, scope: "organization" } satisfies PermissionDefinition;
        const role = {
          realmId: rbacRealm, id: "reader", scope: orgScope, permissions: [readPermission],
        } satisfies RoleDefinition;
        const scopedOrganization: OrganizationRoleScope = orgScope;
        const scopedGlobal: GlobalRoleScope = { kind: "global" };
        const organizationRole: OrganizationRoleDefinition = parseRoleDefinition({ ...role, scope: scopedOrganization });
        const globalRole: GlobalRoleDefinition = parseRoleDefinition({ ...role, scope: scopedGlobal });
        const assignment = {
          actorId: rbacUser, subjectId: rbacUser, roleId: role.id, scope: orgScope,
        } satisfies RoleAssignment;
        const resource = { realmId: rbacRealm, scope: orgScope, ownerId: rbacUser } satisfies AuthorizationResource;
        const context = {
          subject: { realmId: rbacRealm, userId: assignment.subjectId, status: "active" },
          permission: readPermission, scope: orgScope, resource, organizationIds: ["shop"],
        } satisfies AuthorizationContext;
        const roleState: AuthorizationRoleState = { realmId: rbacRealm, assignments: [assignment], roles: [organizationRole, globalRole] };
        const policy: AuthorizationPolicy = createAuthorizationPolicy([definition], async () => roleState);
        const decision: Promise<AuthorizationDecision> = policy.evaluate(context);
        const grantContext: RoleAssignmentContext = {
          assignment, actor: context.subject, subject: context.subject, role: organizationRole,
          actorOrganizationIds: ["shop"], subjectOrganizationIds: ["shop"],
        };
        const grantDecision: Promise<AuthorizationDecision> = evaluateRoleAssignment(grantContext, policy, [organizationRole]);
        // @ts-expect-error Organization scope requires an organization ID.
        const incompleteScope: AuthorizationScope = { kind: "organization" };
        // @ts-expect-error Global scope cannot carry an organization ID.
        const invalidGlobalScope: AuthorizationScope = { kind: "global", organizationId: "shop" };
        // @ts-expect-error Permission identifiers require resource:action form.
        const invalidPermission: PermissionId = "read";
      }
      import { issueOtpChallenge, validateOtpChallenge, type OtpBinding, type OtpDigestKey } from "@rittick/auth/core";
      import {
        normalizeEmailIdentity, normalizePhoneIdentity,
        type ContactIdentity, type IdentityVerificationState,
      } from "@rittick/auth/core";
      import { meetsRegistrationVerificationRequirement, parseAuthConfig, type AuthConfig } from "@rittick/auth/core";
      import {
        otpInputSchema, registrationIdentifiersSchema, type AuthSchema, type RegistrationIdentifiersInput,
      } from "@rittick/auth/core";
      import express from "express";
      import { createAuthBackend, createAuthRouter, parseAuthEnvironment,
        type AuthBackend, type AuthBackendDependencies, type AuthBackendOptions,
        type AuthEnvironmentConfig } from "@rittick/auth/backend";
      const router: express.Router = createAuthRouter();
      express().use("/auth", router);
      const mountBackend = async (options: AuthBackendOptions, dependencies: AuthBackendDependencies) => {
        const backend: AuthBackend = await createAuthBackend({ ...options, dependencies });
        express().use("/auth", backend.router);
        return backend.config.policy.registrationMode;
      };
      void mountBackend;

      const policy: AuthConfig = parseAuthConfig({ registrationMode: "both" });
      const meetsRequirement: boolean = meetsRegistrationVerificationRequirement(
        policy.registrationMode, { email: true, phone: false },
      );
      // @ts-expect-error Contact presence is not verification state.
      meetsRegistrationVerificationRequirement(policy.registrationMode, { email: "user@example.test", phone: false });
      import {
        calculateSessionDeadlines, calculateSessionRenewal, isSessionTimeValid,
        type SessionDeadlines, type SessionTiming,
      } from "@rittick/auth/core";
      const deadlines: SessionDeadlines = calculateSessionDeadlines(policy, 100);
      const timing: SessionTiming = { ...deadlines, createdAt: 100, lastSeenAt: 100, revokedAt: null };
      const timeValid: boolean = isSessionTimeValid(timing, 101);
      const renewal: number | null = calculateSessionRenewal(timing, policy, 101);
      const identifiers: AuthSchema<RegistrationIdentifiersInput> =
        registrationIdentifiersSchema(policy.registrationMode);
      const parsed = identifiers.parse({ email: "user@example.test" });
      if (parsed.ok) {
        const email: string | undefined = parsed.value.email;
      } else {
        const code: "invalid_input" = parsed.error.code;
      }
      const otp: AuthSchema<string> = otpInputSchema;
      const environment: AuthEnvironmentConfig = parseAuthEnvironment({
        AUTH_REGISTRATION_MODE: policy.registrationMode,
        AUTH_TRUSTED_ORIGINS: "https://example.test",
      });
      const cookiePath: "/" = environment.cookie.path;

      declare const realmId: AuthRealmId;
      declare const userId: UserId;
      const pending: IdentityVerificationState = { status: "unverified", verifiedAt: null };
      const emailIdentity = normalizeEmailIdentity("Local@example.test");
      if (emailIdentity.ok) {
        const contact: ContactIdentity = { ...emailIdentity.value, realmId, userId, verification: pending };
        const identityKind: "email" | "phone" = contact.kind;
      }
      normalizePhoneIdentity("020 7946 0018", "GB");
      // @ts-expect-error Verified contacts carry a timestamp.
      const invalidVerification: IdentityVerificationState = { status: "verified", verifiedAt: null };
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

      import type {
        PasswordCredential, PasswordHash, RawToken, Session, SessionId,
        SessionMetadata, SingleUseToken, TokenDigest, TokenId, User,
      } from "@rittick/auth/core";
      declare const passwordHash: PasswordHash;
      declare const rawToken: RawToken;
      declare const tokenDigest: TokenDigest;
      declare const sessionId: SessionId;
      declare const tokenId: TokenId;
      const otpBinding: OtpBinding = {
        realmId, tokenId, purpose: "email-verification", subjectOperationId: "pending-operation",
        identifier: { kind: "email", normalizedValue: "person@example.test" },
      };
      import { evaluateRecoveryPolicy, type RecoveryAttempt, type RecoveryEvidence,
        type RecoveryPolicy, type RecoveryPolicyDecision } from "@rittick/auth/core";
      const recoveryAttempt: RecoveryAttempt = {
        operation: "password-reset", attemptId: "test-attempt",
        pathId: "code-v1", realmId, userId,
      };
      const recoveryPolicy: RecoveryPolicy = {
        "password-reset": [{ id: "code-v1", steps: ["recovery-code"] }],
      };
      const recoveryProof: RecoveryEvidence = {
        ...recoveryAttempt, factor: "recovery-code",
      };
      const recoveryDecision: RecoveryPolicyDecision =
        evaluateRecoveryPolicy(recoveryPolicy, recoveryAttempt, [recoveryProof]);
      import { resolvePasswordlessOtpLoginTarget, type PasswordlessOtpLoginAccount,
        type PasswordlessOtpLoginPolicy, type PasswordlessOtpLoginTarget } from "@rittick/auth/core";
      const loginPolicy: PasswordlessOtpLoginPolicy = { enabled: true };
      const loginAccount: PasswordlessOtpLoginAccount = {
        realmId, userId, status: "active", email: null, phone: null,
      };
      const loginTarget: PasswordlessOtpLoginTarget | null =
        resolvePasswordlessOtpLoginTarget(loginPolicy, loginAccount);
      async function checkOtp(key: OtpDigestKey): Promise<boolean> {
        const { code, challenge } = await issueOtpChallenge(otpBinding, key, 1);
        // @ts-expect-error The persisted snapshot contains only the digest and metadata.
        challenge.code;
        return validateOtpChallenge(code, otpBinding, challenge, key, 1);
      }
      import { generateOpaqueToken, hashOpaqueToken } from "@rittick/auth/core";
      const generated: RawToken = generateOpaqueToken();
      const hashedToken: Promise<TokenDigest> = hashOpaqueToken(generated);
      // @ts-expect-error Generated bearer tokens are not persistable digests.
      const rawDigest: TokenDigest = generated;

      const user: User = { ...accounts.active, createdAt: 0, updatedAt: 0 };
      const credential: PasswordCredential = { realmId, userId, passwordHash, updatedAt: 0 };
      const metadata: SessionMetadata = {
        sessionId, createdAt: 0, lastSeenAt: 0, idleExpiresAt: 1000,
        absoluteExpiresAt: 2000, revokedAt: null,
      };
      const session: Session = {
        ...metadata, realmId, userId, tokenHash: tokenDigest, authorizationVersion: 0,
      };
      const token: SingleUseToken<"password-reset"> = {
        tokenId, realmId, purpose: "password-reset", tokenDigest,
        createdAt: 0, expiresAt: 1000, consumedAt: null, invalidatedAt: null,
      };
      // @ts-expect-error A raw token cannot be stored as a session hash.
      const rawSession: Session = { ...session, tokenHash: rawToken };
      // @ts-expect-error A raw token cannot be stored as a single-use token digest.
      const rawChallenge: SingleUseToken<"password-reset"> = { ...token, tokenDigest: rawToken };
      // @ts-expect-error Token digests cannot stand in for password hashes.
      const wrongCredential: PasswordCredential = { ...credential, passwordHash: tokenDigest };
      // @ts-expect-error Session metadata has no persisted token hash.
      metadata.tokenHash;
      // @ts-expect-error Session and single-use token IDs are distinct.
      const wrongId: SessionId = token.tokenId;
      // @ts-expect-error Token contracts retain their concrete purpose.
      const wrongPurpose: SingleUseToken<"mfa-reset"> = token;
      // @ts-expect-error The user record is read-only.
      user.updatedAt = 1000;

      import type { AuthError, AuthErrorCode, AuthResult } from "@rittick/auth/core";
      declare function authenticate(): AuthResult<User, "authentication_failed" | "rate_limited">;
      const outcome = authenticate();
      if (outcome.ok) {
        const authenticated: User = outcome.value;
        // @ts-expect-error Success has no error payload.
        outcome.error.code;
      } else {
        const code: "authentication_failed" | "rate_limited" = outcome.error.code;
        // @ts-expect-error Failure has no successful value.
        outcome.value.userId;
      }
      const codes: Record<AuthErrorCode, true> = {
        invalid_input: true,
        authentication_failed: true,
        forbidden: true,
        rate_limited: true,
        unavailable: true,
        internal_error: true,
      };
      const done: AuthResult<void> = { ok: true, value: undefined };
      // @ts-expect-error Success cannot carry an error.
      const mixedSuccess: AuthResult<User> = { ok: true, value: user, error: { code: "internal_error" } };
      // @ts-expect-error Failure cannot carry a successful value.
      const mixedFailure: AuthResult<User> = { ok: false, value: user, error: { code: "internal_error" } };
      // @ts-expect-error Expected failure results require a code.
      const missingCode: AuthResult<User> = { ok: false, error: {} };
      // @ts-expect-error Account existence is not a shared failure code.
      const accountMissing: AuthError = { code: "account_not_found" };
      // @ts-expect-error Diagnostics are outside the shared error shape.
      const withCause: AuthError = { code: "internal_error", cause: new Error("synthetic") };
      // @ts-expect-error Operation-specific results reject other failure codes.
      const unexpected: AuthResult<User, "authentication_failed"> = { ok: false, error: { code: "forbidden" } };

      import type { PasswordHasher } from "@rittick/auth/core";
      declare const hasher: PasswordHasher;
      async function checkPasswordContracts(password: string, stored: PasswordCredential) {
        const hashed = await hasher.hash(password);
        if (hashed.ok) {
          const updated: PasswordCredential = { ...stored, passwordHash: hashed.value };
          const verified = await hasher.verify(password, updated.passwordHash);
          if (verified.ok) {
            const matches: boolean = verified.value;
          } else {
            const failure: "unavailable" | "internal_error" = verified.error.code;
          }
        }
        // @ts-expect-error Plaintext cannot stand in for a stored hash.
        await hasher.verify(password, password);
        // @ts-expect-error Token digests cannot stand in for a stored password hash.
        await hasher.verify(password, tokenDigest);
      }
      const mismatch: Awaited<ReturnType<PasswordHasher["verify"]>> = { ok: true, value: false };
      const providerFailure: Awaited<ReturnType<PasswordHasher["verify"]>> = {
        ok: false, error: { code: "internal_error" },
      };
      // @ts-expect-error Hashing cannot return an unbranded plaintext value.
      const plaintextResult: Awaited<ReturnType<PasswordHasher["hash"]>> = { ok: true, value: "synthetic" };
      // @ts-expect-error A provider failure uses the shared operational error codes.
      const wrongFailure: Awaited<ReturnType<PasswordHasher["verify"]>> = { ok: false, error: { code: "authentication_failed" } };

      import type {
        AuthEmailContent, AuthEmailDeliveryAdapter, AuthEmailDeliveryOutcome,
        AuthEmailDeliveryRequest, AuthEmailTemplateAdapter, AuthEmailTemplateRequest,
      } from "@rittick/auth/core";
      interface Templates {
        verification: { code: string };
        securityNotice: { reason: string };
      }
      const renderer: AuthEmailTemplateAdapter<Templates> = {
        async render(request) {
          const text = request.templateId === "verification" ? request.data.code : request.data.reason;
          return { ok: true, value: { subject: "Synthetic message", text } };
        },
      };
      declare const sender: AuthEmailDeliveryAdapter;
      const template: AuthEmailTemplateRequest<Templates> = {
        templateId: "verification", data: { code: "synthetic" },
      };
      async function submitEmail(deduplicationId: string) {
        const rendered = await renderer.render(template);
        if (!rendered.ok) return;
        const content: AuthEmailContent = rendered.value;
        const request: AuthEmailDeliveryRequest = {
          realmId, deduplicationId, to: "account@example.test", content,
        };
        const outcome: AuthEmailDeliveryOutcome = await sender.send(request);
        // @ts-expect-error Submission requires a stable outbox deduplication ID.
        await sender.send({ realmId, to: request.to, content });
        // @ts-expect-error One delivery request has exactly one recipient field.
        await sender.send({ ...request, to: [request.to] });
        // @ts-expect-error Template data is checked against its selected ID.
        await renderer.render({ templateId: "securityNotice", data: { code: "synthetic" } });
        // @ts-expect-error Unknown template IDs are rejected.
        await renderer.render({ templateId: "welcome", data: { code: "synthetic" } });
      }
      // @ts-expect-error Plain-text content is required even when HTML is available.
      const htmlOnly: AuthEmailContent = { subject: "Synthetic message", html: "<p>Example</p>" };
      const uncertainDelivery: AuthEmailDeliveryOutcome = "delivery_uncertain";
      // @ts-expect-error Provider acceptance cannot promise delivery to the recipient.
      const delivered: AuthEmailDeliveryOutcome = "delivered";

      import type { AuthAuditEvent, AuthAuditWriter, AuthEvent, AuthEventHook } from "@rittick/auth/core";
      const eventContext = { realmId, operationId: "auth-operation", occurredAt: 1 };
      const roleAudit: AuthAuditEvent = {
        ...eventContext, type: "role.assigned", actorId: userId, subjectId: userId,
        roleId: "editor", scope: { kind: "organization", organizationId: "test-org" },
        authorizationVersion: 2,
      };
      const rejectedLogin: AuthEvent = { ...eventContext, type: "login.rejected" };
      const observe: AuthEventHook = async (event) => {
        if (event.type === "role.assigned" && event.scope.kind === "organization") {
          const organizationId: string = event.scope.organizationId;
        }
        if (event.type === "login.rejected") {
          // @ts-expect-error Rejected logins carry no account identifier.
          event.userId;
        }
      };
      declare const audit: AuthAuditWriter;
      const staged: Promise<PersistenceResult<void>> = audit.append(roleAudit);
      // @ts-expect-error An observation alone is not an authoritative mutation record.
      audit.append(rejectedLogin);
      // @ts-expect-error A scoped privileged mutation requires the authorization version.
      audit.append({ ...roleAudit, authorizationVersion: undefined });
      // @ts-expect-error Organization-scoped audit requires an organization ID.
      audit.append({ ...roleAudit, scope: { kind: "organization" } });
      // @ts-expect-error An event requires realm and operation correlation.
      observe({ type: "login.rejected", occurredAt: 1 });
      // @ts-expect-error The event contract has no raw credential payload.
      observe({ ...eventContext, type: "login.rejected", password: "synthetic" });
      // @ts-expect-error Replacement records carry identifier kind only.
      audit.append({ ...eventContext, type: "identity.replaced", userId, identifierKind: "email", email: "test@example.test" });
      // @ts-expect-error A hook cannot return an authorization result.
      const decide: AuthEventHook = async () => true;

      import type {
        AuthAtomicCommands, AuthDeliveryIntent, AuthPersistenceAdapter, AuthRepositories,
        AuthTransaction, ChallengeAttempt, IdentityVerification, PersistenceErrorCode,
        PersistenceResult, RoleAssignment, TransactionContext,
      } from "@rittick/auth/core";
      declare const adapter: AuthPersistenceAdapter;
      const context: TransactionContext = { realmId, operationId: "auth-operation" };
      const repositories: AuthRepositories = adapter.repositoriesFor(realmId);
      const found: Promise<PersistenceResult<User | null>> = repositories.findUser(userId);
      const compatible: Promise<PersistenceResult<void>> = adapter.checkCompatibility("v1");
      const challenge: ChallengeAttempt = {
        tokenId, userId, subjectOperationId: "pending-registration",
        purpose: "registration", presentedDigest: tokenDigest,
        identifier: { kind: "email", normalizedValue: "user@example.test" }, now: 1,
      };
      const verification: IdentityVerification = {
        ...challenge, kind: "registration", registrationMode: "both",
      };
      const role: RoleAssignment = {
        actorId: userId, subjectId: userId, roleId: "reader", scope: { kind: "global" },
      };
      const delivery: AuthDeliveryIntent = {
        deduplicationId: "delivery", channel: "email", encryptedPayload: "synthetic", expiresAt: 1,
      };
      const claimed: Promise<PersistenceResult<"verified" | "rejected">> =
        adapter.transaction(context, (transaction: AuthTransaction) => {
          const commands: AuthAtomicCommands = transaction.commands;
          return commands.verifyAndClaimIdentity(verification);
        });
      const assigned: Promise<PersistenceResult<void>> =
        adapter.transaction(context, ({ commands }) => commands.authorizeAndAssignRole(role));
      const rotated: Promise<PersistenceResult<void>> = adapter.transaction(context, ({ commands }) =>
        commands.rotateSession({ userId, sessionId, expectedTokenHash: tokenDigest, replacement: {
          ...metadata, sessionId: newSessionId, tokenHash: replacementDigest, authorizationVersion: 0,
        }, now: 0 }),
      );
      declare const newSessionId: SessionId;
      declare const replacementDigest: TokenDigest;
      const uncertainty: PersistenceErrorCode = "commit_uncertain";
      const uncertain: PersistenceResult<void> = { ok: false, error: { code: uncertainty } };
      // @ts-expect-error Repositories require a branded realm.
      adapter.repositoriesFor(userId);
      // @ts-expect-error Transactions require a stable operation identifier.
      adapter.transaction({ realmId }, ({ commands }) => commands.consumeChallenge(challenge));
      // @ts-expect-error OTP plaintext cannot stand in for the digest.
      const rawAttempt: ChallengeAttempt = { ...challenge, presentedDigest: rawToken };
      // @ts-expect-error Persistence failures cannot be returned as successful outcomes.
      const invalidCommit: PersistenceResult<void> = { ok: true, value: undefined, error: { code: "commit_uncertain" } };
      adapter.transaction(context, async ({ commands, repositories }) => {
        // @ts-expect-error A transaction repository has no caller-provided realm argument.
        await repositories.findUser(realmId, userId);
        // @ts-expect-error Revocation requires the expected token hash.
        await commands.revokeSession({ userId, sessionId, now: 0 });
        // @ts-expect-error Tenant role assignments require the organization ID.
        await commands.authorizeAndAssignRole({ actorId: userId, subjectId: userId, roleId: "owner", scope: { kind: "organization" } });
        return commands.enqueueDelivery(delivery);
      });
      `,
      ...privatePaths.map((path) => `// @ts-expect-error Private path\nimport "${path}";`),
    ].join("\n"),
  );
  for (const module of ["NodeNext", "ESNext"]) {
    runNode(
      [
        require.resolve("typescript/lib/tsc.js"),
        "--target",
        "ES2022",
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

  for (const { name, source, expectedModules } of [
    ...["core", "frontend"].map((entry) => ({
      name: entry,
      source: `import * as auth from "@rittick/auth/${entry}"; export { auth };`,
      expectedModules: modulesByEntry[entry]
        .filter((name) => !["email", "events", "identity", "persistence"].includes(name))
        .map((name) => `${entry}/${name}`),
    })),
    {
      name: "core-authorization-only",
      source: 'export { createAuthorizationPolicy } from "@rittick/auth/core";',
      expectedModules: ["core/authorization-policy"],
    },
    {
      name: "core-config-only",
      source: 'export { parseAuthConfig } from "@rittick/auth/core";',
      expectedModules: ["core/config"],
    },
    {
      name: "core-email-only",
      source: 'export { normalizeEmailIdentity } from "@rittick/auth/core";',
      expectedModules: ["core/normalize-email", "core/validation"],
    },
    {
      name: "core-recovery-only",
      source: 'export { evaluateRecoveryPolicy } from "@rittick/auth/core";',
      expectedModules: ["core/recovery-policy"],
    },
    {
      name: "core-passwordless-otp-only",
      source: 'export { resolvePasswordlessOtpLoginTarget } from "@rittick/auth/core";',
      expectedModules: ["core/passwordless-otp-policy"],
    },
  ]) {
    const input = join(scratch, `${name}.mjs`);
    writeFileSync(input, source);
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
    const bundledModules = Object.keys(chunk.modules)
      .filter((id) => id !== "\0rolldown/runtime.js")
      .map((id) => relative(scratch, id).replaceAll("\\", "/"))
      .sort();
    const isPhoneDependency = (id) => id.startsWith("node_modules/libphonenumber-js/");
    assert.equal(bundledModules.some(isPhoneDependency), name === "core");
    assert.deepEqual(
      bundledModules.filter((id) => !isPhoneDependency(id)),
      [
        `${name}.mjs`,
        ...expectedModules.map((module) => `node_modules/@rittick/auth/dist/${module}.js`),
      ].sort(),
      `Unexpected modules in the ${name} browser bundle`,
    );
  }
  console.log(`Packed auth ESM, TypeScript and browser bundle checks passed on ${process.version}`);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
