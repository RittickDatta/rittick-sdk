# Rittick SDK architecture

## Architecture governance

The accepted architectural decisions are maintained in
`docs/adr/`.

ADR-001 through ADR-011 govern package boundaries,
runtime compatibility, security, testing, publishing,
theming, and story execution.

The original 195-story roadmap remains unchanged.

### Codex development workflow

From UI-005 onward, authorized stories are
implemented using Codex.

ADR-011 Amendment 001 governs the revised
story execution workflow.

Each story is requested using its original
bare story ID and delivered through one
pull request containing implementation,
tests and applicable documentation.

The project owner retains review and merge
authority.

The original 195-story roadmap and all
technical architecture decisions remain
unchanged.

## Implemented architecture

### Authentication workspace foundation — AUTH-001

`packages/auth` is a private ESM npm workspace with an independent version
and the same Node.js 22.x and 24.x baseline as the repository. Its source
layout reserves separate core, backend and frontend modules under ADR-001.
The workspace check verifies registration and the layer entry files.

Core will remain framework-independent. Backend and frontend may depend on
core and must remain independent of each other. The frontend may compose
`@rittick/ui`, which remains independent of auth.

### Authentication build and subpaths — AUTH-002

The private auth package uses the shared strict TypeScript settings and
emits NodeNext ESM, declarations and source maps to `dist`. Only
`@rittick/auth/core`, `@rittick/auth/backend` and `@rittick/auth/frontend`
are public. The packed-artifact checks exercise native ESM, TypeScript
NodeNext and bundler resolution, browser-oriented builds and dependency isolation.
Vitest runs auth in a separate Node project. Authentication behavior, optional
peers and adapter subpaths are planned for their respective stories.

### Authentication domain model — AUTH-003

Core provides a type-only `AccountIdentity` with read-only realm, user and
account status fields. Brand types distinguish the application realm from
the stable opaque user ID. `AccountStatus` expresses the six ADR-002 lifecycle
states independently of contact verification. Brands are compile-time types.
Identity validation and account transitions belong to the workflows that own
them.

### Authentication record contracts — AUTH-004

The existing core subpath exposes read-only `User`, `PasswordCredential`,
`Session`, `SessionMetadata` and `SingleUseToken` declarations. User records
reuse the account identity from AUTH-003. Credentials, sessions and tokens
have separate realm-scoped records. Session fields cover idle and absolute
expiration, revocation and authorization versioning under ADR-003. Device APIs
must explicitly project metadata from the session record before serialization.
Raw tokens, persisted token digests and password hashes have distinct
compile-time brands. Timestamps use Unix epoch milliseconds. Issuance,
validation, digest derivation, subject binding and persistence operations
belong to their respective follow-on stories.

### Authentication configuration — AUTH-005

Core validates registration mode and session duration policy under ADR-002 and
ADR-003. Backend parses an explicitly supplied environment into the core policy,
an exact origin allowlist and host-only cookie settings. HTTPS is the default.
HTTP requires explicit localhost development mode. The parsers reject invalid
configuration with field-level messages that omit supplied values. Backend
dependency injection, request-time enforcement and provider configuration
belong to their respective implementation stories.

### Authentication errors and results — AUTH-006

Core exports type-only `AuthErrorCode`, `AuthError` and `AuthResult` contracts.
The `ok` discriminant identifies the successful value or the machine-readable
failure. Each workflow can narrow the set of failure codes it returns. Public
authentication denials that depend on account state share the
`authentication_failed` code under ADR-002 and ADR-006. Diagnostics stay
outside these contracts. Endpoint response shaping, timing and transport
status mapping belong to backend workflows.

### Authentication persistence contracts — AUTH-007

Core exports storage-neutral persistence and transaction interfaces under
ADR-004. Reads are scoped to an authentication realm. The transaction callback
uses realm-bound repositories and explicit atomic commands for identifier
verification, challenge consumption, sessions, role assignment and outbox
staging. A stable operation ID supports reconciliation of uncertain commits.
The contract requires durable commit before success, rollback on failed work,
and compatibility checks before accepting traffic. Concrete adapters enforce
these guarantees and supply database-specific concurrency and failure evidence.

### Password hashing contracts — AUTH-008

Core exports a type-only `PasswordHasher` interface for server-side
providers. Hashing produces the branded `PasswordHash` used by
`PasswordCredential`. Verification distinguishes a match or mismatch from
provider errors with `AuthResult`. Under ADR-001, the core contract imports
no platform or hashing implementation. The backend provides Argon2id via
the core contract.

### Argon2id password hashing — AUTH-019

`createArgon2idPasswordHasher` implements `PasswordHasher` in the backend.
It uses the optional `@node-rs/argon2` native provider with Argon2id v19, 19 MiB of
memory, two iterations, one lane, a fresh 16-byte salt, and a 32-byte tag.
Verification accepts the issued PHC profile and validates it before calling
the native provider so stored parameters cannot select unbounded work.

The provider loads when hashing or verifying. Applications can inject
the SDK hasher or supply their own implementation to `createAuthBackend`.
Core and frontend installations can omit the native peer.

### Opaque token utilities — AUTH-009

Core uses the platform Web Crypto API to generate 32-byte opaque bearer
tokens under ADR-003 and derive SHA-256 digests for storage and lookup.
Both values have distinct types and a canonical lowercase hexadecimal
encoding. The digest covers the UTF-8 token text. Expiration uses an
explicit clock and an exclusive deadline. ADR-006 governs keyed digests for
low-entropy OTPs separately. Session state, revocation and atomic token
consumption belong to their respective workflows.

### Email adapter contracts — AUTH-010

Core exports type-only contracts for rendering application-defined email
templates and submitting rendered messages. Each template ID determines its
input data shape. The delivery request carries a realm and the outbox's
stable deduplication ID. Outcomes distinguish provider acceptance, retryable
and permanent failure, and uncertain submission. Under ADR-004 and ADR-006,
workers check the committed intent and any associated challenge before sending.
Concrete transports and provider integration arrive in AUTH-032.

### Authentication events and audit contracts — AUTH-011

Core exports realm-scoped event types with an operation ID and timestamp.
Event producers project the documented fields before invoking observation
hooks outside the transaction. Hook failures cannot change the operation's
outcome. The authoritative audit writer stages records inside the same
transaction as the corresponding mutation and any authorization-version
update. A failed append fails that mutation under ADR-004 and ADR-005.
The contracts use opaque IDs and enumerated event kinds. Dispatch,
redaction at emission, storage and retention enforcement belong to the
workflows and adapters implementing them.

### Shared authentication input schemas — AUTH-012

Core exports portable parsers for the basic shape of email, phone, password
and OTP inputs, plus registration identifier presence under each configured
mode. Parsers accept unknown values and return the existing
`AuthResult<Value, "invalid_input">` shape. Registration returns a projection
of the supplied identifier fields. The schemas preserve password text and
OTP leading zeros. Identity normalization and verification, credential
policy and transactional OTP consumption belong to their respective workflows
under ADR-002 and ADR-006.

### Session policy utilities — AUTH-013

