import { expect, it, vi } from "vitest";
import {
  createAuthBackend,
  verifyPasswordLogin,
  type PasswordLoginContext,
} from "../src/backend/index.js";
import type {
  AuthRealmId,
  AuthRepositories,
  PasswordHash,
  PasswordHasher,
  PasswordLoginRecord,
  UserId,
} from "../src/core/index.js";

const realmId = "realm" as AuthRealmId;
const otherRealm = "other" as AuthRealmId;
const userId = "user" as UserId;
const anotherUser = "another" as UserId;
const passwordHash = "credential-hash" as PasswordHash;
const dummyPasswordHash = "dummy-hash" as PasswordHash;
const input = { email: " Account@EXAMPLE.TEST ", password: " synthetic password " };
const denied = { ok: false, error: { code: "authentication_failed" } };
const unavailable = { ok: false, error: { code: "unavailable" } };

const record = {
  account: { realmId, userId, status: "active" },
  identity: {
    realmId,
    userId,
    kind: "email",
    normalizedValue: "Account@example.test",
    displayValue: "Account@EXAMPLE.TEST",
    verification: { status: "verified", verifiedAt: 1 },
  },
  credential: { realmId, userId, passwordHash, updatedAt: 1 },
} as const satisfies PasswordLoginRecord;

async function setup() {
  const find = vi
    .fn<NonNullable<AuthRepositories["findPasswordLogin"]>>()
    .mockResolvedValue({ ok: true, value: record });
  const repositories: AuthRepositories = {
    findPasswordLogin: find,
    findUser: vi.fn(),
    findPasswordCredential: vi.fn(),
    findSessionByTokenHash: vi.fn(),
  };
  const repositoriesFor = vi.fn(() => repositories);
  const transaction = vi.fn();
  const verify = vi.fn<PasswordHasher["verify"]>().mockResolvedValue({ ok: true, value: true });
  const authorize = vi.fn<PasswordLoginContext["authorize"]>().mockResolvedValue("allow");
  const backend = await createAuthBackend({
    env: { AUTH_REGISTRATION_MODE: "email-only", AUTH_TRUSTED_ORIGINS: "https://example.test" },
    expectedSchemaVersion: "1",
    dependencies: {
      persistence: {
        checkCompatibility: async () => ({ ok: true, value: undefined }),
        repositoriesFor,
        transaction,
      },
      passwordHasher: { hash: vi.fn(), verify },
    },
  });
  return {
    backend,
    context: { realmId, authorize, dummyPasswordHash },
    authorize,
    find,
    repositories,
    repositoriesFor,
    transaction,
    verify,
  };
}

it("verifies a normalized email against its realm-scoped current credential", async () => {
  const login = await setup();
  await expect(verifyPasswordLogin(login.backend, login.context, input)).resolves.toEqual({
    ok: true,
    value: { realmId, userId },
  });
  expect(login.authorize).toHaveBeenCalledExactlyOnceWith({
    kind: "email",
    normalizedValue: "Account@example.test",
    displayValue: "Account@EXAMPLE.TEST",
  });
  expect(login.repositoriesFor).toHaveBeenCalledExactlyOnceWith(realmId);
  expect(login.find).toHaveBeenCalledExactlyOnceWith({
    kind: "email",
    normalizedValue: "Account@example.test",
  });
  expect(login.verify).toHaveBeenCalledExactlyOnceWith(input.password, passwordHash);
  expect(login.transaction).not.toHaveBeenCalled();
});

it("accepts a verified phone using trusted region, independently of enrollment mode", async () => {
  const login = await setup();
  login.find.mockResolvedValueOnce({
    ok: true,
    value: {
      ...record,
      identity: { ...record.identity, kind: "phone", normalizedValue: "+14155552671" },
    },
  });
  const result = await verifyPasswordLogin(
    login.backend,
    { ...login.context, phoneRegion: "US" },
    { phone: "415 555 2671", password: input.password },
  );
  expect(result).toEqual({ ok: true, value: { realmId, userId } });
  expect(login.find).toHaveBeenCalledExactlyOnceWith({
    kind: "phone",
    normalizedValue: "+14155552671",
  });
});

