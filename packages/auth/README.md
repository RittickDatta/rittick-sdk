# @rittick/auth

This private npm workspace establishes the source boundaries for the independently versioned authentication package.

- `src/core` holds portable authentication contracts and policies. It must stay independent of React, Express, Node-only APIs and database clients.
- `src/backend` provides Express 5 integration and will coordinate application-owned persistence. It may depend on core.
- `src/frontend` will integrate with React 19 and compose `@rittick/ui`. It may depend on core and must stay independent of backend code.

The private package provides ESM entry points at `@rittick/auth/core`,
`@rittick/auth/backend`, and `@rittick/auth/frontend`, each with TypeScript
declarations. Core exports the type-only `AccountIdentity`, `AccountStatus`,
`AuthRealmId` and `UserId` models. The ID brands distinguish realm and user IDs
at compile time. ID generation, validation and lifecycle enforcement belong
to the workflows that use these types.

The core subpath also exports the `User`, `PasswordCredential`, `Session`,
`SessionMetadata` and `SingleUseToken` record contracts. Timestamps use Unix
epoch milliseconds. Raw tokens, token digests and password hashes have distinct
compile-time types. Device responses require an explicit field projection to
exclude sensitive session fields at runtime.
Integration peers and database adapter subpaths arrive with their implementations.
See [ADR-001](../../docs/adr/ADR-001-package-architecture.md).

Run `npm run build --workspace=@rittick/auth` to build the package,
`npm test -- --project auth` to run its Node tests, and
`npm run check:auth-package` to verify a clean installation of the local tarball.

Import the framework-independent API from `@rittick/auth/core`. The table
lists its runtime exports. Core also provides TypeScript declarations for
configuration, identity and credential records, operation results, session
timing, persistence, password hashing, email delivery, and audit events.

| Purpose                  | Runtime exports                                                                                                  |
| ------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Configuration            | `parseAuthConfig`                                                                                                |
| Registration policy      | `meetsRegistrationVerificationRequirement`                                                                       |
| Input schemas            | `emailInputSchema`, `phoneInputSchema`, `passwordInputSchema`, `otpInputSchema`, `registrationIdentifiersSchema` |
| Session timing           | `calculateSessionDeadlines`, `calculateSessionRenewal`, `isSessionTimeValid`                                     |
| Opaque tokens and expiry | `generateOpaqueToken`, `hashOpaqueToken`, `calculateTokenExpiry`, `isTokenExpired`                               |

The core also exports `normalizeEmailIdentity` and `normalizePhoneIdentity`
for contact normalization.

Core can be installed without React, Express, or a database driver. Consumers
use the public ESM subpath. Internal modules and the package root are private.

## Express integration

Install Express 5 in the host application with `npm install express@5`.
TypeScript consumers also need `npm install --save-dev @types/express@5`.
Mount a fresh router at the application's chosen path.

```js
import express from "express";
import { createAuthRouter } from "@rittick/auth/backend";

const app = express();
app.use("/auth", createAuthRouter());
```

The router starts with an empty middleware stack and passes requests through
to the host application. Authentication endpoints arrive with the backend
workflow stories.

Use `createAuthBackend` to compose a router with validated configuration and
application-owned adapters before accepting traffic. Supply implementations of
the core `AuthPersistenceAdapter` and `PasswordHasher` contracts.

```js
import { createAuthBackend } from "@rittick/auth/backend";

const backend = await createAuthBackend({
  env: process.env,
  expectedSchemaVersion: schemaVersion,
  dependencies: { persistence, passwordHasher },
});
app.use("/auth", backend.router);
```

Use the schema version required by your persistence adapter. Startup rejects
if configuration is invalid, a required adapter is missing, or storage
compatibility cannot be confirmed. The host runs any required migrations
before startup. Each backend has an independent router and configuration.

## Pending registration

Call `registerAccount(backend, context, input)` from a server handler.
Supply a trusted `realmId`, a server-generated `operationId` stable across
retries, and an `authorize` callback that enforces origin, distributed rate
limits, and the configured CAPTCHA policy before returning `"allow"`.
The callback receives normalized contacts. Pass a trusted `phoneRegion`
when accepting national-format phone numbers.

The input contains `email` and/or `phone` according to registration mode,
and a `password`. The adapter must implement the
`createPendingRegistration` atomic command. It persists a pending account,
unverified claims with a 24-hour deadline, and the password hash. Keep the
same public acknowledgement for an already-owned identifier. The backend
router remains available for mounting, and the host wires its own handler
to the service.