Core uses parsed session policy and an explicit Unix millisecond clock to
calculate idle and absolute deadlines. The time check rejects revoked
sessions, malformed timestamps and either expired deadline. A renewal
candidate can extend only the idle deadline and stays within the existing
absolute deadline. Under ADR-003 and ADR-004, backend workflows must throttle
renewal writes and recheck the current state atomically. Identity verification,
OTP, recovery, CAPTCHA, RBAC and request enforcement have their own stories.

### Framework-independent core verification — AUTH-014

The auth Vitest project exercises core utilities in Node without a DOM.
The strict auth test TypeScript project checks transaction result typing,
required challenge and session mutation fields, and the boundary between
observational events and durable audit. A composed session test verifies that
renewal preserves the original absolute deadline and that revoked sessions
cannot be renewed. Adapter transaction and concurrency guarantees require
real database suites under ADR-004 and ADR-010.

### Finalized authentication core exports — AUTH-015

`@rittick/auth/core` is the public ESM and TypeScript entry point for portable
auth contracts and utilities. A clean tarball install verifies the exact
runtime export set, strict NodeNext and Bundler declaration resolution, and
rejection of package-root, private-module and CommonJS imports. The AUTH-015
core browser bundle contained only core modules, and a config-only import
dropped the unused session, token and schema modules. This verified the package boundaries
and packed distribution requirements in ADR-001, ADR-009 and ADR-010.

### Registration verification policy — AUTH-VERIFY-001

The portable core evaluates trusted verification state for the pending
registration against the mode from `parseAuthConfig`. Email-only and
phone-only require their respective verified contact. Either requires at
least one verified contact, and both requires both. Input validation remains
available separately. The workflows must enforce pending-claim expiry and
commit identifier ownership atomically before activation. See
[ADR-002](docs/adr/ADR-002-user-identity.md) and
[ADR-006](docs/adr/ADR-006-otp-registration-recovery.md).

### Normalized contact identity — AUTH-VERIFY-002

Core normalization preserves a trimmed display value and derives a comparison
value. Email retains local-part case and spelling and converts the domain to
lowercase IDNA ASCII. Phone normalization uses pinned `libphonenumber-js`
metadata and requires a dialing region for national input. The result is an
E.164 value. A contact record binds the normalized data and its verification
state to a realm and user. Verified contacts carry a verification timestamp.
The ADR-002 and ADR-004 workflow still performs purpose-bound verification and
commits ownership atomically.

### OTP challenge primitives — AUTH-VERIFY-003

Portable core uses Web Crypto to generate uniform six-digit codes, sign their
context with HMAC-SHA-256, and verify the digest. The versioned message binds
the realm, challenge ID, purpose, canonical identifier, operation, optional
user, issuance time and key ID. Challenge state holds the digest, key ID and
lifecycle metadata. The application owns secret key storage and rotation.
The validation helper rejects stale or ineligible snapshots under ADR-006.
ADR-004 requires the consuming workflow to atomically count failed attempts,
invalidate superseded challenges, and consume a valid challenge at most once.

### Multi-step recovery policies — AUTH-RECOVERY-003

Portable core evaluates explicit, ordered recovery paths independently for
password reset and lost-factor reset. The server selects a versioned path
when it creates a recovery attempt. Evidence must match the operation,
attempt, path, realm and user. Contact factors require verified identities
owned by the same account. A password reset may use an approved recovery
code alone. Lost-factor reset requires multiple factors and includes TOTP
or a recovery code. An unavailable or invalid path is denied under ADR-006.

Planned recovery workflows under ADR-003, ADR-004 and ADR-006 own evidence
verification, expiry, replay protection and atomic finalization with session
revocation and durable audit where required.

### Passwordless OTP login policy — AUTH-OTP-001

Portable core resolves an internal email or SMS destination for passwordless
OTP login when the application explicitly enables the policy. It uses the
account's active status and attached contact records. A verified, owned email
takes priority. Any attached email blocks SMS, and SMS requires confirmed
email absence and a verified phone owned by the same realm and user.

The planned login workflow owns challenge issuance, identity revalidation,
abuse protection, and generic public responses. Password and OTP remain
separate first factors subject to the same required MFA policy before session
creation under ADR-002, ADR-003, and ADR-006.

### RBAC contracts — AUTH-RBAC-001

`@rittick/auth/core` exports type-only contracts for realm-bound flat role
definitions, resource-action permissions, global and organization scopes,
trusted authorization context and policy decisions. Persistence role assignments
share the same scope type. The context carries the requested scope separately
from the resource's trusted realm, scope and optional owner. The policy contract
requires current authorization state and denial for unknown or malformed inputs.

### Core authorization evaluation — AUTH-RBAC-002

`createAuthorizationPolicy` checks a permission catalog against current flat role
assignments loaded for each decision. It requires an active subject, matching
realm and resource scope, and current membership for organization requests.
Unknown or ambiguous role mappings, malformed facts, missing state and loader
failures deny access. A global role can grant explicitly cataloged global
permissions for global resources. Backend resource ownership rules and enforcement
remain scheduled under AUTH-RBAC-008 and AUTH-RBAC-009.

### Scoped role definitions — AUTH-RBAC-003

`parseRoleDefinition` validates role definitions from trusted configuration
or storage and copies the scope and permissions. Global definitions carry
only a global scope. Organization definitions require an explicit organization
ID within the role's realm. Role IDs may repeat across realms and scopes.
The evaluator resolves each role by realm, scope and role ID and checks
permission scope against the catalog.

### Trusted role grants — AUTH-RBAC-004

`evaluateRoleAssignment` uses server-resolved actor, target account, role and
membership facts. It binds the assignment to those facts and requires both
explicit management authority in the target scope and one approved role
definition with the same permission set. Management permissions are
`roles:assign-global` and `roles:assign-organization` in their respective
catalog scopes. Self-grants, stale grant approvals after permission edits,
cross-realm grants and organization grants without both memberships deny.

The persistence command must evaluate against current transaction facts and
hold the actor's authority through commit. A successful grant, its authorization
version change and authoritative audit entry commit together. Provisioning,
revocation, role-edit authorization, last-administrator protections and
transactional enforcement have later stories.

### Express router factory — AUTH-016

`@rittick/auth/backend` exports `createAuthRouter()`. Each call creates a
fresh Express 5 router with an empty middleware stack. The host application
owns the mount path and server lifecycle. Authentication endpoints follow in
the backend workflow stories.

Express 5 is an optional package peer under ADR-001 and ADR-009. The backend
subpath requires Express. Core and frontend load independently, including in
clean installations that omit the peer.

### Backend composition — AUTH-017

`createAuthBackend` parses the host-supplied environment using AUTH-005 and
combines the validated configuration with the host's `AuthPersistenceAdapter`
and `PasswordHasher`. It creates a router only after the adapter confirms
compatibility with the expected schema version under ADR-004. A failed check
rejects startup with a message safe to log.

Each backend owns its router and a frozen configuration snapshot. Adapter
instances stay owned by the host and retain their identity. Application-specific
schema validation and migration execution remain the adapter's and host's
responsibilities, respectively.

### Pending registration — AUTH-018