it.each([
  null,
  [],
  {},
  { ...input, phone: "+14155552671" },
  { ...input, email: "bad" },
  { ...input, password: "" },
])("rejects malformed or ambiguous input before admission (%j)", async (body) => {
  const login = await setup();
  await expect(verifyPasswordLogin(login.backend, login.context, body)).resolves.toEqual({
    ok: false,
    error: { code: "invalid_input" },
  });
  expect(login.authorize).not.toHaveBeenCalled();
  expect(login.repositoriesFor).not.toHaveBeenCalled();
});

it("rejects admission denial before access to storage or the hasher", async () => {
  const login = await setup();
  login.authorize.mockResolvedValueOnce("deny");
  await expect(verifyPasswordLogin(login.backend, login.context, input)).resolves.toEqual(denied);
  expect(login.repositoriesFor).not.toHaveBeenCalled();
  expect(login.verify).not.toHaveBeenCalled();
});

const ineligibleRecords: (PasswordLoginRecord | null)[] = [
  null,
  { ...record, credential: null },
  { ...record, account: { ...record.account, realmId: otherRealm } },
  { ...record, identity: { ...record.identity, realmId: otherRealm } },
  { ...record, credential: { ...record.credential, realmId: otherRealm } },
  { ...record, identity: { ...record.identity, userId: anotherUser } },
  { ...record, credential: { ...record.credential, userId: anotherUser } },
  { ...record, identity: { ...record.identity, kind: "phone" } },
  { ...record, identity: { ...record.identity, normalizedValue: "Other@example.test" } },
  {
    ...record,
    identity: { ...record.identity, verification: { status: "unverified", verifiedAt: null } },
  },
  { ...record, credential: { ...record.credential, passwordHash: dummyPasswordHash } },
  ...(["pending", "restricted", "disabled", "deletion_pending", "deleted"] as const).map(
    (status) => ({
      ...record,
      account: { ...record.account, status },
    }),
  ),
];

it.each(ineligibleRecords)(
  "uses the dummy hash and denies an ineligible lookup (%#)",
  async (value) => {
    const login = await setup();
    login.find.mockResolvedValueOnce({ ok: true, value });
    await expect(verifyPasswordLogin(login.backend, login.context, input)).resolves.toEqual(denied);
    expect(login.verify).toHaveBeenCalledExactlyOnceWith(input.password, dummyPasswordHash);
  },
);

it("returns the same denial for a mismatched password and a malformed stored hash", async () => {
  const login = await setup();
  login.verify
    .mockResolvedValueOnce({ ok: true, value: false })
    .mockResolvedValueOnce({ ok: false, error: { code: "internal_error" } });
  await expect(verifyPasswordLogin(login.backend, login.context, input)).resolves.toEqual(denied);
  await expect(verifyPasswordLogin(login.backend, login.context, input)).resolves.toEqual(denied);
  expect(login.verify.mock.calls).toEqual([
    [input.password, passwordHash],
    [input.password, passwordHash],
    [input.password, dummyPasswordHash],
  ]);
});

it("fails closed for missing lookup, persistence errors, and provider outages", async () => {
  const login = await setup();
  const attempt = () => verifyPasswordLogin(login.backend, login.context, input);
  login.find.mockResolvedValueOnce({ ok: false, error: { code: "unavailable" } });
  await expect(attempt()).resolves.toEqual(unavailable);
  login.verify.mockResolvedValue({ ok: false, error: { code: "unavailable" } });
  await expect(attempt()).resolves.toEqual(unavailable);
  login.authorize.mockRejectedValueOnce(new Error("sensitive upstream details"));
  await expect(attempt()).resolves.toEqual(unavailable);
  delete login.repositories.findPasswordLogin;
  await expect(attempt()).resolves.toEqual(unavailable);
  await expect(
    verifyPasswordLogin(
      login.backend,
      { ...login.context, dummyPasswordHash: "" as PasswordHash },
      input,
    ),
  ).resolves.toEqual(unavailable);
});