## Configuration

Call `parseAuthConfig` from `@rittick/auth/core` to validate policy values
supplied in code. On the server, call `parseAuthEnvironment(process.env)` from
`@rittick/auth/backend` before starting the application. The parser reads the
supplied object and throws on invalid configuration. It does not load files or
mutate the environment.

| Variable                      | Accepted values                                                                                                                                            |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `AUTH_REGISTRATION_MODE`      | Required. `email-only`, `phone-only`, `either`, or `both`.                                                                                                 |
| `AUTH_TRUSTED_ORIGINS`        | Required. Comma-separated exact URL origins in canonical form, such as `https://app.example.test`. Use HTTPS origins in the supported deployment topology. |
| `AUTH_TRANSPORT`              | Defaults to `https`. Explicit `localhost-http` requires `NODE_ENV=development` and HTTP origins with hostname `localhost`.                                 |
| `AUTH_COOKIE_SAME_SITE`       | `Lax` (default) or `Strict`.                                                                                                                               |
| `AUTH_IDLE_TIMEOUT_MS`        | Positive decimal milliseconds, default 12 hours.                                                                                                           |
| `AUTH_ABSOLUTE_TIMEOUT_MS`    | Positive decimal milliseconds, default 7 days. Must be at least the idle timeout.                                                                          |
| `AUTH_REMEMBER_ME_TIMEOUT_MS` | Omit to disable remember-me. To enable it, specify positive decimal milliseconds between the absolute timeout and 30 days, inclusive.                      |

HTTPS configuration supplies a Secure, HttpOnly `__Host-rittick.sid` cookie
with path `/`. Localhost development supplies the non-prefixed `rittick.sid`
cookie. See the supported deployment topologies in
[ADR-003](../../docs/adr/ADR-003-session-security.md).

## OTP challenge primitives

Use `issueOtpChallenge(binding, digestKey, now)` in a trusted server workflow.
Pass a versioned HMAC-SHA-256 Web Crypto key of at least 256 bits with sign and
verify usage. Generate key material securely, keep it outside the challenge
database and use a new ID for each rotated key. Keep retired key versions
available while their challenges can still be verified.

The returned six-digit `code` goes to delivery. Persist the `challenge`
snapshot with its bound context. It contains the digest, key ID, timestamps and
attempt state. Pass the trusted expected context, persisted snapshot and key
selected by its stored ID to `validateOtpChallenge`. Pass Unix milliseconds
for `now`. Validation rejects expired, consumed, invalidated and exhausted
snapshots. The workflow must atomically record failed attempts or consume the
validated challenge, and must invalidate the previous challenge on resend.
See [ADR-004](../../docs/adr/ADR-004-persistence-adapters.md) and
[ADR-006](../../docs/adr/ADR-006-otp-registration-recovery.md).

## Contact identity

`normalizeEmailIdentity` accepts an email string and preserves the spelling
and case of its local part, including dots and tags. Its comparison value uses
the lowercase IDNA ASCII domain. `normalizePhoneIdentity` derives the E.164
comparison value and requires an explicit dialing region such as `"GB"` for
national input. Both return a trimmed display value or a generic
`invalid_input` result. Phone structural checks use pinned
`libphonenumber-js` numbering-plan metadata.

`ContactIdentity` associates normalized data with an auth realm, user and
verification state. Use `unverified` with a null timestamp until the workflow
commits verification. Use `verified` with the commit's Unix millisecond
timestamp. The workflow must enforce realm-local uniqueness and ownership
atomically before granting access. See [ADR-002](../../docs/adr/ADR-002-user-identity.md).

## Registration policy

Call `meetsRegistrationVerificationRequirement(mode, { email, phone })`
with boolean verification flags derived from trusted state for the pending
registration. A missing or unverified contact has a false flag.

| Mode         | Required verification          |
| ------------ | ------------------------------ |
| `email-only` | Email                          |
| `phone-only` | Phone                          |
| `either`     | At least one of email or phone |
| `both`       | Email and phone                |

Before activation, the workflow checks that the pending registration is
still valid and enforces identifier ownership and uniqueness atomically.
An unverified secondary contact grants no login or recovery privileges.

## Session policy utilities

Pass the result of `parseAuthConfig` and the current Unix millisecond time to
`calculateSessionDeadlines`. An explicit remember-me request requires
an enabled remember-me duration. `isSessionTimeValid` checks a session
snapshot against the same clock and rejects revocation or expiration.
It checks time and revocation only. Backend workflows still enforce identity
and current authorization.