`registerAccount` is a server-side service for host handlers. It applies
the configured identifier policy, normalizes contacts, requires an affirmative
decision from host-provided origin and abuse controls, and hashes the password
through the injected hasher. The host supplies a trusted realm and stable
operation ID.

The optional `createPendingRegistration` atomic command commits the pending
account, credential hash and unverified claims together. Claims expire after
24 hours. The adapter owns replay reconciliation and gives the same
acknowledgement for an already-owned identifier. Verification, ownership
commit, activation, sessions and privilege assignment are separate workflows
under ADR-002, ADR-004, ADR-005 and ADR-006. Hosting public registration
requires ADR-003 and ADR-007 admission controls.

### Password login verification — AUTH-020

`verifyPasswordLogin` normalizes one email or phone login key and requires
the host's pre-authentication controls to allow the attempt. The optional
`findPasswordLogin` repository method reads the committed owner, matched
contact, account status and password credential from one realm-scoped
snapshot. The verifier checks the realm, account and contact bindings and
requires an active account and a verified contact.

The backend uses the configured hasher and a host-supplied dummy hash for
missing or ineligible credentials. The result supplies server-side identity
for the next authentication step. MFA, current-state checks during session
issuance, cookies, and the public login handler belong to the corresponding
workflows under ADR-003, ADR-004 and ADR-006.

### Opaque session creation — AUTH-021

`createAuthenticatedSession` generates a fresh 256-bit bearer and a separate
session ID. It uses the parsed policy for idle, absolute and optional
remember-me deadlines. The service passes only the SHA-256 bearer digest,
authorization version and session record to the realm-scoped adapter.

The host revalidates completed authentication and required factors in the
session transaction. The backend checks the current account and the adapter
preserves eligibility through commit under ADR-003 and ADR-004. The bearer
is returned only after the adapter acknowledges the exact, unexpired session.

### Session cookies — AUTH-022

The backend's Express helpers set, read and clear the configured session cookie.
Production uses a Secure, HttpOnly, host-only `__Host-rittick.sid` cookie with
root path and configured SameSite policy. Express determines HTTPS using the
host's transport and trusted proxy settings. Explicit localhost development
uses the separate `rittick.sid` cookie only for HTTP requests from loopback to
localhost.

Ordinary cookies expire with the browser session. Remember-me cookies expire
no later than the committed absolute session deadline. Reads accept one
canonical bearer from the configured cookie.

### Session retrieval — AUTH-023

The backend authenticates each request against a consistent realm-scoped
snapshot. It hashes the bearer, checks the returned session's digest and
realm, enforces both deadlines and revocation, and checks the current active
account and authorization version. The host reads the authorization version
inside the transaction. The backend checks expiry again after the snapshot
returns.

The Express middleware reads the configured cookie and provides safe session
metadata in `res.locals.authSession`. It rejects missing or invalid sessions
with 401, clears a rejected canonical cookie, and returns 503 on dependency
failure. Responses use `Cache-Control: no-store`. The lookup is read-only.
The host applies route-specific authorization, protects unsafe browser
requests with origin and CSRF checks, and rechecks authority in the
transaction for privileged writes.

### Logout and revocation — AUTH-024

The backend revalidates the acting session in the transaction that revokes
the current session, a specified owned device, or all sessions for the
account in the current realm. A device lookup must match the realm, owner,
and session ID. Single-session revocation also binds the expected digest,
so a concurrent rotation cannot revoke a replacement through a stale
reference. The adapter preserves authorization through commit, coordinates
revocation with issuance, renewal and rotation, and persists authoritative
audit evidence atomically.

The Express logout handler accepts POST and requires the host's trusted
origin and session-bound CSRF check before revoking anything. It clears the
cookie and returns 204 after durable revocation. A failed or uncertain
transaction returns 503 so the host can reconcile the outcome.

### Browser request protection — AUTH-025

The backend validates a single Origin header against the configured exact
allowlist. Protected browser mutations require a second single header,
`X-Rittick-CSRF`. A non-cacheable POST endpoint issues an HMAC proof
bound to the origin, realm, account and current session. It uses the
HttpOnly session bearer as the HMAC key. Session rotation changes the
proof, and ordinary authentication still checks revocation and expiry.

Pre-login protection uses a separate short-lived, host-only HttpOnly
cookie. The bootstrap POST requires an allowed origin and returns a proof
bound to that origin, the pre-login cookie and a signed ten-minute
deadline. Its purpose is separate from the session proof. The host applies
the guard before credential handling and clears the pre-login cookie after
successful session establishment.

Session middleware and the logout guard consume the same session proof.
Registration and other unauthenticated admission flows can reuse the
Origin validator alongside their abuse controls. Hosts configure trusted
proxies and credentialed CORS for approved same-site origins. Requests
without an unambiguous Origin and correct proof receive 403 from the CSRF
guards. Hosts can audit denials using route and outcome metadata.

### CAPTCHA policy and provider contract — AUTH-CAPTCHA-001

Core validates server-owned mode overrides and returns allow, challenge or
deny under ADR-007. Registration defaults to always requiring a challenge.
Login, OTP issuance and recovery default to risk-based enforcement, which
requires a challenge when risk information is missing. Risk denial and
unavailable or exceeded rate limits take precedence over all modes.

The provider contract supplies the expected action and allowed hostnames
from server configuration. The adapter owns verification and returns a
verified result only after checking provider success, binding, freshness and
single-use semantics. Backend orchestration, distributed controls and
provider and frontend integrations are planned.

### Repository foundation — UI-001

Status: Completed.

- Private ESM npm workspace root.
- npm workspaces under `packages/*`.
- Private `@rittick/ui` workspace package.
- Root dependency lockfile.
- Node.js 22.x and 24.x compatibility baseline.
- Workspace validation command.

### TypeScript foundation — UI-002

Status: Completed.

- TypeScript 5.9.3 pinned as a development dependency.
- Shared strict TypeScript configuration.
- UI-specific TypeScript configuration.
- ES2022 language target.
- React JSX transform configuration.
- Bundler-oriented UI typechecking.
- Root typecheck command.

### Library build and package exports — UI-003

Status: Completed.

Implemented, technically verified, and merged into main
on 2026-11-23 through pull request #2.

Merge commit:

`ec2b5dd90cef21358c37468f5aea865e0ab705a2`

Final completion documentation:

`deb40ab9fe76c377e0920259884bf71fb80db7b5`

#### Library build

The library uses the existing TypeScript compiler to
generate ESM JavaScript, TypeScript declarations, and
JavaScript source maps.

Build configuration:

- `packages/ui/tsconfig.build.json`
- NodeNext module and module resolution settings.
- Strict compiler options inherited from UI-002.
- Build output under `packages/ui/dist/`.
- Clean distribution directory before every build.
- No emission when compilation errors occur.
- Declaration generation.
- Source maps with inline source content.

The build is invoked from the repository root:

`npm run build`

The package also builds automatically before npm packing.

#### Package entry point

Source entry point:

`packages/ui/src/index.ts`

Distribution entry points:

- `dist/index.js`
- `dist/index.d.ts`
- `dist/index.js.map`

The public root export is:

`@rittick/ui`

