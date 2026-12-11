# Rittick SDK — Codex handover

## 1. Purpose and authority

This document transfers project context from the original ChatGPT-assisted development workflow to Codex. It is a historical onboarding checkpoint, not a replacement for the accepted ADRs or live progress records. The migration is administrative work, not a new master story.

Repository: https://github.com/RittickDatta/rittick-sdk

Default branch: `main`.

Project owner retains architectural approval, PR review and merge authority. Codex implements authorized stories, tests, documents, commits, pushes feature branches and opens PRs. Do not assume access to earlier chats.

## 2. Required reading

Before work, read `AGENTS.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `PROGRESS.md`, `DEVELOPMENT_PROGRESS.md`, the accepted ADRs under `docs/adr/`, and relevant source/configuration files. Inspect Git history and current remote state. The accepted ADRs govern architectural decisions; the roadmap governs story identity and scope; progress records and Git evidence govern lifecycle status. Resolve conflicting instructions with the owner before acting. The proposed ADR-002 draft is not the accepted identity decision.

## 3. Project objective

Build two independently versioned and published open-source npm packages in one npm workspace:

- `@rittick/ui`: React 19 design system with accessible reusable components, brand theming and six visual styles.
- `@rittick/auth`: framework-independent authentication core, Express 5 backend, React frontend using the UI package, optional PostgreSQL/Prisma and MongoDB adapters.

The UI package must not depend on authentication. Authentication core must not depend on React, Express or concrete persistence adapters. Preserve explicit subpath boundaries and independent releases.

## 4. Approved architecture reference

The following is an orientation summary; read the full accepted ADRs for normative requirements.

| ADR     | Subject                                        |
| ------- | ---------------------------------------------- |
| ADR-001 | Package architecture and dependency boundaries |
| ADR-002 | User identity and identifier lifecycle         |
| ADR-003 | Session security and deployment topology       |
| ADR-004 | Persistence adapters and transaction semantics |
| ADR-005 | RBAC, scopes and privilege management          |
| ADR-006 | OTP, registration and recovery policies        |
| ADR-007 | CAPTCHA and abuse protection                   |
| ADR-008 | UI theming and visual-style architecture       |
| ADR-009 | Runtime compatibility, builds and publishing   |
| ADR-010 | Testing, security and release gates            |
| ADR-011 | Story execution and architecture documentation |

### Planned UI architecture

React 19, strict TypeScript, ESM, Tailwind CSS v4 compiled stylesheet distribution without requiring consumer Tailwind, Radix UI primitives, CVA, clsx/tailwind-merge, Lucide, Storybook, Vitest and React Testing Library. No global Preflight. Brand, semantic and visual-style tokens; namespaced CSS variables; nested ThemeProvider, per-component style overrides, portal and SSR support, light/dark/system modes, WCAG 2.2 AA and reduced motion.

Six styles: Claymorphism (default), Neumorphism, Skeuomorphism, Glassmorphism, Cyberpunk and Neubrutalism.

### Planned authentication architecture

Explicit `/core`, `/backend`, `/frontend`, `/adapters/prisma` and `/adapters/mongodb` subpaths. App-owned persistence. Registration supports email-only, phone-only, either or both. Stable UUID user identity, normalized email and E.164 phone identifiers, unique within auth realm. Follow ADR-002 for normalization, verification races and identifier lifecycle.

Argon2id password hashing, opaque 256-bit sessions, secure HttpOnly `__Host-` cookies, CSRF/origin validation, session rotation and revocation. OTPs are single-use, keyed-hash protected, time-limited and rate-limited. For passwordless login, email takes precedence whenever both identifiers exist; no SMS fallback in that case. TOTP and recovery codes, configurable recovery, Turnstile preferred with fail-closed enforcement. Deny-default global and organization-scoped RBAC, tenant isolation, trusted role assignment, last-admin protection, immediate authorization invalidation and atomic audit requirements. Follow the exact policies and transaction guarantees in ADR-002 through ADR-007; this summary is not a security specification.

None of these planned authentication features or UI components should be represented as implemented at the migration baseline.

## 5. Migration baseline

Last verified completion checkpoint from the original workflow (23 November 2026): `5ece913f52109096bae1d186d0cdf27fb8ac89eb`.

https://github.com/RittickDatta/rittick-sdk/commit/5ece913f52109096bae1d186d0cdf27fb8ac89eb

This is a historical reference, not an assertion of current HEAD. Fetch and inspect the latest main before starting.

| Story  | Scope                                       | Status                 |
| ------ | ------------------------------------------- | ---------------------- |
| UI-001 | Initialize repository and npm project       | Completed              |
| UI-002 | Configure strict TypeScript                 | Completed              |
| UI-003 | Configure library build and package exports | Completed              |
| UI-004 | Configure ESLint and Prettier               | Completed              |
| UI-005 | Configure Vitest and React Testing Library  | Planned; next eligible |

Total 195; completed 4; planned 191; in progress 0; verified awaiting completion 0; blocked 0. Completion 2.05%. Stage totals: 56, 25, 39, 19, 56 respectively. Verify live counts against progress records.

UI-004 final implementation: `2366e5bd7f2f3b909c27e42d4b05a2fb0c732fde`.

UI-004 merge: `82f8aeaefca2c577c862150bd09c731e5ce93a2f` (https://github.com/RittickDatta/rittick-sdk/pull/3).

Record the actual UI-004 completion checkpoint SHA and publication evidence in the next applicable documentation checkpoint if not already reconciled. Preserve prior history. Do not create a redundant checkpoint solely to record its own hash.

## 6. Implemented technical baseline

Private ESM npm workspace, `packages/*`, root lockfile, private `@rittick/ui@0.0.0`, React/ReactDOM 19.x peers. Strict TypeScript 5.9.3, ES2022, Bundler resolution for typechecking, NodeNext build, declarations and source maps, clean dist and prepack build. Explicit root export, no CommonJS or private deep imports. Empty public entry point is intentional. CSS export and actual UI components are not yet implemented.

| Development dependency      | Version |
| --------------------------- | ------- |
| typescript                  | 5.9.3   |
| eslint                      | 10.15.0 |
| @eslint/js                  | 10.0.1  |
| @eslint-react/eslint-plugin | 5.30.6  |
| eslint-plugin-react-hooks   | 7.1.1   |
| eslint-config-prettier      | 10.1.8  |
| typescript-eslint           | 8.73.0  |
| prettier                    | 3.10.1  |
| globals                     | 16.5.0  |

ESLint flat config, official React Hooks rules, duplicate Hooks ordering rule disabled, warnings fail lint, separate strict typecheck, Prettier, EditorConfig and Git LF policy (Windows command scripts excepted). Do not revert to unsupported ESLint 9 or incompatible legacy React plugin.

Node runtime release lines 22.x and 24.x; ESLint 10 development tooling requires at least Node 22.13.0 on the 22.x line or supported 24.x. Declared npm baseline 10.9.2; historical local validation used Node 24.16.0/npm 12.2.0. Inspect current manifests and ADR-009 before changing compatibility policy.

Existing commands:

```bash
npm ci
npm run lint
npm run format:check
npm run check:workspace
npm run typecheck
npm run build
npm run check:package
```

Also available: `npm run lint:fix`, `npm run format`. Historical local checks passed, including negative lint/format probes and package inspection. The observed UI tarball contained package.json, dist/index.js, dist/index.js.map and dist/index.d.ts. Independent CI and full Node 22 matrix validation were not established. Read detailed evidence and limitations in DEVELOPMENT_PROGRESS.md. Re-run applicable checks; do not treat historical evidence as current test execution.

## 7. Story execution and human review

Use the original bare story ID, e.g. `UI-005`, as the request and implementation report heading. The owner approved removal of the suffix and one PR per story. Apply the corresponding ADR-011 amendment.

For each authorized story:

1. Verify scope, prerequisites, current progress and previous merge evidence. Check for unexpected changes; never discard user work.
2. Fetch origin, synchronize a clean main checkout with fast-forward-only updates, and create a fresh story branch. Example: `5/rittick-sdk/ui/configure-vitest-and-react-testing-library`.
3. Implement only the story scope. Resolve dependency compatibility without force or legacy peer overrides. Stop for architectural conflicts or missing approved requirements.
4. Run applicable acceptance and regression tests. Review actual diffs, package boundaries and security implications. Follow ADR-010 including applicable coverage, security, accessibility, compatibility and release gates; do not weaken gates or fabricate results.
5. Update PROGRESS.md, DEVELOPMENT_PROGRESS.md and ARCHITECTURE.md as applicable. Record actual evidence, limitations and recovery steps. Use verified status only when applicable criteria pass; record verified status and the explicit completion condition: successful owner merge of this PR and confirmation of the merge. Include all required documentation in this same PR.
6. Commit coherent story-scoped changes, push only the feature branch, and open a PR targeting main. Report URL, commits, tests, acceptance evidence, risks and status. Stop for owner review.
7. Address review findings on the same branch and update the same PR. Re-run relevant checks. Never approve or merge your own PR, force-push, bypass branch protection or push directly to main.
8. After owner merge, verify remote PR merge, synchronize local main and verify merged implementation. Completion is effective upon verified merge of the story PR with all required evidence. Do not create a separate documentation PR or push to main. Reconcile the previous story status, merge SHA and aggregate counts in the next authorized story PR. Until reconciliation, derive effective status from verified merge evidence; do not count unmerged stories. For the final story, the verified merged PR is the final completion evidence; no self-referencing commit is required.

Do not start the next story autonomously. Only completed original IDs count toward 195. Subtasks are not additional stories. Preserve actual Git evidence; a commit cannot contain its own final hash.

## 8. Recovery and safety

If blocked, retain safe partial work and record branch, base SHA, actual changes, commands, results, outstanding criteria, blocker and exact resume steps. Do not silently reset, clean, overwrite or discard unexpected changes. Never expose or commit credentials. Ask for permissions when necessary. If GitHub CLI or network access is unavailable, report the limitation and do not claim a push or PR occurred.

## 9. Initial onboarding task

Read all required files and inspect the current repository, Git status, remote, toolchain and GitHub authentication. Confirm the roadmap has 195 unique IDs and the live progress matches actual merge evidence. Identify conflicting instructions or missing requirements. Report readiness for UI-005. This onboarding task is read-only: do not implement, create branches, commit, push or open PRs until authorized.

UI-005 is the next planned story: Configure Vitest and React Testing Library. Its detailed implementation and acceptance checks must be determined from the approved task, existing code and applicable ADRs, not invented as historical approvals. Wait for the owner to request implementation using `UI-005`.
