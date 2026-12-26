# Rittick roadmap progress

## Roadmap baseline

- Original master roadmap: **195 stories**; no story ID revisions.
- Completed: **86**
- Verified (awaiting completion): **1**
- In progress: **1**
- Blocked: **0**
- Planned: **107**
- Overall completion: **44.10%**

## Current project status

- Repository: https://github.com/RittickDatta/rittick-sdk
- Default branch: `main`
- Accepted ADRs: ADR-001 through ADR-011.
- Last completed story: **AUTH-024 — Implement logout and session revocation**
- Completed supplementary story: **UI-053A — Comprehensive visual-style refinement**.
- UI-053 has shipped. Its manual release record remains outstanding under the
  approved ADR-010 and ADR-011 amendment. Original counts exclude this unresolved
  verification and exclude UI-053A throughout its lifecycle.
- AUTH-025 is verified and awaiting merge.

## Story summary

| Story   | Description                                                                    | Status    |
| ------- | ------------------------------------------------------------------------------ | --------- |
| UI-001  | Initialize repository and npm project                                          | Completed |
| UI-002  | Configure strict TypeScript                                                    | Completed |
| UI-003  | Configure library build and package exports                                    | Completed |
| UI-004  | Configure ESLint and Prettier                                                  | Completed |
| UI-005  | Configure Vitest and React Testing Library                                     | Completed |
| UI-006  | Configure Storybook                                                            | Completed |
| UI-007  | Establish package architecture, public API and visual-style conventions        | Completed |
| UI-008  | Define foundational brand, semantic and visual-style design tokens             | Completed |
| UI-009  | Implement light and dark themes                                                | Completed |
| UI-010  | Implement ThemeProvider and theme/visual-style hooks; Claymorphism default     | Completed |
| UI-011  | Configure Tailwind CSS v4 and compiled CSS distribution                        | Completed |
| UI-012  | Implement styling, variant and visual-style resolution utilities               | Completed |
| UI-013  | Define responsive, accessibility and reduced-motion foundations                | Completed |
| UI-014  | Create component documentation and visual-style showcase template              | Completed |
| UI-015  | Validate package in a clean React consumer application                         | Completed |
| UI-015A | Implement six visual-style token systems and component appearance recipes      | Completed |
| UI-015B | Implement visual-style inheritance, per-component overrides and portal support | Completed |
| UI-015C | Build visual-style showcase, brand consistency and regression tests            | Completed |
| UI-016  | Implement Text and Heading                                                     | Completed |
| UI-017  | Implement Label and Link                                                       | Completed |
| UI-018  | Implement Code, Kbd and Blockquote                                             | Completed |
| UI-019  | Implement Button                                                               | Completed |
| UI-020  | Implement Icon and IconButton                                                  | Completed |
| UI-021  | Implement ButtonGroup and ToggleButton                                         | Completed |
| UI-022  | Implement Box and Separator                                                    | Completed |
| UI-023  | Implement Stack, HStack and VStack                                             | Completed |
| UI-024  | Implement Flex and Grid                                                        | Completed |
| UI-025  | Implement Container and Spacer                                                 | Completed |
| UI-026  | Implement Card and composable subcomponents                                    | Completed |
| UI-027  | Implement Avatar and AvatarGroup                                               | Completed |
| UI-028  | Implement AspectRatio and responsive Image                                     | Completed |
| UI-029  | Implement ScrollArea                                                           | Completed |
| UI-030  | Test and document all atomic primitives and visual styles                      | Completed |
| UI-031  | Implement Field and form composition primitives                                | Completed |
| UI-032  | Implement Input                                                                | Completed |
| UI-033  | Implement PasswordInput                                                        | Completed |
| UI-034  | Implement Textarea and SearchInput                                             | Completed |
| UI-035  | Implement InputGroup and NumberInput                                           | Completed |
| UI-036  | Implement Checkbox and CheckboxGroup                                           | Completed |
| UI-037  | Implement RadioGroup                                                           | Completed |
| UI-038  | Implement Switch                                                               | Completed |
| UI-039  | Implement Select                                                               | Completed |
| UI-040  | Implement Combobox and MultiSelect                                             | Completed |
| UI-041  | Implement Slider and RangeSlider                                               | Completed |
| UI-042  | Implement SegmentedControl and RatingInput                                     | Completed |
| UI-043  | Implement OTPInput and TagInput                                                | Completed |
| UI-044  | Implement form integration examples with React Hook Form and Zod               | Completed |
| UI-045  | Complete form tests, visual-style validation and release readiness             | Completed |
| UI-046  | Implement Alert                                                                | Completed |
| UI-047  | Implement Spinner                                                              | Completed |
| UI-048  | Implement Dialog                                                               | Completed |
| UI-049  | Implement Tabs                                                                 | Completed |
| UI-050  | Implement Toast and Toaster                                                    | Completed |
| UI-051  | Create feedback and overlay integration examples                               | Completed |
| UI-052  | Complete component, accessibility, theme and visual-style testing              | Completed |
| UI-053  | Publish authentication-ready @rittick/ui release                               | Active    |

---

## UI-001 — Initialize repository and npm project

**Status: Completed**

**Completion date:** 2026-11-21

### Git evidence

- Implementation: `a95ff8987d78ce9bd5889f0a8ab1420bb14123b4`
- Initial documentation checkpoint: `db5daa7c592a42849906c9fd238258e09f7b18c9`
- Completion evidence: `9d72c82870b9f057dba42aedcffb9968ed9ab981`
- Final reconciliation: `cd19591b84a16f3346199bf96d5d9ba484eed0fb`

### Implemented scope

- Private ESM npm workspace.
- Root package manifest and lockfile.
- Private `@rittick/ui` workspace placeholder.
- Workspace validation script.
- Architecture and progress documentation.
- Accepted architecture decision records.

### Validation evidence

User's local checkout on 2026-11-21:

- Node.js: `v24.16.0`.
- npm: `12.2.0`.
- `npm ci` — PASS.
- `npm run check:workspace` — PASS.
- Output: `UI-001 workspace checks passed`.

Implementation and documentation commits were verified through GitHub.

GitHub Actions CI was not independently verified.

**Final lifecycle status: Completed.**

---

## UI-002 — Configure strict TypeScript

**Status: Completed**

**Completion date:** 2026-11-21

### Git evidence

- Feature branch: `2/rittick-sdk/ui/configure-strict-typescript`
- Implementation: `8f48a7122a2ea409cc1e0ae0e98b92ba241f45a8`
- Verification documentation: `3b1822692a7b2a5b2794b3527208948e0de7d7a2`
- PR merge: `bf6fa37344fde17b276b934174e5ab3081c45b49`
- Completion documentation: `14d12fca554600663cc9bf266b1c3b167beb2517`
- Conflict resolution: `7ef638013086dc065025eaf11c25e9a2fddb13ae`
- Pull request: https://github.com/RittickDatta/rittick-sdk/pull/1

### Implemented scope

- Exact TypeScript `5.9.3` development dependency.
- Root typecheck command.
- Shared strict compiler configuration.
- UI-specific compiler configuration.
- Temporary TypeScript compilation sentinel.
- Updated dependency lockfile.

### Files changed

- `package.json`
- `package-lock.json`
- `tsconfig.base.json`
- `packages/ui/tsconfig.json`
- `packages/ui/src/typecheck.ts`
- `PROGRESS.md`
- `DEVELOPMENT_PROGRESS.md`

### Validation evidence

User's Git Bash terminal on 2026-11-21:

- `git pull` — PASS.
- `npm ci` — PASS; added 2 packages.
- `npm run check:workspace` — PASS.
- `npm run typecheck` — PASS.
- `git status -sb` — clean working tree.
- TypeScript version `5.9.3` confirmed by user.

### Completion assessment

- [x] UI-001 prerequisite completed.
- [x] Strict TypeScript configuration implemented.
- [x] Compiler version requirement satisfied.
- [x] Clean installation passed.
- [x] Workspace validation passed.
- [x] Typecheck passed.
- [x] Implementation committed and pushed.
- [x] GitHub implementation verified.
- [x] Verification documentation committed.
- [x] Pull request merged into main.
- [x] Completion documentation reconciled.
- [x] Subsequent merge conflict resolved and pushed.

### Test limitations

UI-002 validated the compiler configuration using an empty module.

Actual React components and generated declarations were outside its scope.

GitHub Actions CI was not independently verified.

**Final lifecycle status: Completed.**

---

## UI-003 — Configure library build and package exports

**Status: Completed**

**Verification date:** 2026-11-23

**Completion date:** 2026-11-23

### Git evidence

- Feature branch: `3/rittick-sdk/ui/configure-library-build-and-package-exports`
- Starting main revision: `7ef638013086dc065025eaf11c25e9a2fddb13ae`
- Implementation commit: `68c5440174edebc28bedc04d1ce27d203240b4bd`
- Implementation Part 2: `409f977e053832ef03dfa0a11fb55d0ee22661f2`
- Validated HEAD: `409f977e053832ef03dfa0a11fb55d0ee22661f2`
- Verification documentation: `3723c17b284ac3e455a7136f1361e98dc3e0152f`
- Merge commit: `ec2b5dd90cef21358c37468f5aea865e0ab705a2`
- Completion documentation: `deb40ab9fe76c377e0920259884bf71fb80db7b5`
- Pull request: https://github.com/RittickDatta/rittick-sdk/pull/2
- PR status: Merged.
- Merge timestamp: `2026-11-23T06:12:28Z`.

### Implemented scope

- ESM-only library build using TypeScript.
- NodeNext build configuration.
- JavaScript and TypeScript declaration generation.
- JavaScript source map generation.
- Clean distribution directory before building.
- Explicit root package export.
- React and ReactDOM 19.x peer dependencies.
- Controlled npm package contents.
- CSS side-effect metadata.
- Package validation script.
- Automatic build before npm packing.
- Publishing protection through `private: true`.

### Files changed

- `.gitignore`
- `ARCHITECTURE.md`
- `package.json`
- `package-lock.json`
- `packages/ui/package.json`
- `packages/ui/tsconfig.build.json`
- `packages/ui/src/index.ts`
- `scripts/check-ui-package.mjs`
- Removed: `packages/ui/src/typecheck.ts`

Verification and completion documentation:

- `PROGRESS.md`
- `DEVELOPMENT_PROGRESS.md`
- `ARCHITECTURE.md`

### Validation evidence

User's local Git Bash terminal on 2026-11-23:

- Node.js: `v24.16.0`.
- npm: `12.2.0`.
- TypeScript: `5.9.3`.
- `npm ci` — PASS; added 5 packages.
- `npm run check:workspace` — PASS.
- `npm run typecheck` — PASS.
- `npm run build` — PASS.
- `npm run check:package` — PASS.
- `npm pack --workspace=@rittick/ui` — PASS.
- Tarball inspection — PASS.
- Isolated consumer installation — PASS.
- Packed ESM import — PASS.
- `git diff --check` — PASS.
- `git status -sb` — clean working tree.
- `git rev-parse HEAD` — matched verified GitHub commit.

Package validation output:

`UI-003 package checks passed`

Packed consumer output:

`Packed ESM import passed []`

### Package artifact

- Name: `@rittick/ui`
- Version: `0.0.0`
- Tarball: `rittick-ui-0.0.0.tgz`
- Packed size: 659 bytes.
- Unpacked size: 959 bytes.
- Total files: 4.

Contents:

- `package/package.json`
- `package/dist/index.js`
- `package/dist/index.d.ts`
- `package/dist/index.js.map`

The isolated consumer installation reported zero known vulnerabilities at the time of testing.

### Acceptance checklist

- [x] UI-001 and UI-002 prerequisites verified.
- [x] ESM library build configured.
- [x] JavaScript distribution generated.
- [x] TypeScript declarations generated.
- [x] Source maps generated.
- [x] Explicit package export map configured.
- [x] React 19 peer dependencies configured.
- [x] Workspace validation passed.
- [x] Strict TypeScript validation passed.
- [x] Package validation passed.
- [x] npm tarball generated and inspected.
- [x] Packed ESM consumer import passed.
- [x] Git diff validation passed.
- [x] Working tree clean at validation.
- [x] Implementation committed and pushed.
- [x] GitHub implementation verified.
- [x] Verification documentation committed and pushed.
- [x] Pull request merged into main.
- [x] Merge commit and merged documentation verified.
- [x] Completion documentation committed.

### Test limitations

The public entry point is intentionally empty.

The packed consumer test establishes basic ESM installation and import compatibility, not full React component, browser, SSR, or TypeScript consumer compatibility.

Node.js 22 validation and independent GitHub Actions CI remain unverified.

Local validation used npm 12.2.0, while the declared package manager baseline remains npm 10.9.2.

No package is approved for publication.

### Completion assessment

PR #2 was merged successfully into main on 2026-11-23.

The UI-002 documentation duplicates were removed in the UI-003 verification checkpoint.

**Final lifecycle status: Completed.**

---

## UI-004 — Configure ESLint and Prettier

**Status: Completed**

**Verification date:** 2026-11-23

**Completion date:** 2026-11-23

### Git evidence

- Feature branch: `4/rittick-sdk/ui/configure-eslint-and-prettier`
- Starting main revision: `deb40ab9fe76c377e0920259884bf71fb80db7b5`
- Initial implementation: `71cfecc7dc79f6682a289e9672a06c8c14ebecf9`
- ESLint 10 migration: `f9087a30a4adcd73bc7a0bcc0975b63db7ff988e`
- Final implementation: `2366e5bd7f2f3b909c27e42d4b05a2fb0c732fde`
- Merge commit: `82f8aeaefca2c577c862150bd09c731e5ce93a2f`
- Pull request: https://github.com/RittickDatta/rittick-sdk/pull/3
- PR status: Merged.
- Merge timestamp: `2026-11-23T07:31:51Z`.

GitHub confirmed that all three implementation commits were incorporated into main.

At verification, the feature branch was zero commits ahead and one commit behind main.

### Implemented scope

- ESLint 10 flat configuration.
- JavaScript and TypeScript linting.
- React JSX and TSX validation.
- React Hooks validation across UI source files.
- Explicit any rejection.
- Consistent TypeScript type imports.
- Zero-warning lint validation.
- Prettier 3 formatting.
- ESLint and Prettier compatibility.
- Shared EditorConfig conventions.
- Generated-artifact exclusions.
- Repository-level Git line-ending policy.
- Exact development dependency versions.

### Dependency versions

| Dependency                  | Version |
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

The initial ESLint 9 implementation was replaced after npm reported that the version was no longer supported.

The incompatible legacy React plugin was removed.

Duplicate React Hooks ordering diagnostics were eliminated while retaining the official React Hooks rule.

### Validation evidence

User's local Windows Git Bash terminal on 2026-11-23:

- Node.js: `v24.16.0`.
- npm: `12.2.0`.
- TypeScript: `5.9.3`.
- ESLint: `10.15.0`.
- Prettier: `3.10.1`.
- `npm ci` — PASS; added 162 packages after migration.
- `npm ls --depth=0` — dependency tree inspected.
- `npm run lint:fix` — no errors shown.
- `npm run format` — PASS.
- `npm run lint` — PASS.
- `npm run format:check` — PASS.
- `npm run check:workspace` — PASS.
- `npm run typecheck` — PASS.
- `npm run build` — PASS.
- `npm run check:package` — PASS before final Hooks deduplication.
- `npm pack --workspace=@rittick/ui` — PASS after deduplication.
- Tarball inspection — PASS.

### Behavior tests

| Test                               | Observed result                                    |
| ---------------------------------- | -------------------------------------------------- |
| Explicit any                       | Rejected; exit code 1                              |
| Conditional React Hook             | Rejected; exit code 1                              |
| Missing React list key             | Rejected; exit code 1                              |
| Incorrect formatting               | Rejected; exit code 1                              |
| Formatting correction              | Expected formatted output                          |
| Valid React component              | Accepted; exit code 0                              |
| Duplicate Hooks diagnostic removal | One Hooks error and one state warning; exit code 1 |

### Package artifact

- Name: `@rittick/ui`
- Version: `0.0.0`
- Packed size: 664 bytes.
- Unpacked size: 961 bytes.
- Total files: 4.
- SHA-1: `2a34411f026837344197cf8fc33b00afb912fd8b`

The package contains only the expected manifest and three distribution files.

No development tooling files were included.

### ADR review

The pull request changed formatting in:

- `ADR-002-user-identity-proposed.md`
- `ADR-003-session-security.md`
- `ADR-007-captcha-abuse-protection.md`

GitHub diff inspection confirmed that the changes were formatting-only.

No accepted architectural decisions were amended.

### Acceptance checklist

- [x] UI-001 through UI-003 prerequisites completed.
- [x] ESLint 10 configured.
- [x] Unsupported ESLint 9 replaced.
- [x] Compatible React linting plugin installed.
- [x] React Hooks linting configured.
- [x] Prettier configured.
- [x] Clean dependency installation passed.
- [x] Lint and formatting validation passed.
- [x] Negative and positive behavior tests passed.
- [x] Duplicate Hooks diagnostic removed.
- [x] Previous story regression checks passed.
- [x] Final package generated and inspected.
- [x] Repository line-ending policy committed.
- [x] ADR changes reviewed.
- [x] Implementation committed and pushed.
- [x] GitHub implementation verified.
- [x] Pull request merged into main.

### Verification limitations

- Node.js 22 execution has not been verified.
- ESLint 10 requires Node.js 22.13.0 or later within the Node.js 22 development line.
- The published package runtime compatibility policy remains unchanged.
- Local npm version differs from the declared npm baseline.
- Independent GitHub Actions CI success is not established.
- GitHub combined commit status reported zero individual statuses.
- Final local Git attribute and whitespace-check outputs were not supplied.
- The final package-check script output after Hooks deduplication was cropped.
- Local validation was not explicitly tied to the final commit using a captured HEAD command.
- No independent post-merge test execution is claimed.

### Completion assessment

The story's implementation and merge have been verified.

The supplied local evidence establishes the intended linting and formatting behavior.

No known functional blocker remains.

The completion documentation was published on `main` as `5ece913f52109096bae1d186d0cdf27fb8ac89eb` and verified against live GitHub `main`.

**Final lifecycle status: Completed.**

---

## UI-005 — Configure Vitest and React Testing Library

**Status: Completed on 2026-12-11.**