`calculateSessionRenewal` returns a later idle deadline bounded by the
existing absolute deadline, or `null` when the snapshot is ineligible or
the idle deadline would stay the same or move earlier. Throttle renewal writes
and recheck the currently stored session within the persistence operation.

## Shared input schemas

Import `emailInputSchema`, `phoneInputSchema`, `passwordInputSchema`,
`otpInputSchema` and `registrationIdentifiersSchema` from `@rittick/auth/core`.
Each schema's `parse` method accepts unknown input. Check `result.ok` to read
the parsed value or handle the generic `invalid_input` error.

Email and phone schemas trim surrounding whitespace and screen the basic
shape before the identity workflow performs canonicalization and verification.
The password schema accepts nonempty strings verbatim. The OTP schema accepts
six ASCII digits as a string, including leading zeros. The registration
schema takes a `RegistrationMode`, checks that the required email or phone
fields are present, and returns only the validated identifier fields. Workflow
code applies password policy, ownership checks and OTP verification.

## Operation results

`@rittick/auth/core` exports `AuthResult<Value, Code>` for expected
authentication outcomes. Check `result.ok` to read the successful
`result.value` or the failure's `result.error.code`. The second type parameter
can restrict an operation to the `AuthErrorCode` values it can return.
Use `authentication_failed` for public account-dependent denials. At an
endpoint, select the response fields and wording explicitly so diagnostics,
identifiers and secret values stay out of responses. The startup configuration
parsers continue to throw on invalid configuration.

## Persistence adapters

`AuthPersistenceAdapter` from `@rittick/auth/core` defines the contract for
application-owned storage. Check schema and deployment compatibility at startup.
Use realm-scoped repositories for reads and transaction-bound commands for
security-critical writes. A transaction receives a stable operation ID,
reports success after durable commit, and returns a typed failure when the
adapter cannot confirm the commit. Keep provider calls outside transaction
callbacks and stage encrypted delivery intent through the outbox command.
See [ADR-004](../../docs/adr/ADR-004-persistence-adapters.md) for the guarantees
concrete adapters must demonstrate.

## Authentication events and audit

Import `AuthEvent` and `AuthEventHook` from `@rittick/auth/core` for
post-outcome observations. Use the event's `type` to narrow its payload.
Pass only the documented fields. Build each event explicitly so structural
typing cannot accidentally carry extra values such as cookies, passwords,
contact identifiers or provider diagnostics into a hook or audit record.

Use `AuthAuditEvent` and `AuthAuditWriter` inside persistence implementations.
Bind the writer to the active transaction, realm and operation. Propagate a
failed append so the adapter rolls back the mutation and any associated
authorization-version change. Publish observations of committed changes only
after commit. These exports are TypeScript contracts for workflows and adapters
to implement.

## Password hashing

Server-side providers implement the core `PasswordHasher` interface. Pass
the password as supplied. Persist only the successful `hash` result as
`PasswordCredential.passwordHash`. With `verify`, a successful result contains
`true` for a match or `false` for a mismatch. Treat a failed result as an
operational error and fail closed. Keep passwords, stored hashes and provider
diagnostics out of logs and public responses.

For the SDK provider, install `@node-rs/argon2@2.2.2` in the host application and
pass `createArgon2idPasswordHasher()` from `@rittick/auth/backend` as the
`passwordHasher` dependency. The optional native peer is loaded on first use.
If it cannot load, the hasher returns `unavailable`.

The hasher issues Argon2id v19 PHC strings with a 16-byte random salt and
32-byte tag. Its fixed profile uses 19 MiB, two iterations and one lane,
following an [OWASP password storage profile](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html).
Verification accepts this issued profile. If you have stored hashes from
another profile, use the provider that owns those credentials during migration.

## Password login

Call `verifyPasswordLogin(backend, context, input)` from a trusted server
handler with exactly one `email` or `phone` and the submitted `password`.
Supply a trusted `realmId`, an optional dialing `phoneRegion`, and an
`authorize` callback that applies pre-authentication origin, CSRF, shared
rate limits and the configured CAPTCHA policy. The persistence adapter
implements `findPasswordLogin` on the selected realm's repositories.

Generate `dummyPasswordHash` once with the same hasher and cost profile as
the stored credentials, using an unrelated random password. Absent and
ineligible accounts go through dummy verification. Use consistent public
responses for account-dependent failures and keep lookup and provider
details server-side. See the [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html).

Success returns the realm and user identifiers for the next server-side
authentication step. Complete any required MFA and check current account,
identifier and credential state before issuing a session.