The initial entry point was empty. UI-010 adds the first public exports.

Public components and utilities will be introduced
through their original implementation stories.

#### Package boundaries

- ESM-only distribution.
- Explicit conditional exports.
- Matching JavaScript and declaration entry points.
- No CommonJS distribution.
- No wildcard exports.
- No supported private deep imports.
- React and ReactDOM 19.x required peers.
- No dependency on `@rittick/auth`.
- Distribution files controlled through an npm
  package allowlist.
- CSS side-effect metadata configured.
- Publishing disabled through `private: true`.

The stylesheet export is not yet implemented.

#### Validation

Implemented validation commands:

- `npm run check:workspace`
- `npm run typecheck`
- `npm run build`
- `npm run check:package`

Local validation on Node.js 24.16.0 passed before merge.

The actual npm tarball was generated and inspected.

The tarball was successfully installed in an isolated
consumer outside the source workspace.

Native Node ESM import passed.

The validated packed artifact contains:

- `package.json`
- `dist/index.js`
- `dist/index.d.ts`
- `dist/index.js.map`

The current package validation script is specific to
the bootstrap public API and distribution layout.

It must evolve when components, utilities, and
additional assets are introduced.

Full React, SSR, browser, TypeScript consumer, and
Node.js compatibility-matrix validation remain
mandatory future release gates.

### Code quality tooling — UI-004

Status: Implementation verified and merged.

Completion documentation is reconciled through this
checkpoint.

Merged into main on 2026-11-23 through pull request #3.

Final implementation commit:

`2366e5bd7f2f3b909c27e42d4b05a2fb0c732fde`

Merge commit:

`82f8aeaefca2c577c862150bd09c731e5ce93a2f`

#### Configuration files

- `eslint.config.mjs`
- `.prettierrc.json`
- `.prettierignore`
- `.editorconfig`
- `.gitattributes`

#### Linting architecture

UI-004 establishes shared repository-level development
tooling for JavaScript, TypeScript, and React source code.

Implemented capabilities:

- ESLint 10 flat configuration using native `defineConfig`.
- Recommended JavaScript linting rules.
- Recommended TypeScript linting rules.
- Explicit any rejection.
- Consistent TypeScript type imports.
- Unused variable validation.
- React validation using `@eslint-react/eslint-plugin`.
- Separate JavaScript JSX and TypeScript JSX presets.
- React Hooks validation across UI source files.
- Explicit Node.js globals for development tooling.
- Browser globals scoped to UI source files.
- Generated-artifact exclusions.
- Exact development dependency versions.
- ESLint and Prettier compatibility configuration.

The official `eslint-plugin-react-hooks` plugin is
responsible for Hooks ordering and dependency validation.

The duplicate `@eslint-react/rules-of-hooks` rule is
disabled for UI JSX and TSX files.

Other React plugin diagnostics remain enabled.

Type-aware ESLint rules are not enabled at this stage.

Strict TypeScript compilation remains a separate
mandatory validation step.

Future authentication packages will receive their own
environment-specific linting configuration.

#### Dependency baseline

| Development dependency      | Version |
| --------------------------- | ------- |
| eslint                      | 10.15.0 |
| @eslint/js                  | 10.0.1  |
| @eslint-react/eslint-plugin | 5.30.6  |
| eslint-plugin-react-hooks   | 7.1.1   |
| eslint-config-prettier      | 10.1.8  |
| typescript-eslint           | 8.73.0  |
| prettier                    | 3.10.1  |
| globals                     | 16.5.0  |
| typescript                  | 5.9.3   |

The initial ESLint 9 implementation passed functional
validation but was replaced after npm reported that
the version was unsupported.

The legacy React linting plugin was replaced because
its declared peer dependency range did not include
ESLint 10.

The development tooling remains a root-level concern
and does not introduce new public SDK APIs.

#### Formatting architecture

Linting and formatting are separate responsibilities.

Prettier controls source formatting.

Formatting conventions:

- Two-space indentation.
- Double quotes.
- Semicolons.
- Trailing commas where supported.
- Preferred line width of 100 characters.
- LF line endings.
- Parenthesized arrow function parameters.

Generated artifacts, npm lockfiles, and environment
files are excluded from Prettier formatting.

EditorConfig provides shared editor conventions.

#### Repository line-ending policy

The `.gitattributes` configuration establishes:

- Automatic text detection.
- LF line endings for text files.
- CRLF exceptions for Windows batch and command scripts.
- Binary classification for selected binary asset types.

This policy reduces cross-platform line-ending
differences but does not eliminate semantic merge
conflicts.

#### Development commands

- `npm run lint`
- `npm run lint:fix`
- `npm run format`
- `npm run format:check`

Lint validation treats warnings as failures.

Formatting validation is separate from automatic
formatting correction.

#### Validation

The final ESLint 10 toolchain passed local installation,
linting, and formatting validation.

Behavior tests confirmed:

- Explicit any rejection.
- Conditional React Hook rejection.
- Missing React list key rejection.
- Incorrect formatting rejection.
- Automatic formatting correction.
- Valid React component acceptance.
- Duplicate Hooks diagnostic removal.

Previous workspace, TypeScript, build, and package
validation checks passed during the migration.

The final tarball retained the four expected
distribution files.

No development tooling configuration was included in
the observed package artifact.

GitHub source inspection confirmed the final ESLint
configuration, pinned development dependencies, and
repository line-ending policy.

Independent CI execution and Node.js 22 validation
remain unverified.

See `DEVELOPMENT_PROGRESS.md` for detailed evidence
and verification limitations.

#### ADR integrity

Formatting changes to ADR-002 proposed, ADR-003, and
ADR-007 were reviewed through GitHub pull request
patches.

No architectural decision text was changed.

No accepted ADR amendment was required.

### Storybook — UI-006

Storybook runs React stories in isolation using the workspace's Vite version. The configuration is
in `packages/ui/.storybook/main.ts` and discovers `*.stories.tsx` under `packages/ui/src`.
The initial story is a tooling fixture. Automatic prop metadata extraction is disabled until
there are component APIs to document.

Run `npm run storybook` from the workspace root to open the catalog on `127.0.0.1:6006`.
Run `npm run build-storybook` to generate the static catalog in the ignored `.storybook-out`
directory. The root typecheck validates stories and configuration in a separate strict TypeScript
project. The UI library build excludes stories.

### UI package conventions — UI-007

These conventions apply to new internals and public surfaces as their roadmap stories land.
They implement the package boundaries and design rules in
[ADR-001](docs/adr/ADR-001-package-architecture.md),
[ADR-008](docs/adr/ADR-008-ui-theming-visual-styles.md), and
[ADR-009](docs/adr/ADR-009-runtime-builds-publishing.md).

#### Source layout and dependency direction

| Location                                                            | Responsibility                                                                            |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| `packages/ui/src/index.ts`                                          | Public TypeScript and JavaScript entry point.                                             |
| `packages/ui/src/components/`                                       | Component implementations, with per-component props and appearance recipes kept together. |
| `packages/ui/src/theme/`                                            | Shared tokens, theming, and theme resolution as those features are implemented.           |
| `packages/ui/test/`, `packages/ui/.storybook/`, and `*.stories.tsx` | Development-only tests, Storybook configuration, and stories.                             |