The owner merged [PR #4](https://github.com/RittickDatta/rittick-sdk/pull/4) into `main` at
`39b5cfc6d59194725530070b9880f80cc1fb788e`. The verified implementation is
`cbb44f7a396f69550285b632a74279c9f82a1385`. Both UI tests and the workspace check passed
on the synchronized merge commit.

- UI-001 through UI-004 prerequisites verified. UI-004 merged through PR #3 and its completion checkpoint is published.
- Added a strict TypeScript UI test harness using Vitest, jsdom, React Testing Library, jest-dom, explicit cleanup, and V8 coverage.
- Two tests verify React rendering, click-driven state updates, accessible queries and matchers, and DOM cleanup.
- Workspace, lint, typecheck, build, package validation, and packed file list checks passed. See `DEVELOPMENT_PROGRESS.md` for commands and limitations.

## UI-006 — Configure Storybook

**Status: Completed on 2026-12-11.**

The owner merged [PR #5](https://github.com/RittickDatta/rittick-sdk/pull/5) into `main` at
`5d9611b1d328c53f9da4b51bb83a952cc49a2a7a`. Its tree matches the verified implementation
`5f4372e1498ae9f2b21b49df35b1a8dbcb85aa46`.

- Storybook starts on the workspace's React/Vite stack and generates a static catalog. A tooling
  story under `packages/ui/src` renders in the static preview.
- Storybook startup, static build, and UI-001 through UI-005 regressions passed on Node 22.13.0
  and 24.16.0. The packed UI artifact matched UI-005 and imported successfully in a clean consumer.

## UI-007 — Establish package architecture, public API and visual-style conventions

**Status: Completed on 2026-12-11.**

The owner merged [PR #6](https://github.com/RittickDatta/rittick-sdk/pull/6) into `main` at
`72d383912f88fc1180c1a02c9d721b5e144054ff`. Its tree matches the verified implementation
`14cf385d7aca08594c4bd117f9bf879943e4e4e0`.

- Documented source layout, dependency direction, explicit ESM and TypeScript exports, and
  visual-style conventions in `ARCHITECTURE.md`. The workspace README links to the conventions.
- The package build, export map, and packed contents continue to satisfy the existing validation
  checks. The runtime theme features and stylesheet follow in their own stories.

## UI-008 — Define foundational brand, semantic and visual-style design tokens

**Status: Completed on 2026-12-11.**

The owner merged [PR #7](https://github.com/RittickDatta/rittick-sdk/pull/7) into `main` at
`1db65d69dddb01bdd6672dfe961ba03d1f705f74`. Its tree matches the verified implementation
`5ab20bc7d28b3c78ab7e7129e9a6877ffa40661a`.

- Added independent typed defaults for brand identity, semantic color roles, and the foundational
  visual appearance. The default visual tokens are a Claymorphism baseline.
- Three token tests and both existing React tests passed. The build emits the internal token
  module and its declarations. The package check verifies the existing root export and rejects
  deep imports into the token module.

## UI-009 — Implement light and dark themes

**Status: Completed on 2026-12-11.**

The owner merged [PR #8](https://github.com/RittickDatta/rittick-sdk/pull/8) into `main` at
`aca5207496de2cb522547f66a71ab5047db616a8`. Its tree matches implementation
`73500b8a082984b8815d7d81550c0e706d831964`.

- Defined complete light and dark semantic palettes. Light preserves the foundational colors,
  and both modes use the same semantic roles independently of the brand and visual-style layers.
- Three Node tests cover palette mapping, luminance direction, and token-pair contrast. The build
  emits the palette module and its declarations. The export map keeps the palettes internal.

## UI-010 — Implement ThemeProvider and theme/visual-style hooks; Claymorphism default

**Status: Completed on 2026-12-11.**

The owner merged [PR #9](https://github.com/RittickDatta/rittick-sdk/pull/9) into `main` at
`6e911c81750efbdfdf3315ab8ffbfa77685cd068`. Its tree matches implementation
`ecb59c60e21515eff11825412159f126afdc74cc`.

- Exported `ThemeProvider`, `useTheme`, and `useVisualStyle` from the public ESM root. Claymorphism
  is the default, and nested providers inherit independent token and preference layers.
- Explicit modes and system mode have deterministic SSR behavior. Tests cover system preference
  changes, hydration, and listener cleanup. A packed consumer verified the public API in
  native Node ESM and resolved its types in NodeNext and Bundler modes.

## UI-011 — Configure Tailwind CSS v4 and compiled CSS distribution

**Status: Completed on 2026-12-11.**

The owner merged [PR #10](https://github.com/RittickDatta/rittick-sdk/pull/10) into `main` at
`540fb9d78c33a4c6f529605048f4e18b58ba6bcd`. The merged tree matches implementation
`aa4c4d99b3624bdb80de170fafd3341dd6c3dd77`.

- The UI build and prepack compile and export `@rittick/ui/styles.css`, with a declaration for
  TypeScript side-effect imports. Tailwind CSS v4 is a development tool.
- The packed stylesheet retains a scoped base rule and omits global Preflight. A clean Vite
  consumer imported it without Tailwind and verified scoped styles and unchanged unrelated
  elements in headless Edge.

## UI-012 — Implement styling, variant and visual-style resolution utilities

**Status: Completed on 2026-12-11.**

The owner merged [PR #11](https://github.com/RittickDatta/rittick-sdk/pull/11) into `main` at
`a21bc035f4c76b83eca21ed93ee60e70636a841e`. The merged tree matches implementation
`f4c09dc0b66953b2f20195c2b22c6218518d6992`.

- Added internal class merging, typed variants, and recipe selection based on the existing
  visual-style precedence. A missing recipe uses the component's Claymorphism recipe.
- Six new tests cover class conflicts, default and compound variants, provider inheritance,
  component overrides, and recipe fallback. The public ESM and CSS export paths are unchanged.

## UI-013 — Define responsive, accessibility and reduced-motion foundations

**Status: Completed on 2026-12-11.**

The owner merged [PR #12](https://github.com/RittickDatta/rittick-sdk/pull/12) into `main` at
`be1a3c645a320b01d17c6ad2ba448f512ee949bb`. Its tree matches the verified implementation
`b95c18ebc2d3f7781d412af92e72d42bf471e0b3`.

- Added opt-in responsive gutters, keyboard focus and forced-colors rules, minimum target
  size, and system or explicit reduced-motion handling.
- A packed Vite consumer verified those rules in headless Edge, including nested motion preferences
  and isolation from unrelated styles. The package check verifies the compiled rule scopes.

## UI-014 — Create component documentation and visual-style showcase template

**Status: Completed on 2026-12-11.**

The owner merged [PR #13](https://github.com/RittickDatta/rittick-sdk/pull/13) into `main` at
`ac2c3e727bc63aa0af13c5bf9927f0c1d9df5caa`. Its tree matches the verified implementation
`08b0f4e0296547a68aa1cbdf524491fa04026cc7`.

- Added a reusable component documentation template and a Storybook comparison template.
  Light and Dark stories demonstrate the same fixture under all six style scopes.
- Template tests verify both modes and independent style contexts. The Storybook catalog
  discovers both stories, and the UI tarball remains unchanged.

## UI-015 — Validate package in a clean React consumer application

**Status: Completed.**

- Added a repeatable check that packs the UI library and installs it in a React 19 and Vite app
  outside the workspace.
- The clean consumer verified public imports and declarations, shared React peers, theme
  switching, nested style selection, the scoped CSS, keyboard focus, and 320px reflow.
- PR #14 merged at `764c96fe572a4ba2672b6b7111107f6405b5b447`. The merged tree matches the verified implementation `24594c9596b7b788f9dddb4bbd6b56b53c5f84eb`.

## UI-015A — Implement six visual-style token systems and component appearance recipes

**Status: Completed.**

- Added six opt-in style token sets and shared appearance recipes for surfaces, controls, and fields.
- Storybook uses the compiled stylesheet with the same recipes in light and dark modes.
- PR #15 merged at `4443f96c46af03d85751616a1efa14d9f82bab2b`. Its tree matches implementation `f7441d509bef0185a069b5a6fdf8ad050142bf4f`.

## UI-015B — Implement visual-style inheritance, per-component overrides and portal support

**Status: Completed.**

- Added internal theme scope attributes and a themed portal for the default body or a custom host.
- The React theme and portal-local CSS values stay synchronized when theme preferences change.
- PR #16 merged at `8d5c15067fb3bfe4174f09954b4db3c4eec63091`. Its tree matches implementation `fbee56063efb863306c2d0ce59f011c7e331343a`.

## UI-015C — Build visual-style showcase, brand consistency and regression tests

**Status: Completed.**

- Expanded Storybook with default and custom brand comparisons in light and dark modes.
- Added Playwright visual baselines and browser checks for all six styles.
- PR #17 merged at `4a56f4d1b5bc890784513aeabc4520093fc4f694`. Its tree matches implementation `f0f38ce85a9a33f340b67694bdb6a48249ccba06`.

## UI-016 — Implement Text and Heading

**Status: Completed.**

- Added native Text and Heading primitives with themed styles, independent sizing, and forwarded attributes and refs.
- PR #18 merged at `86f4f5ad09248645780e8f524881c9faf575a184`. Its tree matches implementation `6ec41a9b20707622b86577813babaa860a5449a6`.

## UI-017 — Implement Label and Link

**Status: Completed.**

- Added native label association and anchor navigation with scoped theme styling and keyboard focus.
- PR #19 merged at `cb328535b2625bbea7a1a98c07020271afea7bb8`. Its tree matches implementation `1aea14123c8fa055bfc36f524ebe025ca6729692`.

## UI-018 — Implement Code, Kbd and Blockquote

**Status: Completed.**

- Added native Code, Kbd, and Blockquote elements with themed typography and forwarded attributes and refs.
- PR #20 merged at `c009766a855c994cf1ce74ea763e992a4406a0ca`. Its tree matches implementation `48c346bf04a9bee4060fdac09092f2161d237843`.

## UI-019 — Implement Button

**Status: Completed.**

- Added native Button with shared appearance recipes, solid and outline variants, three sizes, and disabled and loading states.
- PR #21 merged at `d6f2e89ee0145bbc8ae32e7a85107365d2307721`. Its tree matches final review commit `a3d344bceae53240ddb8c1140b92458d90e192ba`.

## UI-020 — Implement Icon and IconButton

**Status: Completed.**

- Added a decorative or labeled SVG primitive and a named, square icon action that composes Button.
- PR #22 merged at `836c5bb558652dec92ede2b3f813b3bb8212cbdc`. Its tree matches implementation `98b2d5e3b626a16a9b2431e009873e3b96675567`.

## UI-021 — Implement ButtonGroup and ToggleButton

**Status: Completed.**

- Added named horizontal and vertical button groups and toggles with native activation and controlled or uncontrolled pressed state.
- PR #23 merged at `0a7fdde4af2df00c59b5120f4060b6a5b0430ee5`. Its tree matches implementation `5bad0e3247a3d01f0aa58a131c82ed76cd5a15b0`.

## UI-022 — Implement Box and Separator

**Status: Completed.**

- Added a semantic layout wrapper with padding presets and a native separator with two orientations.
- PR #24 merged at `df9981aaa8db30236686ff98acb377719d1a3c77`. Its tree matches implementation `298c9a9500df7bc38f2d758346a648cf279c2cb7`.

## UI-023 — Implement Stack, HStack and VStack

**Status: Completed.**

- Added Box-based stack primitives with fixed-axis variants, spacing presets, and optional wrapping.
- PR #25 merged at `c5ad27a70c3c74f45103ee90e39c28a87652ecf0`. Its tree matches implementation `7716689da4baf10c29073316cfbddcb6b304151d`.

## UI-024 — Implement Flex and Grid

**Status: Completed.**

- Added Flex alignment and wrapping and Grid track configuration, with shared spacing and native element semantics.
- PR #26 merged at `f104954b52bfbc587bb641fd359781997ebdfdf1`. Its tree matches final reviewed implementation `3249c6057afc78ec9a22ff4f94c25f9630c132b9`.

## UI-025 — Implement Container and Spacer

**Status: Completed.**

- Added centered containers with width presets and responsive gutters and decorative fixed or flexible spacers.
- PR #29 merged at `9fbc472391b78d753b5ac3becbaaf8b3e7a1588e`. Its tree matches implementation `2e24afd451d519bb94989367976723b6ae9f974d`.

## UI-026 — Implement Card and composable subcomponents

**Status: Completed.**

- Added Card and optional header, title, description, content, and footer components.
- PR #30 merged at `3835181542969eb08af445fdbfd5f1fd1c29bc6f`. Its tree matches implementation `36a32215ce476c0f3be46396ea7450e16a70f24c`.

## UI-027 — Implement Avatar and AvatarGroup

**Status: Completed.**

- Added named avatars with image and initials fallback and wrapping groups with accessible overflow.
- PR #31 merged at `94cfc312032dd3298ee2ac3f6f3ff29da305649a`. Its tree matches implementation `2330ab6816d7f806132192674c51c36c90624420`.

## UI-028 — Implement AspectRatio and responsive Image

**Status: Completed.**

- Added a CSS ratio frame and a native responsive image component.
- PR #32 merged at `a48c51719f3183f131a9d93bb246a776b8e53f13`. Its tree matches implementation `6835ae6a28a86689d08e2fe01cdc8062fad27b27`.

## UI-029 — Implement ScrollArea

**Status: Completed.**

- Added a focusable native scrolling viewport with axis selection.
- PR #33 merged at `70f433911f2b19a02279cd3ef2ba797e6e0b86b7`. Its tree matches implementation `d60a94759592821d3016e6d8fce8e2d1b302a82f`.

## UI-030 — Test and document all atomic primitives and visual styles

**Status: Completed.**

- Added the atomic primitives gallery, browser coverage, and documentation index.
- PR #34 merged at `cf0b6be821b20ab04c82d75e029d2b372db8acad`. Its tree matches implementation `72736b879169d0d5f1a40bffecfed7c73a921eba`.

## UI-031 — Implement Field and form composition primitives

**Status: Completed.**

- Added Field control associations and native Fieldset grouping.
- PR #35 merged at `b190fb1d4f6ea25907f22ad29462fa8f603bbbca`. Its tree matches implementation `b56421aa6c14164dfa36f32c1bb4eee3fb623c0d`.

## UI-032 — Implement Input

**Status: Completed.**

- Added a themed native input that composes with Field.
- PR #36 merged at `2ed343e6fccd914a29cbcfd73a3356596a7469ba`. Its tree matches implementation `52bb0e367436a8f77461eacc2845346ad45744db`.

## UI-033 — Implement PasswordInput

**Status: Completed.**

- Added a masked input with a keyboard-accessible visibility button.
- PR #37 merged at `4c67567ed4ddef3526d1a91a8eed49aa1eac7edc`. Its tree matches implementation `41aa2b38f6bc35e0cb2a6e16fd786ccc10ecb195`.

## UI-034 — Implement Textarea and SearchInput

**Status: Completed.**

- Added themed native multiline and search controls.
- PR #38 merged at `79053ec2784796d8b533eda25fe95555c5b98f6f`. Its tree matches implementation `44b9680c2cf888e192e6407f85982e1b6bb3e410`.

## UI-035 — Implement InputGroup and NumberInput

**Status: Completed.**

- Added a layout for input add-ons and a themed native numeric control.
- PR #39 merged at `0a23071fe8311ab7fa0f12ef3d477917a7dbe192`. Its tree matches implementation `7f105a3ff0ccbc59645434a79410107e69334531`.

## UI-036 — Implement Checkbox and CheckboxGroup

**Status: Completed.**

- Added native checkbox states and fieldset-based grouping with a shared form name.
- PR #40 merged at `eb6e748c13a5281b19217a7b0540099d29e6df04`. Its tree matches implementation `a1adbdb68c8695b1fa456205a0fd598d3098401d`.

## UI-037 — Implement RadioGroup

**Status: Completed.**

- Added a named group and native radio items for single selection.
- PR #41 merged at `7d705982f814c0ef980413a4250ef0516d78d7f4`. Its tree matches implementation `4f816cfcc36349baae8aaf6592311e228874c6e3`.

## UI-038 — Implement Switch

**Status: Completed.**

- Added a native input with switch semantics and a themed track.
- PR #42 merged at `ffdd9649a22d0db213cc469c28bda112c701bdc1`. Its tree matches implementation `6fdd08f51664641d8c7a1fbe618d080f1256f94b`.

## UI-039 — Implement Select

**Status: Completed.**

- Added a themed native single-selection control.
- PR #44 merged at `452b2c6f57de870a00ef3d3a64327756eda9c0aa`, matching implementation `cdf799a5d0f1a8f82ea0ae6fa24c7de7103d6477`.

## UI-040 — Implement Combobox and MultiSelect

**Status: Completed.**

- Added a filterable Combobox and a native MultiSelect.
- PR #45 merged at `e4b07122a361347522b47c287a85d598d47c8422`, matching implementation `1d78d92632acfef5eab72e29e44766f79201c815`.

## UI-041 — Implement Slider and RangeSlider

**Status: Completed.**

- Added a themed native Slider and ordered, labeled range bounds.
- PR #46 merged at `bc75e8777891eee87495717b658ac25587e35986`, matching implementation `b9baf8c8b87eb10141fdf6b4bd2ca2159dae29bb`.

## UI-042 — Implement SegmentedControl and RatingInput

**Status: Completed.**

- Added segmented choices and a five-point rating control.
- PR #47 merged at `b96a70d8128d0b4f5ef655a07fb210937cc8dba6`, matching implementation `9ce5042ee2fa8655458e0b6a1d2af6d5ce595168`.

## UI-043 — Implement OTPInput and TagInput

**Status: Completed.**

- Added numeric text code entry and editable tags with repeated form values.
- All 144 unit and server-rendering tests and all 77 Chromium tests passed. The package and packed React consumer checks passed.
- PR #48 merged at `4fca79d6860532a8817e94171c56326eeb15fdb6`, matching implementation `faf8a6a81a2d299d45e6f2ea2311b156a18d2d4f`.

## UI-044 — Implement form integration examples with React Hook Form and Zod

**Status: Completed.**

- Added a Storybook project form demonstrating `register`, `Controller`, and schema validation.
- All 144 unit and server-rendering tests and all 78 Chromium tests passed. The package and packed React consumer checks passed.
- [PR #49](https://github.com/RittickDatta/rittick-sdk/pull/49) merged at `33d47bfe812dc5a44d4044b074d39033f12f9092`, with the same tree as implementation `11f652dbf0f345f01b8f103187ab7be288f15a8c`.

## UI-045 — Complete form tests, visual-style validation and release readiness

**Status: Completed.** [PR #50](https://github.com/RittickDatta/rittick-sdk/pull/50) merged on 2026-12-19 at `8f610ca3cc080c53ef4f2c0c64571d011b0fb26e`. Its tree matches implementation `4e9d731d1ed748fd2fec061f81940f8f0677bf28`.

- Form validation, focus, submission, and reset passed across six styles in
  both modes in Chromium, Firefox, and WebKit. The Windows Chromium
  screenshots and the packed React consumer checks passed.
- Completion becomes effective on verified merge of the story PR.

## UI-046 — Implement Alert

**Status: Completed.** [PR #51](https://github.com/RittickDatta/rittick-sdk/pull/51) merged on 2026-12-19 at `e75fcc99fc10681198a024f40ad77cf61d63ff3a`. Its tree matches implementation `4b02b6fb1d273ec8483f9ac658d94e415bd8275f`.

- Added themed inline alerts with four tones and opt-in live-region roles.
- Passed 147 unit and server-rendering tests on Node 22 and 24, 85 Chromium
  tests, and six targeted cross-browser cases. The packed React consumer passed
  on both Node versions.
- Completion becomes effective on verified merge of the story PR.

## UI-047 — Implement Spinner

**Status: Completed.** [PR #52](https://github.com/RittickDatta/rittick-sdk/pull/52) merged on 2026-12-19 at `a07df342fc1c80f7b3b4c7aa0614f082664b0518`. Its tree matches implementation `b9b851b67c6bb073c379b5ebb21a0a776a9e58d3`.

- The themed Spinner offers three sizes, optional status semantics, reduced motion,
  and forced-colors support.
- Passed 150 unit and server-rendering tests on Node 22 and 24, 87 Chromium
  tests, and six targeted cross-browser cases. Packed React consumer checks
  passed on both Node versions.
- Completion becomes effective on verified merge of the story PR.

## UI-048 — Implement Dialog

**Status: Completed.** [PR #53](https://github.com/RittickDatta/rittick-sdk/pull/53) merged on 2026-12-19 at `8dbb14ea6e6ab0d9edcbe289c0f417683268c222`. Its tree matches implementation `e53beb43bd98fab98f680b1b5ae67410d794e595`. Local main was fast-forwarded.

- Added a Radix-based modal Dialog with themed portals, controlled and
  uncontrolled state, and keyboard focus containment and restoration.
- Passed 153 unit and server-rendering tests on Node 22 and 24, 90 Chromium
  tests, and nine targeted browser cases. The packed React consumer passed
  on both Node versions.
- Completion becomes effective on verified merge of the story PR.

## UI-049 — Implement Tabs

**Status: Completed.** [PR #54](https://github.com/RittickDatta/rittick-sdk/pull/54) merged on 2026-12-19 at `242ee8bb761e95d7d2a214cd13e6c943c5dc0348`. Its tree matches verified implementation `c9cb12ce4f3c24702e6b2d81d3c22a75f0a6d176`. Local main was fast-forwarded. See [Tabs usage](docs/ui/tabs.md).

- Passed 155 unit and server-rendering tests on Node 22 and 24, 92 Chromium
  cases, six targeted cross-browser cases, and both packed consumer runs.
- Completion becomes effective on verified merge of the story PR.

## UI-050 — Implement Toast and Toaster

**Status: Completed.** [PR #55](https://github.com/RittickDatta/rittick-sdk/pull/55) merged on 2026-12-19 at `b769b7b3e440fa200dffad362f5dcafb7e543849`. Its tree matches verified implementation `852e82fd47f009b20ca501c81f2dd90fc479d4fa`. See [Toast and Toaster usage](docs/ui/toast.md).

- Adds themed notifications with controlled or uncontrolled state, timing,
  accessible announcements, keyboard dismissal, actions and a configurable
  portal host.
- Passed 160 Vitest cases on Node 22 and 24, 95 Chromium cases, nine targeted
  browser cases, and both packed React consumer runs.
- Completion took effect on verified merge of PR #55.

## UI-051 — Create feedback and overlay integration examples

**Status: Completed.**
See [Feedback and overlay integration](docs/ui/feedback-and-overlay.md).

- Storybook demonstrates keyboard review and cancellation, pending feedback,
  inline failure and retry, and a dismissible success notification.
- Both example flows passed in Chromium, Firefox, and WebKit.
- Completion took effect on verified merge of [PR #56](https://github.com/RittickDatta/rittick-sdk/pull/56) at `1ad2b4016fae428ec5937d2230f7d380d1549104`.

## UI-052 — Complete component, accessibility, theme and visual-style testing

**Status: Completed.** Built on verified UI-051 merge
`1ad2b4016fae428ec5937d2230f7d380d1549104`.

- The feedback and overlay test matrix combines six visual styles and two
  color modes, with keyboard, theme, accessibility, and 320px reflow checks.
- The example applies the correct Storybook palette for its mode. Twelve
  Windows Chromium snapshots cover the inline error state.
- All 109 Chromium cases and 14 targeted cases each in Firefox and WebKit
  passed. All 160 Vitest cases passed on Node 22 and 24.
- Completion took effect on verified merge of [PR #57](https://github.com/RittickDatta/rittick-sdk/pull/57)
  at `608e2e9ef6902194e7947445de40514b2b7864b1`.

## UI-053 — Publish authentication-ready @rittick/ui release

**In progress — release verified, historical manual review outstanding.**
[PR #58](https://github.com/RittickDatta/rittick-sdk/pull/58) merged at
`4fd278287a972bf4caed7ef2fd006250fa0268fb`. The published 0.1.0 and 0.1.1
archive hashes matched the candidates and both passed clean registry installation
and export checks. The owner will review the missing historical accessibility
evidence after UI-109. The sequencing amendment permits UI-053A without
certifying an unobserved manual result.

## Implementation boundaries

The completed foundation provides:

- npm monorepo initialization.
- UI workspace package.
- Strict TypeScript configuration.
- Workspace validation.
- UI typechecking.
- ESM library build.
- Explicit package exports.
- Declaration and source map generation.
- Package validation.
- Packed ESM consumer smoke test.
- ESLint 10 code quality tooling.
- React and React Hooks linting.
- Prettier formatting.
- EditorConfig conventions.
- Git line-ending normalization policy.
- UI test harness for Vitest and React Testing Library.
- React/Vite Storybook with a tooling story and static build.
- Foundational brand, semantic, and visual-style token defaults.
- Internal light and dark semantic palettes.
- Public ThemeProvider and hooks with visual-style precedence and system mode.
- Tailwind CSS v4 build and compiled CSS distribution.
- Internal class, variant, and visual-style recipe utilities.
- Responsive, keyboard-focus, target-size, and reduced-motion CSS foundations.
- Component documentation and light/dark visual-style comparison templates.
- Standalone packed React consumer check.

Not yet implemented:

- Authentication workflows and integrations.
- Authentication package release workflows.

## UI-053A — Comprehensive visual-style refinement across existing UI components

**Completed · supplementary · excluded from original story totals.** The owner
approved the [scope and acceptance criteria](docs/stories/UI-053A.md).
The owner authorized implementation on `53a/rittick-sdk/ui/refine-visual-styles` from `e06cb2268297d949e37c935d4127fa24958fddad` under the ADR-011 sequencing amendment.
Implementation `0ce3a3104178247f7a57b12f4d9b9fd506c19a8e` merged in [PR #63](https://github.com/RittickDatta/rittick-sdk/pull/63)
at `d26696a01b330d735cf8e6e932384a48eff32df2`. The owner confirmed review and cleared AUTH-001 to proceed. See [verification and recovery](DEVELOPMENT_PROGRESS.md#ui-053a--implementation-checkpoint).
The owner did not report individual manual keyboard or assistive technology results.

## AUTH-001 — Initialize authentication repository, workspace and package architecture

**Completed.** Added the private `@rittick/auth` workspace and established the
core, backend and frontend source boundaries. [PR #65](https://github.com/RittickDatta/rittick-sdk/pull/65)
merged at `66481f5510573806b8e83d0e03e714708f8388fc`.

## AUTH-002 — Configure TypeScript, build, testing and subpath exports

**Completed.** Adds the strict TypeScript build, Node tests and three explicit
ESM subpaths. [PR #66](https://github.com/RittickDatta/rittick-sdk/pull/66)
merged at `07bf31f031b252f88fe8d295d269f79f36304b3d`.

## AUTH-003 — Define authentication domain types and entities

**Completed.** Core exports portable account identity and
lifecycle types. Packed auth checks and 162 tests passed on Node 22 and 24.
[PR #67](https://github.com/RittickDatta/rittick-sdk/pull/67) merged at
`158d75f657b5e357cc868e0b4a597e3ec53319eb`.

## AUTH-004 — Define user, credential, session and token contracts

**Completed.** The packed core subpath exposes read-only user,
password credential, session and token contracts. Packed checks and 162 tests
passed on Node 22 and 24. [PR #68](https://github.com/RittickDatta/rittick-sdk/pull/68)
merged at `62eda2d9600fe7b65df87725c1210446cf74dc51`.

## AUTH-005 — Define configuration schemas and environment validation

**Completed.** Core validates registration and session policy.
Backend validates environment settings, origins and cookie configuration.
Packed auth checks and 198 tests passed on Node 22 and 24.
[PR #69](https://github.com/RittickDatta/rittick-sdk/pull/69) merged at
`3b199b811ae45ed6b0c472160cc5ab01c5052d5b`.

## AUTH-006 — Define standardized authentication errors and result types

**Completed.** Core exposes shared error codes and a typed
operation result. Packed declaration checks and 198 regression tests passed
on Node 22 and 24. [PR #70](https://github.com/RittickDatta/rittick-sdk/pull/70)
merged at `524a9e75538b4389697a843e6c1bc70f2f356e49`.

## AUTH-007 — Define persistence and transaction adapter interfaces

**Completed.** Core defines storage-neutral repository,
transaction and atomic command contracts. Packed declaration checks and 198
regression tests passed on Node 22 and 24. [PR #71](https://github.com/RittickDatta/rittick-sdk/pull/71)
merged at `e309b4648bd81d1d893e55fbc100c461272275b4`.

## AUTH-008 — Define password hashing and verification interfaces

**Completed.** Core exports the type-only `PasswordHasher` contract. Packed
declaration checks passed on Node 22 and 24. [PR #72](https://github.com/RittickDatta/rittick-sdk/pull/72)
merged at `b80ad68199a825e2da01a6fa43d02025c3fbaf67`.

## AUTH-009 — Define token generation, hashing and expiration utilities

**Completed.** Core generates and hashes opaque bearer tokens and evaluates
expiration against explicit timestamps. Packed checks and 219 tests passed
on Node 22 and 24. [PR #73](https://github.com/RittickDatta/rittick-sdk/pull/73)
merged at `7a78c1be43176d5c443df69c38e4d240fc2dc748`.

## AUTH-010 — Define email delivery and template adapter interfaces

**Completed.** Core defines type-only email template and
delivery adapters. Packed checks and all 219 regression tests passed on Node
22 and 24. [PR #74](https://github.com/RittickDatta/rittick-sdk/pull/74)
merged at `0dcbe4df3515b8732b18b9fd5ffd5f18207d770a`.

## AUTH-011 — Define authentication events, hooks and audit contracts

**Completed.** Core defines typed authentication observations, hooks and
transactional audit records. Packed auth checks and all 219 regression tests
passed on Node 22 and 24. [PR #75](https://github.com/RittickDatta/rittick-sdk/pull/75)
merged at `64cc78a618a8b0f7c13b8fc20d739c35eb0ea228`.

## AUTH-012 — Implement shared validation schemas

**Completed.** Core adds shared input schemas and validates
registration identifier presence for all four modes. Packed auth checks and
all 228 tests passed on Node 22 and 24.
[PR #76](https://github.com/RittickDatta/rittick-sdk/pull/76) merged at
`4b4f5d830ab95b93f12aafc8a29b8f0aca4e0f65`.

## AUTH-013 — Implement authentication policy and security utilities

**Completed.** Core computes session deadlines, rejects
ineligible timing snapshots and caps renewal at the existing absolute
deadline. Packed auth checks and all 235 tests passed on Node 22 and 24.
[PR #77](https://github.com/RittickDatta/rittick-sdk/pull/77) merged at
`e019bc1ebecdbe5f7026ca29f56398677e11efe7`.

## AUTH-014 — Test framework-independent core contracts and utilities

**Completed.** Strict TypeScript checks cover the transaction,
challenge, session renewal and audit contracts. A Node test covers renewal
through absolute expiry and rejection after revocation. All 239 regression
tests and configured coverage thresholds passed on Node 22 and 24.
[PR #78](https://github.com/RittickDatta/rittick-sdk/pull/78) merged at
`72befa7376e9ec553ed94706e14fe43824896aec`.

## AUTH-015 — Finalize and validate @rittick/auth/core exports

**Completed.** The packed core consumer validates the
documented ESM and TypeScript surface, private imports, dependency isolation
and config-only tree-shaking on Node 22 and 24. All 239 regression tests passed
on both runtimes. [PR #79](https://github.com/RittickDatta/rittick-sdk/pull/79)
merged at `d2e6c19ae11d1536a9f65671ec53541dc0cc3383`.

## AUTH-VERIFY-001 — Define registration policies

**Completed.** The core verification policy passed all four
modes across all combinations of verified contacts. All 245 tests and packed
auth checks passed on Node 22 and 24. [PR #80](https://github.com/RittickDatta/rittick-sdk/pull/80)
merged at `da01497eb87ae8247e99ddbbe235acef2773b849`.

## AUTH-VERIFY-002 — Normalize identity identifiers and model verification states

**Completed.** Core normalizes email and phone identifiers and
models per-contact verification state. All 266 tests and packed auth checks
passed on Node 22 and 24. [PR #81](https://github.com/RittickDatta/rittick-sdk/pull/81)
merged at `91dd7a0db5f283da7ca40ac22f2cef7ca58e2ee8`.

## AUTH-VERIFY-003 — Implement secure OTP generation, hashing, expiration and validation

**Completed.** [PR #82](https://github.com/RittickDatta/rittick-sdk/pull/82)
merged at `4683b02be6afdc980304cfdecc9a3ae3c21ea207`. The merge tree matches
implementation `cd4118669c395762637a6a0082579f8d2d97b481`. All 292 tests and
packed auth checks passed on Node 22 and 24 before merge.

## AUTH-RECOVERY-003 — Implement configurable multi-step recovery policies

**Completed.** [PR #83](https://github.com/RittickDatta/rittick-sdk/pull/83)
merged at `27c334969987111872efbdad087c9028126473c9`. Its tree matches
implementation `481d120d262750a7b91558bc916461080600bece`. All 316 tests and
packed auth checks passed on Node 22 and 24 before merge.

## AUTH-OTP-001 — Define passwordless OTP login policies and channel resolution

**Completed.** Core resolves passwordless OTP login
channels only after explicit opt-in and enforces verified email priority.
All 334 tests and packed auth checks passed on Node 22 and 24.
[PR #84](https://github.com/RittickDatta/rittick-sdk/pull/84) merged at
`91a7787904d7e02433c7697e27ad9bcf5070e127`. Its tree matches implementation
`b11c54aec12f3a7ed52677adeaccb33e203ee55b`.

## AUTH-CAPTCHA-001 — Define CAPTCHA provider interface, configuration and enforcement policies

**Completed.** Core defines CAPTCHA provider, configuration and enforcement
policy under ADR-007. All 346 tests and packed auth checks passed on Node 22
and 24. [PR #85](https://github.com/RittickDatta/rittick-sdk/pull/85) merged at
`472f83e3a7473914e43f1040de8271105d513b5c`. Its tree matches implementation
`94ec65ed64b564b978818bf9aa9f5340a864e7eb`.

## AUTH-RBAC-001 — Define role, permission and authorization policy contracts

**Completed.** Defines core RBAC contracts under ADR-005. All 346 tests and
packed auth checks passed on Node 22 and 24.
[PR #86](https://github.com/RittickDatta/rittick-sdk/pull/86) merged at
`1930940b912a313609179d5e1f702acd276bffed`. Its tree matches implementation
`dad34f5269458526b99bb4580995a99e971744c5`.

## AUTH-RBAC-002 — Implement role-to-permission mapping and policy evaluation

**Completed.** Implements core role-to-permission evaluation under ADR-005.
All 378 tests and packed auth checks passed on Node 22 and 24.
[PR #87](https://github.com/RittickDatta/rittick-sdk/pull/87) merged at
`fde151ce86da14156dd32b4aabdbd5bcaedfa398`. Its tree matches implementation
`9fde33379d41584b0c0a7c52a21f899ff8b637d8`.

## AUTH-RBAC-003 — Implement global and organization-scoped role models

**Completed.** Implements scoped role models under ADR-005.
All 389 tests and packed auth checks passed on Node 22 and 24.
[PR #88](https://github.com/RittickDatta/rittick-sdk/pull/88) merged at
`db776b97495c31c3dde5fbec2d48233b6ee6a24d`. Its tree matches implementation
`48002377013e5263d8e11a67587fcb832143f081`.

## AUTH-RBAC-004 — Define trusted role assignment and privilege escalation prevention

**Completed.** Defines the core grant policy under ADR-005.
All 417 tests and packed auth checks passed on Node 22 and 24.
[PR #89](https://github.com/RittickDatta/rittick-sdk/pull/89) merged at
`ccb829be15295b66758363f9bc8fdc4205e260d8`. Its tree matches implementation
`9c83135f7c94969d237c216b334f039607a0e6a3`.

## AUTH-016 — Implement Express adapter and authentication router factory

**Completed.** The backend exports a mountable Express 5 router factory. All
418 tests and packed auth checks passed on Node 22 and 24.
[PR #90](https://github.com/RittickDatta/rittick-sdk/pull/90) merged at
`304f1cedba4544eb037d9bbb57f7bd01f49b33c6`. Its tree matches implementation
`c5aa4c4e52dc278df040e31072fbeb457f7dc7e1`.

## AUTH-017 — Implement backend configuration and dependency injection

**Completed.** Backend composition validates configuration and requires storage
compatibility before startup. All 431 tests and packed auth checks passed on
Node 22 and 24. [PR #91](https://github.com/RittickDatta/rittick-sdk/pull/91)
merged at `2054b482477d92d52370dad3fd17681d15639fee`. Its tree matches
implementation `a4c6cd7a04a1b2526de2b9e75723531852ba0d4a`.

## AUTH-018 — Implement user registration and account creation

**Completed.** The backend provides pending account
registration with host-supplied admission controls and atomic persistence.
All 447 tests and packed auth checks passed on Node 22 and 24.
[PR #92](https://github.com/RittickDatta/rittick-sdk/pull/92) merged at
`ff7db91173e216fe1e7924b939bbb6d1eb1d9572`. Its tree matches implementation
`30f3de6a32635bd8aad7f6a9abea0b8d721a7f4f`.

## AUTH-019 — Implement secure password hashing with Argon2id

**Completed.** The backend provides an injectable Argon2id password hasher.
All 452 tests and packed auth checks passed on Node 22 and 24.
[PR #93](https://github.com/RittickDatta/rittick-sdk/pull/93) merged at
`45b99a1b540c723830f3e867eb8d5694c39b2ef8`. Its tree matches implementation
`fcbb1d96868c52f0d2b267dbb15c5db42c7bc7ed`.

## AUTH-020 — Implement login and credential verification

**Completed.** The backend verifies password credentials for active accounts
with a verified login identifier. All 479 tests and packed auth checks passed
on Node 22 and 24. [PR #94](https://github.com/RittickDatta/rittick-sdk/pull/94)
merged at `59feac1df19cbcf4ed07f9633a5368b947e66ae8`. Its tree matches
implementation `d86e22b5240678e0344b94265001d1e532e386d0`.

## AUTH-021 — Implement opaque session creation and persistence

**Completed.** The backend creates opaque sessions with digest-only
persistence. All 493 tests and packed auth checks passed on Node 22 and 24.
[PR #95](https://github.com/RittickDatta/rittick-sdk/pull/95) merged at
`d204669336c0e13eeac898804a8eb28314514bd5`. Its tree matches implementation
`32dd676ec1c3a85dcf33e640655d665e0fb579a6`.

## AUTH-022 — Implement secure HttpOnly cookie handling

**Completed.** The backend sets, reads and clears secure
HttpOnly session cookies. All 514 tests and packed auth checks passed
on Node 22 and 24. [PR #96](https://github.com/RittickDatta/rittick-sdk/pull/96)
merged at `f9e12565780fdea2a5ce189ce59423c0500c5925`. Its tree matches
implementation `0b291d7c7956c0e81631bfcc1dc14695579838dc`.

## AUTH-023 — Implement session retrieval and authentication middleware

**Completed.** The backend retrieves current sessions and
provides Express authentication middleware. All 539 tests and packed auth
checks passed on Node 22 and 24. [PR #97](https://github.com/RittickDatta/rittick-sdk/pull/97)
merged at `2ff3c6c94f0a300eda43217eacc1b0c96dade0da`. Its tree matches
implementation `a913ef23046be9d9c6eb5e92559a6e6e1a8fc48c`.

## AUTH-024 — Implement logout and session revocation

**Completed.** The backend supports guarded logout and
atomic revocation for current, owned-device, and account-wide sessions.
All 552 tests and packed auth checks passed on Node 22 and 24.
[PR #98](https://github.com/RittickDatta/rittick-sdk/pull/98) merged at
`93fcb6fd5234b862ac31f605ce4e47b649b22c0a`. Its tree matches implementation
`5aa10cde3096670efc09a35713ea8d2ef1aac97c`.

## AUTH-025 — Implement CSRF protection and origin validation

**Verified, awaiting merge.** The backend validates exact browser origins
and provides separate pre-login and authenticated-session CSRF guards.
All 569 tests and packed auth checks passed on Node 22 and 24. Completion
becomes effective upon successful merge and verification of the story PR.