## Authenticated session creation

Call `createAuthenticatedSession(backend, context)` from trusted server
code after all required authentication factors. The context includes a
trusted `realmId`, server-generated `operationId` and `authorize(transaction)`
callback. Revalidate the authentication evidence and current authorization
version in that transaction. Keep external side effects outside the callback.
Set `rememberMe` only when permitted by the backend's session policy.

The adapter must preserve current authentication and authorization state
through commit and reject replays that propose a different session or
digest. Only the digest is stored. The successful result carries the raw
bearer for server-side cookie handling and separate safe metadata. Keep
the bearer out of logs and response bodies. See the
[OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html).

## Session cookies

Pass the backend's parsed configuration to `setSessionCookie(response,
backend.config, session)` after successful session creation. The helper
returns whether it wrote the cookie. Ordinary sessions use a browser-session
cookie. Remember-me issuance sets an expiry bounded by the session's
absolute deadline. Production uses Secure, HttpOnly, host-only cookies with
root path and the configured SameSite policy.

Behind TLS termination, configure only explicitly trusted Express proxy
hops so `request.secure` reflects the public connection. In explicit
localhost development mode, the helper requires a loopback HTTP connection
to the hostname `localhost`.

`readSessionCookie(request, backend.config)` returns a canonical bearer or
`undefined`. Use server-side session validation before granting access.
`clearSessionCookie(response, backend.config)` expires the browser cookie.
Use the session revocation workflow to invalidate a server-side session.
See [MDN's Set-Cookie reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie).

## Opaque bearer tokens

`generateOpaqueToken()` returns a bearer secret as 64 lowercase hexadecimal
characters. Keep the secret out of persistence and logs. Use
`hashOpaqueToken(token)` to derive the SHA-256 digest of its UTF-8 text for
storage or lookup. The async function rejects malformed input and propagates
Web Crypto failures. Reserve it for randomly generated opaque bearer tokens.
OTP storage requires a keyed digest under [ADR-006](../../docs/adr/ADR-006-otp-registration-recovery.md).

`calculateTokenExpiry(issuedAt, lifetimeMs)` returns an absolute Unix
millisecond deadline and rejects invalid or overflowing inputs.
`isTokenExpired(expiresAt, now)` treats the exact deadline and invalid
timestamps as expired. Supply server time when enforcing an auth policy.

## Passwordless OTP login policy

Call `resolvePasswordlessOtpLoginTarget` from `@rittick/auth/core` with a
server-owned policy and the account's attached contact records. Pass
`{ enabled: true }` to opt in. Use `null` for an absent account or a contact
confirmed absent by the account lookup.

An active account with an attached, verified email resolves to email.
An attached unverified email blocks SMS even when the phone is verified.
A verified phone resolves to SMS only when email absence is confirmed.
The selected contact must belong to the account and realm. The result
contains the channel and canonical destination, or `null` when no login
target is eligible.

Keep the result internal and return generic responses from public login
endpoints. The workflow must recheck eligibility before accepting an OTP,
apply abuse controls, and enforce the same required MFA as password login
before creating a session. See [ADR-006](../../docs/adr/ADR-006-otp-registration-recovery.md).

## Recovery policies

Supply a server-owned `RecoveryPolicy` to `evaluateRecoveryPolicy` from
`@rittick/auth/core`. Configure ordered paths separately for `password-reset`
and `lost-factor-reset`. An omitted operation disables automated recovery
for that operation. Configure distinct factors in each path. Password reset
allows an explicitly approved recovery code by itself. Lost-factor reset
requires at least two factors, including TOTP or a recovery code.

Select the path server-side when creating a recovery attempt and keep its
policy version fixed for that attempt. If a path changes, assign a new ID
and either keep the old version until outstanding attempts expire or deny
those attempts. Pass verified evidence in completion order. Each proof
binds the attempt, operation, path, realm and user. Email and phone proofs
also carry the account's verified contact record.

A pending decision identifies the next required factor for server-side
orchestration. Keep policy decisions internal and use generic public
responses. A satisfied decision covers the supplied snapshot. The recovery
workflow still verifies factor freshness, consumes single-use evidence and
finalizes mutations atomically with session revocation and required audit.

## Protect Express routes

Mount `requireAuthenticatedSession(backend, { resolveRealm, readAuthorizationVersion })`
before a protected route handler. Resolve the realm from trusted application
configuration or routing. Use the supplied transaction and user ID to read
the current authorization version from the same database snapshot. Return
`null` when there is no current version and throw when the read fails.

The handler receives an `AuthenticatedSession` in `res.locals.authSession`.
It contains the realm, account ID, authorization version and session
metadata. The middleware sends an empty 401 for rejected sessions and an
empty 503 for unavailable dependencies. It clears rejected canonical session
cookies and keeps cookies on dependency failures so clients can retry.
Use `retrieveAuthenticatedSession` for server-side callers with a bearer
obtained through their own trusted request handling.

Apply route authorization after authentication. Protect unsafe browser
requests with trusted-origin and session-bound CSRF checks. Recheck current
authority inside transactions that perform security-critical writes. Session
retrieval leaves the stored idle and absolute deadlines unchanged.

## Logout and session revocation

Mount `createLogoutHandler(backend, options)` on a POST route for current
logout. Pass `"all"` as the third argument for account-wide logout. Supply
the same realm and authorization-version callbacks used for authentication,
plus `authorizeRequest(request, session)`. That callback must validate the
trusted Origin and session-bound CSRF proof and return `true` only on
success. It runs inside the persistence transaction and must avoid external
side effects.

The handler clears the configured session cookie after a durable commit and
returns 204. It returns 401 for an unusable actor session, 403 for a rejected
request guard, and 503 for failed or unresolved persistence. On an uncertain
commit, use the adapter's operation record to reconcile the outcome. A retry
after a successful commit can receive 401 because the actor is already
revoked.

For a device-management route, call `revokeAuthenticatedSessions` with
`{ kind: "device", sessionId }`, the actor bearer, and a server-generated
operation ID. The persistence adapter must provide `findOwnedSession`
for this option. The service checks ownership in the transaction and leaves
response and cookie handling to the caller. If the selected device is the
current session, clear its cookie after success.

## CSRF protection for browser routes

Configure exact public frontend origins in `AUTH_TRUSTED_ORIGINS`. Denials
from CSRF guards return an empty 403. Use `hasTrustedOrigin(request, config)`
in registration or similar admission callbacks alongside the required
abuse controls.

- Mount `createPreAuthCsrfTokenHandler(config)` on a bootstrap POST. The
  client reads `csrfToken` from the JSON response and sends it as
  `X-Rittick-CSRF` on the login POST. Mount `requirePreAuthCsrf(config)` before
  credentials are processed. After session establishment, call
  `clearPreAuthCsrfCookie(response, config)` before sending the response.
  A new bootstrap replaces the pre-login cookie. Each proof expires after
  ten minutes.
- Mount `createSessionCsrfTokenHandler(config)` on a POST after
  `requireAuthenticatedSession`. The client uses the returned `csrfToken`
  in the same header. Mount `requireSessionCsrf(config)` after authentication
  on protected mutation routes. Bootstrap again after session rotation.
- For `createLogoutHandler`, set `authorizeRequest` to
  `(request, session) => validateSessionCsrf(request, config, session)`.
  Logout validates the proof against the same current session it revokes.

For a same-site frontend hosted on another origin, use credentialed fetch
and configure the API's CORS policy for the exact frontend origins. Allow
the CSRF header on preflight. Keep proof values and cookies out of logs.
Capture route and outcome metadata when auditing denied requests.

## CAPTCHA policy

Call `parseCaptchaPolicy` with server-owned mode overrides. Registration
defaults to `always`. Login, OTP issuance and recovery default to
`risk-based`. Pass the resulting mode, the operation's rate-limit state
and any trusted risk decision to `evaluateCaptchaPolicy`.

On `challenge`, the backend must require a token and a verified result from
its `CaptchaProvider` before carrying out the protected operation. Configure
the expected action and allowed hostnames on the server. Keep tokens and
provider credentials out of logs. See [ADR-007](../../docs/adr/ADR-007-captcha-abuse-protection.md).

## Email adapters

Implement `AuthEmailTemplateAdapter<Templates>` with a map from template IDs
to their data types. Return an email subject and plain text, with optional HTML.
Escape interpolated values for their output context and keep template inputs
and rendered secrets out of operational records.

An outbox worker calls `AuthEmailDeliveryAdapter.send` after commit and after
checking the intent's expiry and the state of any associated challenge. Supply
one recipient, the realm, and the original deduplication ID on each attempt.
Use that identity
for provider idempotency when supported. `accepted` means the provider
acknowledged the request. Use `delivery_uncertain` when it may have accepted
without acknowledging. The worker owns retry policy and expiry. Keep delivery
outcomes and provider diagnostics internal.