Create source directories when their first implementation needs them. Components may use shared
theme code. Theme code stays independent of individual components. Internal modules import each
other directly to avoid circular dependencies through the public entry point. Keep React and
React DOM 19 as peers, and keep UI independent of authentication and server-only modules.

#### Public API and distribution

- Use explicit named exports from `src/index.ts` for supported values and explicit type exports
  for supported TypeScript contracts. Use PascalCase for component and prop type names, with
  `Props` as the props type suffix. Export hooks with the `use` prefix. Use Node-compatible
  `.js` specifiers for relative imports that survive ESM compilation.
- Treat the package export map and matching type declarations as the consumer contract. Internal
  modules, recipe names, utility classes, and implementation DOM stay private. Avoid wildcard
  exports and public examples that rely on deep imports.
- Consumers explicitly import `@rittick/ui/styles.css`. The package export map exposes the
  ESM root and the compiled stylesheet, each with a matching declaration target. CSS retains
  side-effect metadata for bundlers.

#### Visual styles and themes

- Use these lower-case identifiers for visual-style values: `claymorphism` (default),
  `neumorphism`, `skeuomorphism`, `glassmorphism`, `cyberpunk`, and `neubrutalism`.
  Use the display names from ADR-008 in human-facing documentation.
- Resolve `visualStyle` from the component override, then the nearest provider that explicitly
  supplies a value, then the Claymorphism default. Resolve brand, semantic tokens, color mode,
  and accessibility preferences independently. Support light, dark, and system modes.
- Use one accessible behavior implementation per component and express visual differences through
  CSS appearance recipes across its interactive states. Keep brand, semantic, and visual-style
  token layers distinct. Use `--rittick-` for CSS custom properties and `data-rittick-*` for
  scope or state attributes. Keep selectors scoped to the library. Compile Tailwind CSS v4
  without global Preflight or consumer-side Tailwind requirements.
- Preserve resolved theme and visual style in library-managed portals. Keep SSR deterministic,
  with preference persistence controlled by consumers. Preserve keyboard operation, visible
  focus, contrast, reduced motion, and forced colors across supported styles.

Runtime theme APIs, the stylesheet, and built-in recipes enter through their own roadmap
stories. New features must test the applicable package, theme, and accessibility contracts
under [ADR-010](docs/adr/ADR-010-testing-security-release-gates.md).

### Foundational design tokens — UI-008

`packages/ui/src/theme/tokens.ts` defines three independent, read-only TypeScript contracts
and one default value for each. `BrandTokens` covers identity colors and font stacks.
`SemanticTokens` covers foreground, backgrounds, surface, border, focus, muted, and status
colors. `VisualStyleTokens` covers elevation, shadow, border width, radius, blur, texture,
and motion. The appearance baseline uses the rounded, raised treatment of the default
Claymorphism style.

The build emits the internal token module and declarations. The root entry point and export map
keep the token default tables private. UI-010 adds runtime theming, UI-011 adds the stylesheet, and
UI-015A ships six visual-style token sets in the compiled stylesheet. Library-owned
surface, control, and field recipe elements opt in through private appearance and
visual-style markers. Each marked element starts with the Claymorphism token
values and applies its selected style locally, so styles can coexist without
changing inherited brand or semantic values. The recipes reuse the focus, motion,
and target-size foundations, and remove decorative effects in forced colors.

### Visual refinement — UI-053A (implemented on the story branch)

ThemeProvider retains explicit brand overrides separately from resolved colors.
Each provider chooses the primary and accent defaults for the active style and
resolved mode before applying inherited and local overrides. Component and portal
scopes repeat that lookup when their own style differs. An explicitly supplied
value remains explicit even if it equals a default. Semantic colors, typography,
system mode, SSR and portal mounting retain their existing contracts.

The compiled stylesheet defines private recipe variables on scoped elements so
composite controls can inherit the same materials as surfaces, fields and buttons.
Cards adjust depth independently. Glass surfaces use a 12px backdrop blur when
supported, with opaque fallback and 8px control blur. Cyberpunk paints diagonal
corners inside the border to keep outlines, popups and focus rings visible.
Neubrutalism uses a visual offset on press without changing layout. Forced colors
remove decorative effects. The application owns the backdrop. No public exports,
dependencies or consumer configuration changed.

See the [component audit and visual comparison](docs/stories/UI-053A.md).
The approved UI-053 retrospective review deferral affects sequencing only.

### Light and dark themes — UI-009

`packages/ui/src/theme/color-modes.ts` maps the resolved modes `light` and `dark` to complete
semantic palettes. The light palette reuses UI-008's defaults. The dark palette provides
corresponding foreground, background, surface, border, focus, muted, and status colors. Brand
and visual-style tokens remain independent of this lookup.

The module runs in Node without a DOM and keeps theme selection and persistence outside the
palette definitions. The public export map exposes the package root. UI-010 resolves modes in
React, and the stylesheet story adds scoped CSS.

