# @rittick/auth

This private npm workspace establishes the source boundaries for the independently versioned authentication package.

- `src/core` holds portable authentication contracts and policies. It must stay independent of React, Express, Node-only APIs and database clients.
- `src/backend` will integrate with Express 5 and application-owned persistence. It may depend on core.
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
