# @rittick/auth

This private npm workspace establishes the source boundaries for the independently versioned authentication package.

- `src/core` holds portable authentication contracts and policies. It must stay independent of React, Express, Node-only APIs and database clients.
- `src/backend` will integrate with Express 5 and application-owned persistence. It may depend on core.
- `src/frontend` will integrate with React 19 and compose `@rittick/ui`. It may depend on core and must stay independent of backend code.

The source modules are placeholders. AUTH-002 establishes TypeScript, builds, tests and explicit public subpath exports. Optional database adapter subpaths and integration peers will be introduced with the relevant implementations. See [ADR-001](../../docs/adr/ADR-001-package-architecture.md).