Node tests check both palettes for at least 4.5:1 contrast for text roles and 3:1 for the border
and focus colors against both the background and the surface. These checks establish the
contrast of the token pairs. Rendered component accessibility remains a separate gate.
[WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) ·
[WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

### Theme provider and hooks — UI-010

`@rittick/ui` exports `ThemeProvider`, `useTheme`, and `useVisualStyle` from the root entry point.
It also exports the provider, mode, visual-style, theme, and token types used by these APIs.
The provider is controlled through its props and supplies React context without adding a DOM node.

- `useTheme()` returns the requested mode, resolved mode, active visual style, brand and
  semantic tokens, and optional reduced-motion preference. Outside a provider the defaults
  are light mode and Claymorphism. `useVisualStyle(override)` applies a component's explicit
  override to the hook result within that component.
- A nested provider inherits omitted props. Brand and semantic overrides merge by token.
  Changing color mode selects the new base palette and reapplies only the inherited and local
  semantic overrides. Changing the visual style leaves those tokens and preferences intact.
- `colorMode="system"` uses a light snapshot on the server and during hydration. After
  hydration it reads and subscribes to `prefers-color-scheme` via `matchMedia`. Without
  `matchMedia`, system mode stays light. Explicit modes render deterministically and do not
  subscribe. The provider leaves preference persistence to the application.

### DOM scopes and portals — UI-015B

The private `useThemeScope(visualStyle?)` hook maps the resolved React theme to
namespaced brand and semantic properties, a native color scheme, and style, mode,
and motion markers. Component-owned recipe elements can opt in to an explicit
style without changing React context. Unspecified style inherits from the nearest
provider with a value, then defaults to Claymorphism.

The private `ThemePortal` creates a scoped, boxless wrapper at `document.body` by
default or at the supplied element or document fragment. Pass `null` while a
custom host is unavailable. It copies the current React theme to the wrapper and
retains React context for child components. The system-motion marker clears any
motion override inherited from the physical host. A portal-local style override
affects the wrapper's style marker. Components within it resolve their own styles
from React context or their own overrides.

The server and the first hydration render omit portal content. The portal then
mounts in the browser. Theme changes update an existing scope as long as the host
stays the same. Focus management for modal overlays belongs to the overlay
components. Storybook's **Development → Theme Portal** shows both host types.

### Tailwind CSS and stylesheet distribution — UI-011

The build compiles `packages/ui/src/styles.css` into `dist/styles.css` with the pinned Tailwind
CSS v4 CLI. `npm run build` and the package's `prepack` build both emit the stylesheet and its
side-effect import declaration. Consumers can import `@rittick/ui/styles.css` directly through
their bundler with no Tailwind installation or configuration.

The stylesheet imports Tailwind's utility definitions with automatic source detection disabled.
It uses `@apply` to compile a base rule for the opt-in `[data-rittick-theme]` scope. That rule reads
`--rittick-background`, `--rittick-foreground`, and `--rittick-font-family` with CSS system color
and system font fallbacks. The build omits Preflight, global utility selectors, and global theme
variables. Consumers control where to put a scope and how to supply overrides.

The React provider supplies context without a DOM wrapper. The CSS scope is an explicit marker
on a DOM element. UI-015B applies those scope values to library-owned portals.

### Styling and recipe utilities — UI-012

UI modules can use `cn` from `packages/ui/src/styling.ts` to combine conditional classes and
resolve conflicting Tailwind utilities. `defineVariants` wraps Class Variance Authority so
components can specify typed variant values, defaults, and compound variants. Caller
`class` or `className` values are merged last. Conflicts within the same modifier group use
the last utility.

`useVisualStyleRecipe` reads visual-style precedence through the existing theme hook. It
selects a component override before the provider style and uses a required Claymorphism
recipe when the selected style has no recipe. This fallback is local to the component.
It leaves the theme's visual style, colors, and preferences intact.

These utilities are internal. Their class strings are inputs to future component styles.
The compiled stylesheet still supplies the scoped base rule.

### Responsive and accessibility foundations — UI-013

The compiled CSS provides opt-in foundations. Keep responsive styles mobile-first with
`sm` at 40rem, `md` at 48rem, `lg` at 64rem, `xl` at 80rem, and `2xl` at 96rem.
`data-rittick-container` gives a layout box logical inline padding of 1rem, increasing to
1.5rem at `sm` and 2rem at `lg`. Component layouts must reflow at 320 CSS pixels of available
width without two-dimensional scrolling except where the content requires it.
[WCAG reflow](https://www.w3.org/TR/WCAG22/#reflow)

- Prefer native elements and keyboard behavior. Give controls accessible names, keep focus
  order consistent with reading order, and expose state and errors through semantics and
  visible cues alongside color. Apply `data-rittick-focus` to keyboard-focusable controls
  for a visible `:focus-visible` outline. The outline uses `--rittick-focus` or the system
  `Highlight` color, and switches to `Highlight` in forced-colors mode.
- Apply `data-rittick-target` to a control with a layout box for at least 24 CSS pixels in both
  logical axes. Maintain usable target spacing and avoid clipping the focus outline.
  [WCAG focus visible](https://www.w3.org/TR/WCAG22/#focus-visible) ·
  [WCAG target size](https://www.w3.org/TR/WCAG22/#target-size-minimum)
- Apply `data-rittick-motion` to elements with optional motion. Configure durations and delays
  through `--rittick-motion-duration` and `--rittick-motion-delay`. By default, the OS
  reduced-motion preference sets animation and transition durations and delays to zero.
  Set `data-rittick-motion-preference="reduce"` or `"full"` on a scope to reflect an explicit
  `useTheme().reducedMotion` preference. Omit the attribute when the theme preference is
  undefined. Preserve meaningful state changes when motion is suppressed.

Component stories remain responsible for their accessibility and interaction tests. The
foundation layer leaves unrelated DOM and consumer stylesheet rules alone.

### Component documentation and style showcase templates — UI-014

Use the [component documentation template](docs/ui/component-documentation-template.md) to
record usage, public props and types, visual styles, interaction, accessibility, and test evidence.

Storybook's **Development → Visual Style Showcase** has Light and Dark stories. The shared
`VisualStyleShowcase` template in `packages/ui/.storybook/visual-style-showcase.tsx` renders
the same example within six independent provider scopes in a responsive comparison grid.
Substitute a component story's own example through `renderExample`. The reference story
uses the production surface, control, and field recipes in both modes.

The Markdown template, Storybook helper, and stories are development artifacts. The public
JavaScript and CSS exports and the packed UI contents are unchanged.

### Standalone React consumer verification — UI-015

`npm run check:consumer` builds a UI tarball and installs that exact archive into a temporary
React 19 and Vite app outside the workspace. The fixture lives in
`scripts/fixtures/ui-react-consumer` and uses the public ESM and CSS paths. Strict TypeScript
checks both Bundler and NodeNext resolution. The browser check runs the production build and
exercises theme switching, nested visual styles, keyboard focus, 320px reflow, and CSS isolation.
The installed package and app resolve the same React peers, and the fixture has no Tailwind.

Use an installed Playwright Chromium browser, install it with
`npm run check:consumer -- --install-browser`, or set `RITTICK_BROWSER_CHANNEL=msedge` for an
existing Edge installation. The check reports the archive hash and retains its temporary
directory when a check fails. It removes the directory after success.

### Showcase and visual regression — UI-015C

Storybook adds **Branded Light** and **Branded Dark** alongside the default stories.
The same six panels expose the effective primary and accent colors, body and mono
typography, and semantic invalid state. This keeps brand consistency visible
while style recipes supply the appearance.

Run `npx playwright install chromium` after `npm ci`, then `npm run test:visual`.
The development-only suite builds and serves static Storybook. It checks computed
brand values and style differences, captures both modes and brands, and compares
focused and hovered controls for each style. A narrow-screen case covers reduced
motion, forced colors, visible focus, and single-column reflow.

Baselines in `scripts/visual/baselines/win32` use the Playwright-pinned headless
Chromium on Windows. Snapshots are platform-specific because native fonts and
controls render differently across operating systems. On the baseline platform,
use `npm run test:visual -- --update-snapshots` for intentional changes, inspect
the PNG changes, then run comparison mode again. Failure artifacts are written
under `test-results/visual`. Broader browser, component, and release matrices remain
separate roadmap work.

### Typography — UI-016

The public `Text` and `Heading` primitives render native paragraph, span, and
heading tags. Heading level and appearance size are independent. They forward
native attributes, React 19 refs, class names, and inline styles. The shared
theme scope provides brand font and semantic text colors. Private CSS selectors
apply sizes, muted tone, and style-specific heading treatments. See the
[typography documentation](docs/ui/typography.md) for the public contract.

### Labels and links — UI-017

The public `Label` and `Link` primitives forward native attributes and React 19
refs. Labels use the browser's control association. Links require an `href` and
keep native navigation, shared visible focus, and underlines. A new-tab link
enforces `noopener` while retaining the caller's other relationship tokens.
Both components use the shared theme scope and private typography rules. See
the [Label and Link documentation](docs/ui/label-and-link.md).

### Code, Kbd, and Blockquote — UI-018

These public typography primitives render native `code`, `kbd`, and `blockquote`
elements and forward attributes and React 19 refs. Code and Kbd use the brand
monospace font. Blockquote uses the body font, a logical border, and the native
`cite` attribute. They reuse the theme scope and scoped typography stylesheet.
See the [component documentation](docs/ui/code-kbd-blockquote.md).

### Button — UI-019

The public `Button` uses a native button and the shared control appearance recipe.
Its type defaults to `button`. Explicit submit and reset types retain native form
behavior. Loading keeps the action name, marks the button busy, and disables native
activation. Private CSS supplies two variants and three sizes, with shared focus,
motion, and minimum target rules across styles. See the
[Button documentation](docs/ui/button.md).

### Icon and IconButton — UI-020

`Icon` renders caller-supplied SVG artwork with an inherited stroke color and
decorative semantics by default. A label exposes a named image. `IconButton`
composes Button, requires an accessible action name, and hides the icon from
assistive technology. Scoped styles keep the target square across sizes and
while loading. See the [Icon and IconButton documentation](docs/ui/icon-and-icon-button.md).

### ButtonGroup and ToggleButton — UI-021

`ButtonGroup` provides group semantics and horizontal or vertical layout with
native child focus order. It does not own selection state. `ToggleButton`
composes Button and exposes controlled or uncontrolled state through
`aria-pressed`. Pressed styling preserves the shared focus treatment and uses
a dashed border in forced colors. See the
[ButtonGroup and ToggleButton documentation](docs/ui/button-group-and-toggle-button.md).

### Box and Separator — UI-022

`Box` provides a neutral layout wrapper with a constrained set of native
semantic tags, element-specific ref types, and optional padding. `Separator`
renders a native rule using the theme border color and supports vertical
orientation and decorative presentation. Their compiled styles use private
opt-in selectors. See the [Box and Separator documentation](docs/ui/box-and-separator.md).

### Stack, HStack, and VStack — UI-023

`Stack` composes Box and adds row or column layout, spacing presets, and opt-in
wrapping through scoped CSS. `HStack` and `VStack` select a fixed axis. These
primitives preserve native semantics, DOM order, and ref types. See the
[Stack documentation](docs/ui/stack.md).

### Flex and Grid — UI-024

`Flex` composes Stack for axis, gap, and wrapping, with explicit alignment
and justification. `Grid` composes Box for semantic elements and typed refs,
with equal-width numeric columns or CSS track definitions and item alignment.
Both share the stack gap rules. See the [Flex and Grid documentation](docs/ui/flex-and-grid.md).

### Container and Spacer — UI-025

`Container` composes Box with maximum-width presets, logical centering, and
the responsive inline gutters introduced in UI-013. `Spacer` is a decorative
div with either a fixed logical length or flex growth. See the
[Container and Spacer documentation](docs/ui/container-and-spacer.md).

### Card — UI-026

`Card` composes Box with the existing scoped surface recipe and vertical spacing.
Optional parts compose Stack, Heading, Text, and Box. The root accepts native
semantics and a local visual-style override. See the [Card documentation](docs/ui/card.md).

### Avatar and AvatarGroup — UI-027

Avatar uses the scoped surface recipe for initials and optional portraits.
The accessible name belongs to the avatar itself and remains stable as the
image loads or fails. AvatarGroup composes those primitives in a wrapping
group with an accessible overflow count. See [Avatar and AvatarGroup](docs/ui/avatar.md).

### AspectRatio and responsive Image — UI-028

AspectRatio reserves space with a scoped CSS aspect ratio. Image uses native
image semantics, responsive source selection, and loading controls. The compiled
package CSS sizes standalone images and fits direct Image children within an
AspectRatio frame. See [AspectRatio and Image](docs/ui/media.md).

### ScrollArea — UI-029

ScrollArea uses browser-native overflow and scrollbars, with vertical,
horizontal, and two-axis modes. Its viewport is keyboard-focusable by default
and uses the shared focus-visible styles. An accessible name exposes it as a
region. See [ScrollArea](docs/ui/scroll-area.md).

### Atomic primitive verification — UI-030

The atomic primitives gallery composes all 32 public components introduced in
UI-016 through UI-029 using the existing style showcase. Chromium checks cover
the six styles in light and dark modes, native semantics, theme inheritance,
keyboard toggle isolation, and 320 CSS pixel reflow. The
[atomic primitives guide](docs/ui/atomic-primitives.md) indexes component APIs,
style treatments, and verification commands.

### Field and form composition — UI-031

Field composes the existing Label, Text, and VStack primitives around a
caller-rendered control. It generates stable associations for the control,
description, and error. Fieldset preserves native legend and group-disabling
behavior. The caller owns values, validation, and submission. See
[Field and Fieldset](docs/ui/field.md).

### Input — UI-032

Input applies the existing field recipe and scoped theme tokens to a native
input. It preserves native attributes, event handling, form participation,
and React refs. It accepts the control props generated by Field. See
[Input](docs/ui/input.md).

### PasswordInput — UI-033

PasswordInput composes Input and Button. Its only local state tracks visibility.
The native input stays mounted while its type switches between password and
text. The visibility button references the input and uses a non-submit button
type. See [PasswordInput](docs/ui/password-input.md).

### Textarea and SearchInput — UI-034

Textarea applies the shared field recipe and scoped theme to a native
textarea with vertical resizing. SearchInput specializes Input as a native
search box. Both retain native form participation and accept the control
props supplied by Field. See
[Textarea and SearchInput](docs/ui/textarea-and-search-input.md).

### InputGroup and NumberInput — UI-035

InputGroup positions optional leading and trailing content around an intact
control in the surrounding text direction. NumberInput specializes Input as
a native numeric control and delegates editing, stepping, and constraint
validation to the browser. See
[InputGroup and NumberInput](docs/ui/input-group-and-number-input.md).

### Checkbox and CheckboxGroup — UI-036

Checkbox uses a native input with theme accent and focus styles. The caller
controls the mixed state through a prop that synchronizes with the native
indeterminate property. CheckboxGroup composes Fieldset for legend and
disabled behavior and can supply a shared form name. See
[Checkbox and CheckboxGroup](docs/ui/checkbox.md).

### RadioGroup — UI-037

RadioGroup composes Fieldset and supplies a shared name and selection props
to its native RadioGroupItem inputs. Browser radio behavior provides keyboard
navigation, mutual exclusion, constraint validation, and form submission.
The group supports controlled and uncontrolled selection, and shares
themed accent and focus styles with Checkbox. See [RadioGroup](docs/ui/radio-group.md).

### Switch — UI-038

Switch uses a native checkbox with switch semantics. A decorative track
reflects the checked state through CSS and provides visible focus and
forced-colors treatments. Native input state controls form participation.
See [Switch](docs/ui/switch.md).

### Select — UI-039

Select applies the shared field styles and theme scope to a native
single-selection control. It composes with Field and delegates option
navigation, validation, and submission to the browser. See [Select](docs/ui/select.md).

### Combobox and MultiSelect — UI-040

Combobox keeps keyboard focus on a themed text input while exposing a
filtered listbox through active-descendant semantics. MultiSelect uses a
native multiple-selection listbox and repeated form values. See
[Combobox and MultiSelect](docs/ui/combobox-and-multi-select.md).

### Slider and RangeSlider — UI-041

Slider uses a native range input with scoped accent and focus styles.
RangeSlider pairs two labeled range inputs and uses native min and max
constraints to keep the bounds ordered. See [Slider and RangeSlider](docs/ui/slider.md).

### SegmentedControl and RatingInput — UI-042

SegmentedControl and RatingInput compose native RadioGroup choices with
labeled visual targets. Keyboard selection, validation, and submission
follow native radios. RatingInput exposes a five-point numeric scale.
See [SegmentedControl and RatingInput](docs/ui/segmented-control-and-rating-input.md).

### OTPInput and TagInput — UI-043

OTPInput is a single numeric-text input that normalizes code entry.
TagInput keeps the edit draft separate from committed, repeated form values.
Both compose the themed Input. See [OTPInput and TagInput](docs/ui/otp-input-and-tag-input.md).

### Form integration examples — UI-044

The Storybook project form uses React Hook Form to register a native Input and
control TagInput, with Zod validation and Field error associations. React Hook
Form, Zod, and the resolver are development dependencies for the example.
See [React Hook Form and Zod](docs/ui/form-integration.md).

### Form validation and release checks — UI-045

The form example uses the existing Storybook gallery to test independent forms
across six visual styles in light and dark modes. Playwright verifies keyboard
validation, accessible error associations, narrow reflow, and reset behavior.
Windows Chromium baselines capture the two validation galleries. The form
milestone uses the existing packed React consumer gate. The full publication
gates remain governed by ADR-009 and ADR-010.

### Alert — UI-046

Alert presents inline feedback using the themed surface recipe and a semantic
accent for each tone. It accepts a component visual-style override and native
div props, including optional live-region roles. See [Alert](docs/ui/alert.md).

### Dialog — UI-048

Dialog composes the pinned Radix Dialog primitive with the existing ThemePortal
and themed surface CSS. Radix manages modal semantics, focus containment and
restoration, dismissal, and scroll locking. ThemePortal preserves nested
theme scope in the document body or a custom container and mounts the panel
after hydration. See [Dialog](docs/ui/dialog.md).

### Tabs — UI-049

Tabs uses the pinned Radix Tabs primitive for panel semantics, selection,
orientation and roving keyboard focus. The public components inherit the
current theme scope and ship their styles in the existing CSS export.
See [Tabs](docs/ui/tabs.md).

## Toolchain baseline

### UI test tooling

- Root-level Vitest configuration discovers UI tests under `packages/ui/test`.
- jsdom provides the DOM environment. React Testing Library renders fixtures, with jest-dom matchers and explicit cleanup after each test.
- `npm test` runs once, `npm run test:watch` watches for changes, and `npm run test:coverage` runs with V8 coverage.
- Coverage measures UI source with ADR-010 thresholds of 80% for lines and branches. Declarations, tests, and stories are excluded. Tests cover the internal token and color-mode modules.
- The root typecheck includes the test suite and Vitest configuration through a separate strict TypeScript project. The production build and package allowlist exclude the test tooling.

### Spinner — UI-047

`Spinner` is a CSS-driven loading indicator with three sizes that uses the
resolved theme foreground and shared motion-preference rules. A supplied label
exposes a status region. Without a label, the ring is decorative. Reduced motion
keeps the ring static, and forced colors use the system text color.

### Package runtime compatibility

- Supported Node.js release lines: 22.x and 24.x.
- TypeScript development version: 5.9.3.
- React and ReactDOM peer range: 19.x.
- ESM-only package distribution.

The approved package runtime compatibility policy
remains unchanged.

### Development environment

The ESLint 10 development toolchain requires:

- Node.js 22.13.0 or later within the Node.js 22 line.
- Or Node.js 24.x under the approved SDK policy.

The root manifest currently declares `^22 || ^24`.

The stricter development minimum is documented here
but is not yet enforced by that root engine range.

Node.js 22 execution compatibility must be validated
when establishing the CI compatibility matrix.

Declared npm package manager:

`npm@10.9.2`

The local UI-003 and UI-004 validation environments
used npm 12.2.0.

The declared npm baseline remains unchanged.

Reproducible CI and release environments must enforce
the approved toolchain.

## Planned architecture — not implemented

### Development tooling

- Automated accessibility testing.
- Browser and visual regression testing.
- Type-aware ESLint rules where appropriate.

### UI package

- React 19 component library.
- Radix-based accessible primitives.
- Six visual styles:
  - Claymorphism (default).
  - Neumorphism.
  - Skeuomorphism.
  - Glassmorphism.
  - Cyberpunk.
  - Neubrutalism.
- Component documentation.

### Authentication package

The independently versioned `@rittick/auth` package
will provide explicit entry points:

- `@rittick/auth/core`
- `@rittick/auth/backend`
- `@rittick/auth/frontend`
- Optional persistence adapter subpaths.

Authentication implementation remains governed by
the accepted authentication ADRs.

### Planned authentication release infrastructure

The authentication package will have its own versioning, workflow and
package-specific release gates when those surfaces exist.

### Toast and Toaster — UI-050

`Toaster` owns a Radix notification viewport in the shared SSR-safe themed
portal. Its body host can be replaced by a consumer-supplied container.
`Toast` applies its declaration-site theme and per-toast visual style to the
shared surface recipe. Semantic accents use the existing theme tokens across
all six visual styles. Radix handles stacking, live announcements, timeouts,
pause and resume, keyboard access, and dismissal. Consumers own notification
state and can compose title, description, action, and dismissal controls.
See [Toast and Toaster usage](docs/ui/toast.md).

### Feedback and overlay integration examples — UI-051

The [Storybook examples](docs/ui/feedback-and-overlay.md) compose Alert, Spinner,
Dialog, Tabs, and Toast using public UI APIs. A single ThemeProvider supplies the
theme to both the dialog portal and the toaster. The example owns the
simulated save state and keeps the toaster mounted when the dialog closes.

### Component and visual verification — UI-052

The feedback and overlay example uses the Storybook palette for its selected
color mode. The Playwright suite exercises the composed Alert, Spinner,
Dialog, Tabs, and Toast at 320px in all six styles and both color modes.
It checks keyboard focus, pending and retry states, reduced motion, portal
theme inheritance, and scoped axe rules. Windows Chromium snapshots track
the error state for each combination. The existing component suites cover
isolated behaviors, forced colors, and React 19 hydration.

### UI package release — UI-053

UI has its own SemVer version, Changesets configuration, and release
workflow. CI packs on Windows, checks the inventory and records the source
commit and archive integrity. The same candidate is tested on Node 22 and
24 in a clean React 19 consumer, including browser hydration of server-rendered
markup. Windows Chromium compares the existing snapshots. Representative
feedback flows also run in Firefox and WebKit.

Publication uses a manually dispatched main-branch run after candidate
validation and owner approval in the protected npm environment. The release
workflow sends the tested archive to npm and a separate job confirms the
registry integrity and installed exports. See the [release runbook](docs/ui/release.md).
