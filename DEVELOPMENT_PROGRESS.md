# Rittick development recovery checkpoint

## Project baseline

- Repository: https://github.com/RittickDatta/rittick-sdk
- Default branch: `main`
- Master roadmap: **195 original stories**
- Completed: **72**
- Verified (awaiting completion): **1**
- In progress: **1**
- Blocked: **0**
- Planned: **121**
- Overall completion: **36.92%**
- Accepted ADRs: ADR-001 through ADR-011.
- Last completed story: `AUTH-OTP-001`
- Completed supplementary story: UI-053A.
- Latest original story merge: `91a7787904d7e02433c7697e27ad9bcf5070e127` (AUTH-OTP-001).
- UI-053 remains in the original in-progress count pending retrospective evidence.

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
- Root npm workspace configuration.
- Root package manifest and lockfile.
- Private `@rittick/ui` workspace placeholder.
- Workspace validation script.
- Architecture and progress documentation.
- Accepted ADR records.

### Local validation evidence

Date: 2026-11-21.

- Node.js: `v24.16.0`.
- npm: `12.2.0`.
- `git pull` — already up to date.
- `npm ci` — PASS.
- `npm run check:workspace` — PASS.
- Output: `UI-001 workspace checks passed`.

Repository contents and commits were verified through GitHub.

GitHub Actions CI was not independently verified.

**Final lifecycle status: Completed.**

---

## UI-002 — Configure strict TypeScript

**Status: Completed**

**Completion date:** 2026-11-21

### Prerequisites

- [x] UI-001 completed.
- [x] npm workspace available.
- [x] UI package placeholder available.
- [x] Relevant ADR-001 requirements reviewed.

### Git evidence

- Feature branch: `2/rittick-sdk/ui/configure-strict-typescript`
- Implementation: `8f48a7122a2ea409cc1e0ae0e98b92ba241f45a8`
- Implementation message: `chore(ui): configure strict TypeScript (UI-002)`
- Verification documentation: `3b1822692a7b2a5b2794b3527208948e0de7d7a2`
- Merge commit: `bf6fa37344fde17b276b934174e5ab3081c45b49`
- Completion documentation: `14d12fca554600663cc9bf266b1c3b167beb2517`
- Conflict resolution: `7ef638013086dc065025eaf11c25e9a2fddb13ae`
- Pull request: https://github.com/RittickDatta/rittick-sdk/pull/1

### Files changed

- `package.json` — pinned TypeScript and added typecheck command.
- `package-lock.json` — updated dependency lockfile.
- `tsconfig.base.json` — shared strict compiler configuration.
- `packages/ui/tsconfig.json` — UI-specific compiler configuration.
- `packages/ui/src/typecheck.ts` — temporary compilation sentinel.
- `PROGRESS.md` — implementation and completion status.
- `DEVELOPMENT_PROGRESS.md` — recovery and validation evidence.

### Architecture decisions

- TypeScript 5.8+ within major version 5.
- Exact installed version: `5.9.3`.
- ES2022 target.
- ESNext modules.
- Bundler module resolution for UI typechecking.
- React JSX transform.
- Strict compiler checking.
- No JavaScript emission during typechecking.

Configured strictness includes:

- `strict`
- `noUncheckedIndexedAccess`
- `exactOptionalPropertyTypes`
- `noImplicitOverride`
- `noFallthroughCasesInSwitch`
- `noUnusedLocals`
- `noUnusedParameters`
- `isolatedModules`
- `verbatimModuleSyntax`
- `forceConsistentCasingInFileNames`

The shared configuration is not a final backend compilation contract.

No accepted ADR amendment was required.

### Local verification evidence

Date: 2026-11-21.

Environment:

- Git Bash / MINGW64.
- npm: `12.2.0`.
- TypeScript: `5.9.3`, confirmed by the user.

Commands and observed results:

- `git pull` — already up to date.
- `npm ci` — PASS; added 2 packages in 1s.
- `npm run check:workspace` — PASS.
- `npm run typecheck` — PASS; no compiler errors.
- `git status -sb` — clean working tree.
- TypeScript version confirmed by user.

The initial mistyped `pm ci` command failed before the corrected `npm ci` command passed.

The command `npm tsc --version` reported npm 12.2.0 rather than the compiler version. TypeScript was subsequently confirmed separately.

### GitHub verification

The implementation and verification documentation commits were verified.

PR #1 was merged into main.

At the initial merge inspection, the feature branch was zero commits ahead and one commit behind main.

Completion documentation was subsequently pushed.

A documentation merge conflict was resolved and pushed.

### Acceptance checklist

- [x] Prerequisites verified.
- [x] TypeScript dependency pinned.
- [x] Compiler version requirement satisfied.
- [x] Shared strict configuration created.
- [x] UI-specific configuration created.
- [x] Compilation sentinel created.
- [x] Root typecheck script added.
- [x] Lockfile updated.
- [x] Clean installation passed.
- [x] Workspace check passed.
- [x] Strict typecheck passed.
- [x] Implementation committed and pushed.
- [x] GitHub implementation verified.
- [x] Verification documentation committed.
- [x] Pull request merged.
- [x] Completion documentation reconciled.
- [x] Documentation conflict resolved.

### Test limitations

UI-002 used an empty TypeScript module.

Actual React components, public declarations, browser tests, build tests, and packed-consumer tests were outside UI-002 scope.

GitHub Actions CI was not independently verified.

### Documentation reconciliation

The UI-002 merge-conflict resolution introduced duplicate entries in both progress documents.

The UI-003 verification checkpoint removed those duplicate entries while retaining historical evidence.

The corrected documentation was confirmed on main after PR #2 was merged.

### Risks and blockers

No outstanding UI-002 implementation or merge blocker.

**Final lifecycle status: Completed.**

---

## UI-003 — Configure library build and package exports

**Status: Completed**

**Verification date:** 2026-11-23

**Completion date:** 2026-11-23

### Prerequisites

- [x] UI-001 completed.
- [x] UI-002 completed.
- [x] Original UI-003 roadmap definition confirmed.
- [x] ADR-001 reviewed.
- [x] ADR-009 reviewed.
- [x] Existing workspace and TypeScript configuration inspected.

### Git evidence

- Feature branch: `3/rittick-sdk/ui/configure-library-build-and-package-exports`
- Starting main revision: `7ef638013086dc065025eaf11c25e9a2fddb13ae`
- Implementation: `68c5440174edebc28bedc04d1ce27d203240b4bd`
- Implementation Part 2: `409f977e053832ef03dfa0a11fb55d0ee22661f2`
- Validated local HEAD: `409f977e053832ef03dfa0a11fb55d0ee22661f2`
- Verification documentation: `3723c17b284ac3e455a7136f1361e98dc3e0152f`
- Merge commit: `ec2b5dd90cef21358c37468f5aea865e0ab705a2`
- Completion documentation: `deb40ab9fe76c377e0920259884bf71fb80db7b5`
- Pull request: https://github.com/RittickDatta/rittick-sdk/pull/2
- Merge timestamp: `2026-11-23T06:12:28Z`.

Implementation messages:

- `build(ui): configure library build and package exports (UI-003)`
- `build(ui): configure library build and package exports (UI-003) - Part 2`
- `docs(ui): record UI-003 verification and recovery checkpoint`

GitHub confirmed that both implementation commits and the verification documentation commit were incorporated into main.

Before verification documentation, the feature branch was two commits ahead, zero commits behind, with nine changed files.

The UI-003 completion documentation revision was subsequently identified as the base revision of PR #3.

### Architecture decisions

UI-003 uses the existing TypeScript compiler instead of introducing a separate JavaScript bundler.

Build configuration:

- ESM-only distribution.
- NodeNext module resolution.
- Strict compiler options inherited from UI-002.
- ES2022 target.
- JavaScript emission enabled for builds.
- Declaration generation enabled.
- Source map generation enabled.
- Inline source content in source maps.
- No emission on compilation errors.
- Clean output directory before every build.

Package configuration:

- Public root import: `@rittick/ui`.
- Runtime entry: `dist/index.js`.
- Declaration entry: `dist/index.d.ts`.
- Explicit `types` and `import` export conditions.
- No wildcard exports.
- No CommonJS distribution.
- React and ReactDOM 19.x required peers.
- CSS side-effect metadata.
- npm file allowlist restricted to `dist`.
- `private: true` retained.
- `prepack` executes the library build.

The public entry point is intentionally empty.

The stylesheet export will be introduced when the compiled stylesheet is implemented.

No accepted ADR amendment was required.

### Files changed

- `package.json` — root build and package validation commands.
- `package-lock.json` — React peer dependency resolution.
- `packages/ui/package.json` — exports, peers, scripts, and distribution metadata.
- `packages/ui/tsconfig.build.json` — library build configuration.
- `packages/ui/src/index.ts` — public package entry point.
- Removed `packages/ui/src/typecheck.ts`.
- `scripts/check-ui-package.mjs` — package assertions, ESM import, and deep-import rejection.
- `.gitignore` — generated-artifact exclusions.
- `ARCHITECTURE.md` — implementation architecture.
- `PROGRESS.md` — story progress.
- `DEVELOPMENT_PROGRESS.md` — recovery checkpoint.

### Dependency evidence

| Dependency | Version |
| ---------- | ------- |
| TypeScript | 5.9.3   |
| React      | 19.3.1  |
| ReactDOM   | 19.3.1  |
| Scheduler  | 0.28.0  |

Declared React and ReactDOM peer ranges: `^19.0.0`.

### Local validation environment

Date: 2026-11-23.

- Windows Git Bash / MINGW64.
- Node.js: `v24.16.0`.
- npm: `12.2.0`.
- TypeScript: `5.9.3`.
- Validated HEAD: `409f977e053832ef03dfa0a11fb55d0ee22661f2`.

### Commands and observed results

- `node --version` — `v24.16.0`.
- `npm --version` — `12.2.0`.
- `npm ci` — PASS; added 5 packages in 1s.
- `npx tsc --version` — `Version 5.9.3`.
- `npm run check:workspace` — PASS.
- `npm run typecheck` — PASS.
- `npm run build` — PASS.
- `npm run check:package` — PASS.
- `npm pack --workspace=@rittick/ui` — PASS.
- `tar -tzf rittick-ui-0.0.0.tgz` — PASS.
- Isolated consumer installation — PASS.
- Native Node ESM import — PASS.
- `git diff --check` — PASS.
- `git status -sb` — clean working tree.
- `git rev-parse HEAD` — matched inspected implementation commit.

Package validation output:

`UI-003 package checks passed`

Packed consumer output:

`Packed ESM import passed []`

The isolated consumer installation added 4 packages, audited 5 packages, and reported zero known vulnerabilities.

The initial `npx --version` command reported the npm/npx version. The correct compiler-version command was subsequently executed.

### Packed artifact evidence

- Package: `@rittick/ui@0.0.0`
- Tarball: `rittick-ui-0.0.0.tgz`
- Packed size: 659 bytes.
- Unpacked size: 959 bytes.
- Total files: 4.
- SHA-1: `a13f283606e4a53c01425aa74a7b4f8c2c71bbe6`

| File                        | Size      |
| --------------------------- | --------- |
| `package/dist/index.d.ts`   | 11 bytes  |
| `package/dist/index.js`     | 44 bytes  |
| `package/dist/index.js.map` | 152 bytes |
| `package/package.json`      | 752 bytes |

No unexpected standalone source files, environment files, unrelated workspace files, or development scripts were included.

Source maps intentionally include inline source content.

### Acceptance checklist

- [x] Original story scope confirmed.
- [x] Prerequisites and relevant ADRs reviewed.
- [x] ESM library build configured.
- [x] JavaScript, declarations, and source maps generated.
- [x] Explicit package exports configured.
- [x] React peer dependencies configured.
- [x] Clean installation passed.
- [x] Compiler version confirmed.
- [x] Workspace validation passed.
- [x] Strict typechecking passed.
- [x] Library build passed.
- [x] Package validation passed.
- [x] Actual npm tarball generated and inspected.
- [x] Isolated consumer installation passed.
- [x] Packed ESM import passed.
- [x] Unsupported deep imports rejected.
- [x] Git diff check passed.
- [x] Working tree clean at validation.
- [x] Local HEAD matched GitHub implementation HEAD.
- [x] Implementation committed and pushed.
- [x] GitHub source review completed.
- [x] Verification documentation committed.
- [x] Pull request merged into main.
- [x] Completion documentation reconciled.

### Test limitations

- Public API is intentionally empty.
- No actual React components are tested.
- Full browser and SSR compatibility is not established.
- Packed TypeScript declaration resolution is not yet tested.
- Node.js 22 execution was not independently verified.
- Independent GitHub Actions CI was not verified.
- GitHub commit status inspection returned no individual statuses.
- The npm audit result is not a comprehensive security assessment.
- The package validation script must evolve when new exports are introduced.
- No separate post-merge execution is claimed.

Full packed-artifact consumer validation remains a mandatory release gate under ADR-001, ADR-009, and ADR-010.

### Toolchain observation

The declared package manager is npm 10.9.2.

Local validation used npm 12.2.0.

No package manager baseline change has been approved.

### Risks and blockers

No known outstanding UI-003 implementation or merge blocker.

**Final lifecycle status: Completed.**

---

## UI-004 — Configure ESLint and Prettier

**Status: Completed**

**Verification date:** 2026-11-23

**Completion date:** 2026-11-23

### Prerequisites

- [x] UI-001 completed.
- [x] UI-002 completed.
- [x] UI-003 completed.
- [x] UI workspace and strict TypeScript configuration available.
- [x] Existing library build and package validation available.

### Git evidence

Feature branch:

`4/rittick-sdk/ui/configure-eslint-and-prettier`

Starting main revision:

`deb40ab9fe76c377e0920259884bf71fb80db7b5`

Initial implementation commit:

`71cfecc7dc79f6682a289e9672a06c8c14ebecf9`

Implementation message:

`chore(ui): configure ESLint and Prettier (UI-004)`

ESLint 10 migration commit:

`f9087a30a4adcd73bc7a0bcc0975b63db7ff988e`

Migration message:

`chore(ui): finalize ESLint 10 and line-ending configuration (UI-004)`

Final implementation commit:

`2366e5bd7f2f3b909c27e42d4b05a2fb0c732fde`

Final implementation message:

`chore(ui): finalize ESLint 10 and line-ending configuration (UI-004) - Part 2`

Merge commit:

`82f8aeaefca2c577c862150bd09c731e5ce93a2f`

Pull request:

https://github.com/RittickDatta/rittick-sdk/pull/3

Merge timestamp:

`2026-11-23T07:31:51Z`

GitHub confirmed:

- All three implementation commits exist.
- PR #3 is closed and merged.
- Target branch is main.
- The merge commit exists on main.
- The feature branch is zero commits ahead and one commit behind main.
- The final ESLint configuration contains the Hooks deduplication override.
- The root manifest contains the expected exact dependency versions.
- The repository contains the new `.gitattributes` file.

Completion documentation commit:

Published on `main` as `5ece913f52109096bae1d186d0cdf27fb8ac89eb`. Publication was verified against live GitHub `main` during Codex onboarding.

### Architecture decisions

- ESLint 10 flat configuration using native `defineConfig`.
- Recommended JavaScript and TypeScript rules.
- React JSX and TSX validation.
- Official React Hooks linting.
- Explicit any rejection.
- Consistent TypeScript type imports.
- Unused variable validation.
- Node.js globals for development tooling.
- Browser globals scoped to UI source files.
- Prettier 3 formatting.
- ESLint compatibility with Prettier.
- Generated-artifact exclusions.
- Exact development dependency versions.
- Zero-warning lint validation.
- Shared EditorConfig conventions.
- Repository-level line-ending normalization.

Type-aware ESLint rules are deferred.

Strict TypeScript compilation remains a separate mandatory validation step.

No intentional public SDK API change was introduced.

### Dependency migration

The initial ESLint 9 implementation passed its functional tests.

However, npm reported ESLint 9.39.5 as unsupported.

Dependency compatibility metadata was inspected before migration.

The legacy `eslint-plugin-react` package did not declare ESLint 10 compatibility.

The implementation was migrated to ESLint 10 and `@eslint-react/eslint-plugin`.

The React Hooks plugin was upgraded to version 7.1.1.

The final dependency versions are:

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

React and ReactDOM remained at the locally resolved version 19.3.1.

Clean installation added 235 packages before migration and 162 packages after migration.

This represents 73 fewer installed packages in the observed local development environment.

### Duplicate Hooks diagnostic correction

The replacement React preset and official React Hooks plugin initially both reported conditional Hooks violations.

The final configuration disables:

`@eslint-react/rules-of-hooks`

The override applies to UI JSX and TSX files.

The following official rules remain active:

- `react-hooks/rules-of-hooks`
- `react-hooks/exhaustive-deps`

The independent `@eslint-react/use-state` warning remains enabled.

The repeated conditional Hooks probe confirmed one error, one warning, and exit code 1.

### Files changed

PR #3 contains 19 changed files.

Development tooling:

- `.editorconfig`
- `.gitattributes`
- `.prettierignore`
- `.prettierrc.json`
- `eslint.config.mjs`
- `package.json`
- `package-lock.json`

Existing package and compiler files affected by the formatting pass:

- `packages/ui/package.json`
- `packages/ui/src/index.ts`
- `packages/ui/tsconfig.build.json`
- `packages/ui/tsconfig.json`
- `tsconfig.base.json`

Existing validation scripts affected by the formatting pass:

- `scripts/check-ui-package.mjs`
- `scripts/check-workspace.mjs`

Documentation:

- `ARCHITECTURE.md`
- `PROGRESS.md`
- `DEVELOPMENT_PROGRESS.md`

ADR formatting:

- `docs/adr/ADR-002-user-identity-proposed.md`
- `docs/adr/ADR-003-session-security.md`
- `docs/adr/ADR-007-captcha-abuse-protection.md`

### ADR review

GitHub pull request patches were inspected for all three changed ADR files.

ADR-002 proposed and ADR-003 received blank lines after headings.

ADR-007 received Markdown table alignment changes.

No architectural decision text was changed.

No accepted ADR amendment was required.

### Local validation environment

Date: 2026-11-23.

- Windows Git Bash / MINGW64.
- Node.js: `v24.16.0`.
- npm: `12.2.0`.
- TypeScript: `5.9.3`.
- ESLint: `10.15.0`.
- Prettier: `3.10.1`.
- Feature branch: `4/rittick-sdk/ui/configure-eslint-and-prettier`.

The local validation screenshots show the feature branch but do not capture the final HEAD SHA.

### Commands and observed results

1. `npm ci`
   - PASS.
   - Added 162 packages after migration.
   - No deprecation warning visible in the supplied output.

2. `npm ls --depth=0`
   - Expected top-level dependencies displayed.
   - Legacy React plugin no longer displayed.

3. `npx eslint --version`
   - Output: `v10.15.0`.

4. `npx tsc --version`
   - Output: `Version 5.9.3`.

5. `npx prettier --version`
   - Output: `3.10.1`.

6. `npm run lint:fix`
   - No lint errors shown.

7. `npm run format`
   - Formatting completed.
   - Subsequent formatting check passed.

8. `npm run lint`
   - PASS.
   - Executed `eslint . --max-warnings 0`.

9. `npm run format:check`
   - PASS.
   - All matched files use Prettier code style.

10. `npm run check:workspace`
    - PASS.
    - Output: `UI-001 workspace checks passed`.

11. `npm run typecheck`
    - PASS.
    - No compiler errors shown.

12. `npm run build`
    - PASS.
    - Subsequent npm packing also completed the prepack build.

13. `npm run check:package`
    - PASS before final Hooks deduplication.
    - Output: `UI-003 package checks passed`.
    - Final repeated output after deduplication was cropped.

14. `npm pack --workspace=@rittick/ui`
    - PASS after final Hooks deduplication.

15. `tar -tzf rittick-ui-0.0.0.tgz`
    - PASS.
    - Four expected files confirmed.

### Behavior validation

#### Explicit any rejection

Input:

```typescript
export const unsafe: any = 42;
```

Observed rule:

`@typescript-eslint/no-explicit-any`

Observed exit code: `1`.

Result: PASS.

#### Conditional React Hook rejection

A component calling `useState` conditionally was submitted through ESLint stdin.

Final observed diagnostics:

- `react-hooks/rules-of-hooks` — error.
- `@eslint-react/use-state` — warning.

Observed exit code: `1`.

Result: PASS.

Duplicate ordering diagnostics were successfully eliminated.

#### Missing React list key rejection

A component rendering mapped elements without keys was submitted through ESLint stdin.

Observed rule:

`@eslint-react/no-missing-key`

Observed exit code: `1`.

Result: PASS.

#### Formatting rejection

Input:

```javascript
const value = { x: 1, y: 2 };
```

Prettier check rejected the input.

Observed exit code: `1`.

Result: PASS.

#### Formatting correction

Expected and observed output:

```javascript
const value = { x: 1, y: 2 };
```

Result: PASS.

#### Valid React component

A valid button component was submitted through ESLint stdin with zero allowed warnings.

Observed exit code: `0`.

Result: PASS.

The behavior probes used stdin rather than creating persistent source files.

### Line-ending policy

The committed `.gitattributes` file establishes:

- Automatic text detection.
- LF line endings for text files.
- CRLF exceptions for Windows batch and command scripts.
- Binary classification for selected binary asset extensions.

The user initially executed `git check-attr` without arguments.

Git reported that no attribute was specified.

The corrected command is:

```bash
git check-attr text eol -- package.json
```

Expected output:

```text
package.json: text: auto
package.json: eol: lf
```

The corrected local command output was not supplied.

The policy itself was confirmed through GitHub source inspection.

### Final packed artifact evidence

- Package: `@rittick/ui@0.0.0`
- Tarball: `rittick-ui-0.0.0.tgz`
- Packed size: 664 bytes.
- Unpacked size: 961 bytes.
- Total files: 4.
- SHA-1: `2a34411f026837344197cf8fc33b00afb912fd8b`

| File                        | Size      |
| --------------------------- | --------- |
| `package/dist/index.d.ts`   | 11 bytes  |
| `package/dist/index.js`     | 44 bytes  |
| `package/dist/index.js.map` | 155 bytes |
| `package/package.json`      | 751 bytes |

No linting or formatting configuration files were included in the observed tarball.

The package remains private and is not approved for publication.

### Acceptance checklist

- [x] Previous story prerequisites completed.
- [x] ESLint configured.
- [x] Unsupported ESLint 9 replaced.
- [x] React linting plugin replaced.
- [x] React Hooks plugin upgraded.
- [x] TypeScript version preserved.
- [x] Prettier configured.
- [x] Clean installation passed.
- [x] Lint validation passed.
- [x] Formatting validation passed.
- [x] Explicit any rejection passed.
- [x] Conditional Hooks rejection passed.
- [x] Missing list key rejection passed.
- [x] Invalid formatting rejection passed.
- [x] Formatting correction passed.
- [x] Valid React component accepted.
- [x] Duplicate Hooks diagnostics eliminated.
- [x] Previous story regression checks passed.
- [x] Final tarball generated and inspected.
- [x] Git line-ending policy committed.
- [x] ADR changes inspected.
- [x] Implementation committed and pushed.
- [x] GitHub implementation verified.
- [x] Pull request merged into main.
- [x] Completion documentation publication verified.

### Verification limitations

- Node.js 22 execution has not been verified.
- Node.js 22 development requires at least version 22.13.0 for ESLint 10.
- The root manifest still declares `^22 || ^24`; the development minimum is documented separately.
- Local npm 12.2.0 differs from the declared npm 10.9.2 baseline.
- Independent GitHub Actions CI was not verified.
- GitHub combined status was pending with zero individual statuses.
- Final local Git whitespace and attribute-check outputs were not supplied.
- The final package-check output after Hooks deduplication was cropped.
- The local validation screenshots do not explicitly establish the final implementation SHA.
- No independent post-merge execution is claimed.
- Type-aware ESLint rules remain deferred.
- Full browser, SSR, accessibility, and release-matrix testing remain future gates.

### Risks and blockers

No known functional implementation blocker remains.

The development Node.js minimum and npm baseline must be considered when establishing reproducible CI.

The final completion documentation must be committed and verified before beginning UI-005.

### Lifecycle decision

UI-004 implementation and merge were verified through GitHub.

The supplied local evidence establishes the intended linting and formatting behavior.

**Final lifecycle status: Completed.** The checkpoint is published on `main`.

UI-004 contributes one completed original story to the master roadmap.

Total completed original stories: **4**.

Remaining planned stories: **191**.

---

## Recovery instructions

### Resume from the completed UI-004 baseline

From an existing local checkout:

```bash
git switch main
git pull --ff-only origin main
git status -sb
git log -5 --oneline

npm ci
npm ls --depth=0

node --version
npm --version
npx tsc --version
npx eslint --version
npx prettier --version

npm run lint
npm run format:check
npm run check:workspace
npm run typecheck
npm run build
npm run check:package

git check-attr text eol -- package.json
git diff --check
```

Expected versions:

- TypeScript: `5.9.3`
- ESLint: `10.15.0`
- Prettier: `3.10.1`

Expected validation output:

- `UI-001 workspace checks passed`
- `UI-003 package checks passed`

### Repeat package inspection

```bash
npm pack --workspace=@rittick/ui
tar -tzf rittick-ui-0.0.0.tgz
```

Expected contents:

- `package/package.json`
- `package/dist/index.js`
- `package/dist/index.d.ts`
- `package/dist/index.js.map`

### Repeat isolated packed consumer validation

Run from the repository root using Git Bash:

```bash
(
  set -e

  TARBALL="$PWD/rittick-ui-0.0.0.tgz"
  CONSUMER_DIR="$(mktemp -d)"

  trap 'rm -rf "$CONSUMER_DIR"' EXIT

  cd "$CONSUMER_DIR"

  npm init -y
  npm install "$TARBALL"

  node --input-type=module -e \
    "import * as ui from '@rittick/ui'; console.log('Packed ESM import passed', Object.keys(ui));"
)
```

Expected output:

`Packed ESM import passed []`

Remove the generated archive after validation:

```bash
rm -f rittick-ui-0.0.0.tgz
```

Recovery commands are instructions, not claims of additional execution.

### Recovery reference documents

Review:

- `ARCHITECTURE.md`
- `PROGRESS.md`
- `DEVELOPMENT_PROGRESS.md`
- Original 195-story master roadmap.
- Relevant accepted ADRs.
- Latest GitHub commits and pull requests.

Investigate and record any validation failure before starting the next story.

---

## Story branch and documentation workflow

The instructions in this section are historical and are superseded by ADR-011 Amendment 001 from UI-005 onward. Each authorized story uses one PR, and any remaining completion evidence is recorded in the next authorized story PR.

For every new story:

1. Synchronize local main with origin/main.
2. Create a dedicated feature branch.
3. Implement only the approved story scope.
4. Execute relevant acceptance tests.
5. Commit and push implementation.
6. Verify implementation through GitHub.
7. Update progress and architecture documentation on the same feature branch.
8. Review the documentation diff.
9. Synchronize with main if it has changed.
10. Merge through a pull request.
11. Verify the merged revision.
12. Reconcile final completion status.
13. Synchronize local main before starting the next story.

If implementation has already been merged before documentation reconciliation, create the completion checkpoint from the latest main.

Use the latest repository documentation as the source of truth.

Preserve historical evidence and avoid duplicate sections.

Never resolve documentation conflicts by blindly retaining both conflicting copies.

Do not start a new story branch from an outdated main revision.

## Historical UI-005 handoff

**UI-005 — Configure Vitest and React Testing Library**

Prerequisites:

- UI-001 completed.
- UI-002 completed.
- UI-003 completed.
- UI-004 completed.
- UI-004 completion documentation committed and verified.
- Latest main synchronized.

Review the original roadmap, accepted ADRs, and current repository configuration before implementation.

## Mandatory checkpoint for every future story

The copy-ready document handoff below is historical and is superseded by ADR-011 Amendment 001. The story PR contains the updated records and verification evidence.

Record:

- Story ID and lifecycle status.
- Verified prerequisites.
- Repository and branch.
- Actual implementation commit SHA.
- Files added, modified, or removed.
- Commands actually executed.
- Test outcomes and evidence.
- Acceptance results.
- Blockers and risks.
- Architecture and ADR implications.
- Git commit, push, merge, and CI evidence.
- Recovery and resume commands.
- Next eligible story.

After every story, provide complete copy-ready contents of:

1. `PROGRESS.md`
2. `DEVELOPMENT_PROGRESS.md`

Update `ARCHITECTURE.md` whenever implemented architecture changes.

Only completed original story IDs count toward the 195-story roadmap.

Never invent commits, tests, results, or implemented files.

Never store secrets or credentials.

## Codex migration — Workflow amendment

### Status

Approved by the project owner and published on `main` as `f4ea8ca4b9687056c72bed57463b7b76caf4139c`. Read-only onboarding verified publication of that commit and the UI-004 completion checkpoint on GitHub `main`. Follow-up commit `a7749ebccd7e358c3a9780cc9e7432bc1d54c3c0` added `CODEX_HANDOVER.md` to the mandatory reading list in `AGENTS.md`.

### Approved workflow changes

- Original bare story IDs replace the
  previous suffixed implementation requests.
- Exactly one pull request per story.
- Implementation, tests and documentation
  are included in the same pull request.
- Separate completion documentation PRs
  are no longer required.
- Previous-story merge evidence is reconciled
  within the next authorized story PR.
- Human review and merge authority retained.

### Governance

ADR-011 Amendment 001 records the approved
workflow changes.

AGENTS.md, ROADMAP.md and CODEX_HANDOVER.md
must remain consistent with this amendment.

### Project checkpoint

- Completed stories: 4
- Planned stories: 191
- Total stories: 195
- Overall completion: 2.05%
- Last completed story: UI-004
- Next eligible story: UI-005

Last verified implementation completion
checkpoint before Codex migration:

5ece913f52109096bae1d186d0cdf27fb8ac89eb

### Recovery instructions

1. Verify the migration documents are committed
   and merged into main.
2. Synchronize the local main checkout.
3. Complete the read-only Codex onboarding.
4. Verify Codex understands the revised workflow.
5. Request UI-005.

The migration does not contribute to the
master roadmap completion count.

## UI-005 — Configure Vitest and React Testing Library

**Status: Completed on 2026-12-11.**

[PR #4](https://github.com/RittickDatta/rittick-sdk/pull/4) merged implementation
`cbb44f7a396f69550285b632a74279c9f82a1385` into `main` at
`39b5cfc6d59194725530070b9880f80cc1fb788e`. After a fast-forward of local `main`, the merged
tree matched the verified implementation, and `npm test` and `npm run check:workspace` passed.

The story starts from `a7749ebccd7e358c3a9780cc9e7432bc1d54c3c0` on branch
`5/rittick-sdk/ui/configure-vitest-and-react-testing-library`. The local checkout was clean and
`main` was synchronized using a fast-forward-only update. UI-001 through UI-004 are complete.
GitHub confirmed UI-004 merged through PR #3 at `82f8aeaefca2c577c862150bd09c731e5ce93a2f`.

### Configuration and acceptance

- `package.json` and `package-lock.json` pin Vitest and its V8 provider at 5.1.2, Vite at 8.4.2,
  jsdom at 28.1.0, React Testing Library at 16.3.3, DOM Testing Library at 10.4.2, jest-dom at
  8.0.0, React types at 19.3.3, and React DOM types at 19.3.0. All are development dependencies.
- `vitest.config.ts` scopes test discovery to the UI and configures jsdom and ADR-010 coverage
  thresholds of 80% for lines and branches. `packages/ui/test/setup.ts` registers DOM matchers
  and cleanup.
- `packages/ui/test/react-rendering.test.tsx` verifies React rendering, a click-driven state
  update, accessible DOM assertions, and cleanup between tests. Both tests passed with
  `npm test` and `npm run test:coverage`.
- `packages/ui/tsconfig.test.json` adds a strict test typecheck. Root `npm run typecheck` checks
  production and test code. The production TypeScript project and package manifest are unchanged.

### Regression results

- With npm 10.9.2 on Node 22.13.0 and 24.16.0, `npm ci`, `npm run lint`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build`, and `npm run check:package`
  passed. Both runtimes also passed the two UI tests with and without coverage.
- On Node 24.16.0, `npm pack --dry-run --workspace=@rittick/ui --json` reported the same
  four files and SHA-1 `2a34411f026837344197cf8fc33b00afb912fd8b` as the UI-004 artifact.
- An actual `npm pack` produced the same four files and hash. Installation in a clean
  temporary consumer and a native Node ESM import of `@rittick/ui` passed.
- `npm run test:watch -- --run` passed as a one-shot invocation of the watch entry point.
- `npm run format:check` and `git diff --check` passed after formatting the migration documents.

The coverage run found zero executable statements or branches in the empty production entry
point. The React fixture exercises the harness. Browser, accessibility, visual, SSR, and
release-matrix suites remain future gates. No CI run is claimed.

### Recovery and completion

Resume validation on the story branch with `npm ci`, `npm test`, `npm run test:coverage`,
`npm run lint`, `npm run format:check`, `npm run check:workspace`, `npm run typecheck`,
`npm run build`, and `npm run check:package`. The implementation commit is identified by the
story PR and branch history. Apply review corrections to the same branch and PR.

The confirmed merge made UI-006 eligible and brought the completed count to five.

## UI-006 — Configure Storybook

**Status: Completed on 2026-12-11.**

[PR #5](https://github.com/RittickDatta/rittick-sdk/pull/5) merged implementation
`5f4372e1498ae9f2b21b49df35b1a8dbcb85aa46` into `main` at
`5d9611b1d328c53f9da4b51bb83a952cc49a2a7a`. The merged tree matched the verified implementation.
The primary checkout was fast-forwarded before UI-007 began.

Branch `6/rittick-sdk/ui/configure-storybook` starts at
`39b5cfc6d59194725530070b9880f80cc1fb788e` after verifying UI-005's merged PR and synchronizing
`main` with a fast-forward-only update. The story PR and branch history identify the implementation
commit.

### Implementation and acceptance

- `package.json` and `package-lock.json` pin `storybook` and `@storybook/react-vite` at 11.0.4
  as development dependencies, using the existing Vite 8.4.2 and React 19.3.1 installation.
- `packages/ui/.storybook/main.ts` configures React/Vite discovery for UI TSX stories.
  `packages/ui/src/storybook.stories.tsx` exercises the preview with a tooling fixture, and
  `packages/ui/tsconfig.storybook.json` adds story and configuration checks to the root typecheck.
- `npm run storybook -- --smoke-test --ci --exact-port` and `npm run build-storybook` passed on
  Node 22.13.0 and 24.16.0 with npm 10.9.2. The static index included
  `development-storybook--preview`, and a headless Edge check rendered the expected story from
  the locally served static build.

### Regression and recovery

- `npm ci`, `npm test` (two tests), `npm run test:coverage`, `npm run lint`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build`, and
  `npm run check:package` passed on both Node versions. `npm run format:check` and
  `git diff --check` passed.
- `npm pack --workspace=@rittick/ui --json` produced the same four files and SHA-1
  `2a34411f026837344197cf8fc33b00afb912fd8b` as UI-005. A clean consumer installed the
  tarball and imported `@rittick/ui` using native Node ESM.
- Vite reported a chunk-size warning for the static Storybook preview. The warning concerns
  the catalog output. Coverage still has zero executable production lines and branches.
  Automatic prop extraction remains disabled. The browser check covered one Edge preview.
  CI and the ADR-010 accessibility, visual, SSR, and release matrices were outside this story's scope.

To reproduce validation, run `npm ci` followed by the acceptance and regression commands above.
The confirmed merge made UI-007 eligible and brought the completed count to six.

## UI-007 — Establish package architecture, public API and visual-style conventions

**Status: Completed on 2026-12-11.**

[PR #6](https://github.com/RittickDatta/rittick-sdk/pull/6) merged implementation
`14cf385d7aca08594c4bd117f9bf879943e4e4e0` into `main` at
`72d383912f88fc1180c1a02c9d721b5e144054ff`. The merged tree matched the verified implementation,
and local `main` was fast-forwarded before UI-008 began.

Branch `7/rittick-sdk/ui/establish-package-architecture-public-api-and-visual-style-conventions`
starts at `5d9611b1d328c53f9da4b51bb83a952cc49a2a7a`. GitHub confirmed PR #5 merged,
its tree matched the verified UI-006 implementation, and local `main` was fast-forwarded.
The story PR and branch history identify the UI-007 implementation commit.

### Scope and acceptance

- `ARCHITECTURE.md` establishes source layout and dependency direction, explicit named ESM
  and TypeScript exports, the package boundary, six visual-style identifiers and their
  resolution order, and rules for CSS isolation, portals, SSR, and accessibility. It records the
  planned stylesheet, tokens, runtime theming, and recipes as future work.
- `README.md` links contributors to those conventions and lists the current development entry
  points. `PROGRESS.md` and this record reconcile the UI-006 merge and track UI-007 verification.
- Reviewed the conventions against ADR-001, ADR-008, ADR-009, and ADR-010. No ADR amendment or
  dependency change was required. The source tree, package export map, and lockfile are unchanged.

### Regression and recovery

- `npm ci`, `npm test` (two tests), `npm run test:coverage`, `npm run lint`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build`, `npm run check:package`,
  `npm run storybook -- --smoke-test --ci --exact-port`, and `npm run build-storybook` passed
  on Node 22.13.0 and 24.16.0 with npm 10.9.2. Repository Prettier and Git whitespace checks passed.
- The package check verified the ESM root entry, its declaration target, React peers, and
  rejection of private deep imports. The packed artifact matched UI-006's four files and SHA-1
  `2a34411f026837344197cf8fc33b00afb912fd8b`. A clean temporary consumer verified the public
  Node ESM import and private-path rejection.
- The Storybook build still reports its preview chunk-size warning. Coverage has zero executable
  production branches or lines. CI, browser rendering, accessibility, visual, SSR, and the
  release matrix were outside this documentation story's scope.

To reproduce verification, check out the merged revision and run the commands above.
The confirmed merge made UI-008 eligible and brought the completed count to seven.

## UI-008 — Define foundational brand, semantic and visual-style design tokens

**Status: Completed on 2026-12-11.**

[PR #7](https://github.com/RittickDatta/rittick-sdk/pull/7) merged implementation
`5ab20bc7d28b3c78ab7e7129e9a6877ffa40661a` into `main` at
`1db65d69dddb01bdd6672dfe961ba03d1f705f74`. The merged tree matched the verified implementation
and local `main` was fast-forwarded before UI-009 began.

Branch `8/rittick-sdk/ui/define-foundational-design-tokens` starts at
`72d383912f88fc1180c1a02c9d721b5e144054ff`. GitHub confirmed that PR #6 merged and its tree
matched the verified UI-007 implementation. Local `main` was synchronized using a
fast-forward-only update. The story PR and branch history identify the UI-008 implementation commit.

### Scope and acceptance

- `packages/ui/src/theme/tokens.ts` defines separate brand, semantic, and visual-style types
  with concrete defaults. The default values are foundational and the visual tokens use a
  rounded, raised Claymorphism baseline. Theme resolution, CSS output, and complete style recipes
  remain scheduled for subsequent stories.
- `packages/ui/test/tokens.test.ts` verifies brand color and font defaults, semantic colors,
  and baseline appearance and motion values. The three tests passed on Node 22.13.0 and 24.16.0.
- `scripts/check-ui-package.mjs` checks the compiled token artifacts and rejects deep imports
  into the private module. The package manifest, public export map, runtime baseline, and
  dependencies are unchanged. ADR-008 guides the token categories and ADR-010 guides validation.

### Regression and recovery

- With npm 10.9.2 on Node 22.13.0 and 24.16.0, `npm ci`, `npm test` (five tests),
  `npm run test:coverage`, `npm run lint`, `npm run check:workspace`, `npm run typecheck`,
  `npm run build`, `npm run check:package`, `npm run storybook -- --smoke-test --ci --exact-port`,
  and `npm run build-storybook` passed. Coverage measured 3/3 source lines and zero branches.
  Repository formatting and Git whitespace checks passed.
- `npm pack --workspace=@rittick/ui --json` and `tar -tzf` verified seven files, including
  the new token module, declaration, and source map. The archive SHA-1 was
  `8b9f449a0444ca6804a8ccff12147bd8fdd715d3`. A clean npm consumer imported the public root and
  confirmed that the token deep import fails with `ERR_PACKAGE_PATH_NOT_EXPORTED`.
- The Storybook preview still emits a chunk-size warning. The token tests cover data defaults.
  Browser rendering, accessibility, visual regression, SSR, CI, and full release testing were
  outside this story's scope.

To reproduce verification, check out the merged revision and run the commands above.
The confirmed merge made UI-009 eligible and brought the completed count to eight.

## UI-009 — Implement light and dark themes

**Status: Completed on 2026-12-11.**

[PR #8](https://github.com/RittickDatta/rittick-sdk/pull/8) merged implementation
`73500b8a082984b8815d7d81550c0e706d831964` into `main` at
`aca5207496de2cb522547f66a71ab5047db616a8`. The merged tree matched the verified implementation,
and local `main` was fast-forwarded before UI-010.

Branch `9/rittick-sdk/ui/implement-light-and-dark-themes` starts at
`1db65d69dddb01bdd6672dfe961ba03d1f705f74`. GitHub verified the UI-008 merge and its tree matched
the verified PR. Local `main` was synchronized with a fast-forward-only update. The UI-009
story PR and branch history identify the implementation commit.

### Scope and acceptance

- `packages/ui/src/theme/color-modes.ts` defines internal light and dark semantic palettes.
  Light preserves UI-008's defaults, and dark supplies all the same roles. The palette data
  is mode-specific and independent of brand and visual-style tokens.
- `packages/ui/test/color-modes.test.ts` verifies palette mapping and luminance direction
  in Node. Tests check WCAG contrast thresholds for the chosen text, focus, and border roles
  against both background and surface in each mode.
- `scripts/check-ui-package.mjs` verifies the emitted color-mode module and declarations
  and confirms deep imports are rejected. The package manifest, public export map, and
  dependencies are unchanged. ADR-008 governs the theme boundaries and ADR-010 guides checks.

### Regression and recovery

- With npm 10.9.2 on Node 22.13.0 and 24.16.0, `npm ci`, `npm test` (eight tests),
  `npm run test:coverage`, `npm run lint`, `npm run check:workspace`, `npm run typecheck`,
  `npm run build`, `npm run check:package`, `npm run storybook -- --smoke-test --ci --exact-port`,
  and `npm run build-storybook` passed. Coverage measured 4/4 executable lines and zero branches.
  Repository formatting and Git whitespace checks passed.
- Packing and inspecting the tarball verified ten files and SHA-1
  `c86766029745655c05a77f7d47706d8235044690`. A clean consumer imported the public ESM root and
  confirmed that the private palette import fails with `ERR_PACKAGE_PATH_NOT_EXPORTED`.
- The Storybook preview still reports a chunk-size warning. Contrast tests cover selected
  token pairs. Runtime selection, browser-rendered accessibility, SSR hydration, visual
  regression, CI, and full release testing are outside this story's scope.

Reproduce verification at the merged revision with the commands above. The confirmed merge
made UI-010 eligible and brought the completed count to nine.

## UI-010 — Implement ThemeProvider and theme/visual-style hooks; Claymorphism default

**Status: Completed on 2026-12-11.**

[PR #9](https://github.com/RittickDatta/rittick-sdk/pull/9) merged implementation
`ecb59c60e21515eff11825412159f126afdc74cc` into `main` at
`6e911c81750efbdfdf3315ab8ffbfa77685cd068`. The merged tree matched the verified implementation,
and local `main` was fast-forwarded before UI-011.

Branch `10/rittick-sdk/ui/implement-theme-provider-and-hooks` starts at
`aca5207496de2cb522547f66a71ab5047db616a8`. GitHub verified the UI-009 merge through PR #8,
the merged tree matched the verified implementation, and local `main` was fast-forwarded.
The UI-010 story PR and branch history identify the implementation commit.

### Implementation and acceptance

- `packages/ui/src/theme/theme-provider.tsx` implements the context, nested overrides, the
  Claymorphism default, and explicit or system color mode. System mode reads `matchMedia`
  after the server-compatible light snapshot and removes the listener on unmount.
- `packages/ui/src/index.ts` exposes the provider, hooks, and theme types. The package check
  validates public export names, the emitted files, and protection of private deep paths.
  The package manifest, React peer contract, and dependencies are unchanged.
- `packages/ui/test/theme-provider.test.tsx` covers default and nested themes, component
  style precedence, preference updates, hydration, light fallback, and listener cleanup.
  `packages/ui/test/theme-provider-ssr.test.tsx` checks server output without browser globals.
- `ARCHITECTURE.md`, `README.md`, and both progress records describe the API and reconcile
  UI-009. ADR-008 guides the implementation and ADR-010 guides the checks.

### Regression and recovery

- On Node 22.13.0 and 24.16.0 with npm 10.9.2, clean installation, all 15 tests, coverage,
  lint, workspace validation, typecheck, build, package validation, Storybook startup smoke,
  and static Storybook build passed. Coverage measured 24/24 lines and 16/16 branches.
  Prettier and Git whitespace checks passed.
- `npm pack` and the tar listing verified 13 files and SHA-1
  `761068ebcdea6b88a7b11263ab3c72c29c20d3a9`. A clean consumer rendered the provider through
  the native Node ESM root and confirmed private-path rejection. Strict declaration checks
  passed with the SDK's ES2022 target under NodeNext and Bundler resolution. The initial
  check without an explicit target hit a missing `Iterable` in React's types.
- The initial lint run flagged the React 19 context-reading convention. The provider and
  hook now use React's `use` API, and lint passed on both Node lines.
- Scoped CSS, the full appearance recipes, and portal styling belong to later stories.
  Hydration was checked in jsdom. Full browser, accessibility, visual, CI, and release
  suites remain future gates. Storybook still reports its preview chunk-size warning.

To reproduce verification on the feature branch, run `npm ci`, `npm test`,
`npm run test:coverage`, `npm run lint`, `npm run format:check`, `npm run check:workspace`,
`npm run typecheck`, `npm run build`, `npm run check:package`,
`npm run storybook -- --smoke-test --ci --exact-port`, and `npm run build-storybook`.
The confirmed merge made UI-011 eligible and brought the completed count to ten.

## UI-011 — Configure Tailwind CSS v4 and compiled CSS distribution

**Status: Completed on 2026-12-11.**

[PR #10](https://github.com/RittickDatta/rittick-sdk/pull/10) merged implementation
`aa4c4d99b3624bdb80de170fafd3341dd6c3dd77` into `main` at
`540fb9d78c33a4c6f529605048f4e18b58ba6bcd`. The merged tree matched the verified implementation,
and local `main` was fast-forwarded before UI-012.

Branch `11/rittick-sdk/ui/configure-tailwind-css-and-compiled-distribution` starts at
`6e911c81750efbdfdf3315ab8ffbfa77685cd068`. GitHub confirmed PR #9 merged,
the merged tree matched the verified UI-010 implementation, and local `main` was fast-forwarded.
The PR and branch history identify the UI-011 implementation commit.

### Implementation and acceptance

- Root `package.json` and `package-lock.json` pin `tailwindcss` and `@tailwindcss/cli` at 4.3.5 as
  development dependencies. The UI package build and prepack compile the stylesheet and include
  the side-effect declaration from `packages/ui/src/styles.css.d.ts`.
- `packages/ui/src/styles.css` uses Tailwind's utility definitions with source detection
  disabled to emit a scoped base rule under `[data-rittick-theme]`. Preflight and global
  utility selectors are omitted. The manifest exports `@rittick/ui/styles.css` and preserves
  CSS side-effect metadata.
- `scripts/check-ui-package.mjs` checks resolution, the declaration target, the scoped compiled
  artifact, and private-path rejection. The React entry point remains ESM. No Tailwind runtime
  dependency is installed in package consumers.
- Architecture, README, and progress records document the CSS contract and UI-010 merge.
  ADR-001, ADR-008, and ADR-009 govern CSS distribution and isolation. ADR-010 governs validation.

### Verification and recovery

- Clean install, 15 tests, coverage, lint, workspace validation, strict typecheck, library and
  CSS build, package checks, Storybook smoke startup, and static Storybook builds passed on
  Node 22.13.0 and 24.16.0 with npm 10.9.2. Formatting and Git whitespace checks passed.
- A clean consumer installed the tarball without Tailwind, resolved the public ESM root and CSS
  entry, passed a strict TypeScript side-effect import check, and built with Vite. In headless
  Edge, scoped colors and typography applied, while the unrelated heading and body retained
  their native margins, box sizing, and background.
- `npm pack --workspace=@rittick/ui` rebuilt the browser-tested artifact byte for byte.
  The 15-file archive contains a 262-byte compiled stylesheet and its declaration. The archive
  SHA-1 is `d7fac6dd60838977ef55c9fc621b7f98bbba96b5`.
- The Storybook preview retains its chunk-size warning. Verification covered a representative
  packed Vite and Edge consumer. Broader browser, visual, accessibility, CI, and release
  matrices remain future gates.

Reproduce validation with `npm ci`, `npm test`, `npm run test:coverage`, `npm run lint`,
`npm run format:check`, `npm run check:workspace`, `npm run typecheck`, `npm run build`,
`npm run check:package`, `npm run storybook -- --smoke-test --ci --exact-port`,
`npm run build-storybook`, and `git diff --check`. Use `npm pack --workspace=@rittick/ui` to
rebuild and inspect the distributable. Apply review corrections to the existing PR.
The confirmed merge made UI-012 eligible and brought the completed count to eleven.

## UI-012 — Implement styling, variant and visual-style resolution utilities

**Status: Completed on 2026-12-11.**

[PR #11](https://github.com/RittickDatta/rittick-sdk/pull/11) merged implementation
`f4c09dc0b66953b2f20195c2b22c6218518d6992` into `main` at
`a21bc035f4c76b83eca21ed93ee60e70636a841e`. The merged tree matched the verified implementation,
and local `main` was fast-forwarded before UI-013.

Branch `12/rittick-sdk/ui/implement-styling-variant-and-visual-style-utilities` starts at
`540fb9d78c33a4c6f529605048f4e18b58ba6bcd`. PR #10 was verified merged, the tree matched the
verified UI-011 implementation, and local `main` was fast-forwarded. The story PR and branch
history identify the UI-012 implementation commit.

### Implementation and acceptance

- `packages/ui/src/styling.ts` adds class composition and typed variant resolution, including
  default and compound variants and last-wins conflict resolution for caller overrides.
- `packages/ui/src/theme/visual-style-recipe.ts` applies the existing component and provider
  precedence. Recipe sets require a Claymorphism fallback, which affects only recipe selection.
- `packages/ui/package.json` and the lockfile pin CVA 0.7.1, clsx 2.1.1, and Tailwind Merge
  3.7.3 as UI runtime dependencies. Tailwind CSS itself remains build-only.
- `packages/ui/test/styling.test.ts` and `packages/ui/test/visual-style-recipe.test.tsx` add
  six tests. The package check covers emitted utility files and private deep-import rejection.
  The public export map and stylesheet source are unchanged.
- The architecture and progress records describe usage and the UI-011 merge. The implementation
  follows ADR-001, ADR-008, and ADR-009. Validation follows ADR-010.

### Verification and recovery

- On Node 22.13.0 and 24.16.0 with npm 10.9.2, clean install, 21 tests, coverage, lint, workspace
  validation, typecheck, the UI build and package check, and Storybook smoke and static build
  passed. Coverage measured 29/29 executable lines and 18/18 branches. Repository formatting
  and Git whitespace checks passed.
- The packed archive contained 21 files and had SHA-1
  `eea2c15ce553e879ee5906e356cf5ad132af17ce`. The CSS matched UI-011 byte for byte. A clean Node
  ESM consumer resolved the installed utility dependencies, ran class and recipe probes,
  resolved the public ESM and CSS entries, and verified private-path rejection.
- The Storybook preview retains its chunk-size warning. These utilities have no rendered
  components in this story. Browser, visual, accessibility, CI, and full release checks
  remain future gates.

To reproduce, run `npm ci`, `npm test`, `npm run test:coverage`, `npm run lint`,
`npm run format:check`, `npm run check:workspace`, `npm run typecheck`, `npm run build`,
`npm run check:package`, `npm run storybook -- --smoke-test --ci --exact-port`,
`npm run build-storybook`, and `git diff --check`. Apply review corrections to this story PR.
The confirmed merge made UI-013 eligible and brought the completed count to twelve.

## UI-013 — Define responsive, accessibility and reduced-motion foundations

**Status: Completed on 2026-12-11.**

[PR #12](https://github.com/RittickDatta/rittick-sdk/pull/12) merged implementation
`b95c18ebc2d3f7781d412af92e72d42bf471e0b3` into `main` at
`be1a3c645a320b01d17c6ad2ba448f512ee949bb`. The merged tree matched the verified implementation,
and local `main` was fast-forwarded before UI-014.

Branch `13/rittick-sdk/ui/define-responsive-accessibility-and-reduced-motion-foundations`
starts at `a21bc035f4c76b83eca21ed93ee60e70636a841e`. GitHub confirmed PR #11 merged into
`main`, its tree matched the verified UI-012 implementation, and local `main` was
fast-forwarded. The story PR and branch history identify the implementation commit.

### Implementation and acceptance

- `packages/ui/src/styles.css` defines mobile-first breakpoints and responsive container
  gutters, keyboard-visible focus and forced-colors fallback, a 24px minimum target box,
  and opt-in motion with OS preference handling and nested explicit preferences.
- `scripts/check-ui-package.mjs` checks that compiled CSS includes the intended scoped
  selectors and media rules while preserving the package export boundary. The package
  manifest, ESM API, and dependencies are unchanged.
- `ARCHITECTURE.md`, `PROGRESS.md`, and this record document the foundations and reconcile
  UI-012. ADR-008 guides the behavior and ADR-010 governs verification.

### Regression and recovery

- Clean install, 21 tests, coverage, lint, workspace validation, strict typecheck, library build,
  CSS compilation, package checks, and Storybook startup and static build passed on Node
  22.13.0 and 24.16.0 with npm 10.9.2. Formatting and Git whitespace checks passed.
- `npm pack` produced a 21-file archive with SHA-1 `ef7df51dbdb9ebc309d7830970809cf02cef6ef5`.
  A clean Vite consumer imported the packed CSS without Tailwind. Playwright Core 1.66.0 in
  the temporary consumer drove headless Edge 158.0.4370.61. Tests checked gutters and reflow at
  320, 639, 640, 1023, and 1024 CSS pixels, keyboard focus, a forced-colors outline, minimum
  target size, OS reduced motion, nested preference overrides, and unchanged unrelated styles.
- Storybook retains its preview chunk-size warning. These checks cover foundation behavior in
  one browser. Component-level WCAG conformance, other browser engines, the visual matrix, CI,
  and full release checks remain future gates.

Reproduce repository checks with `npm ci`, `npm test`, `npm run test:coverage`, `npm run lint`,
`npm run format:check`, `npm run check:workspace`, `npm run typecheck`, `npm run build`,
`npm run check:package`, `npm run storybook -- --smoke-test --ci --exact-port`,
`npm run build-storybook`, and `git diff --check`. For browser verification, package with
`npm pack --workspace=@rittick/ui`, import `@rittick/ui/styles.css` in a clean Vite consumer,
and compare computed styles on opt-in elements and unrelated controls while varying viewport,
keyboard focus, and media preferences. Apply corrections to the existing story PR.
The confirmed merge made UI-014 eligible and brought the completed count to thirteen.

## UI-014 — Create component documentation and visual-style showcase template

**Status: Completed on 2026-12-11.**

[PR #13](https://github.com/RittickDatta/rittick-sdk/pull/13) merged implementation
`08b0f4e0296547a68aa1cbdf524491fa04026cc7` into `main` at
`ac2c3e727bc63aa0af13c5bf9927f0c1d9df5caa`. The merged tree matched the verified implementation,
and local `main` was fast-forwarded before UI-015.

Branch `14/rittick-sdk/ui/create-component-docs-and-visual-style-showcase-template` starts at
`be1a3c645a320b01d17c6ad2ba448f512ee949bb`. GitHub confirmed PR #12 merged into `main`,
its tree matched the verified UI-013 implementation, and local `main` was fast-forwarded.
The story PR and branch history identify the UI-014 implementation commit.

### Implementation and acceptance

- `docs/ui/component-documentation-template.md` provides copyable sections for public
  usage, props, variants, visual styles, interaction, accessibility, and evidence.
- `packages/ui/.storybook/visual-style-showcase.tsx` renders a supplied example in six
  independent visual-style scopes. `packages/ui/src/visual-style-showcase.stories.tsx`
  demonstrates it with illustrative surfaces in Light and Dark stories.
- `packages/ui/test/visual-style-showcase.test.tsx` exercises all six labeled scopes and
  their inherited mode in both stories' configurations.
- `ARCHITECTURE.md`, `PROGRESS.md`, and this record document the templates and reconcile
  UI-013. The package source exports, manifest, and dependencies are unchanged. ADR-008 guides
  style coverage and ADR-010 governs verification.

### Verification and recovery

- Clean install, 23 tests, coverage, lint, workspace validation, strict TypeScript, UI and CSS
  build, package check, Storybook startup smoke, and static Storybook builds passed on Node
  22.13.0 and 24.16.0 with npm 10.9.2. Repository formatting and Git whitespace checks passed.
- The static index contained both showcase stories alongside the existing smoke story. In
  headless Edge, each built story rendered six labeled and visually distinct surfaces with
  the expected mode palette and reflowed to one column at 320 CSS pixels.
- `npm pack --workspace=@rittick/ui` reproduced UI-013's 21-file archive byte for byte.
  SHA-1 `ef7df51dbdb9ebc309d7830970809cf02cef6ef5`.
- The Storybook preview retains its chunk-size warning. Real component appearance recipes and
  broad visual, accessibility, CI, and release checks belong to later stories.

Run `npm run storybook` and open **Development → Visual Style Showcase**. For regression
verification, run `npm ci`, `npm test`, `npm run test:coverage`, `npm run lint`,
`npm run format:check`, `npm run typecheck`, `npm run check:workspace`, `npm run build`,
`npm run check:package`, `npm run storybook -- --smoke-test --ci --exact-port`,
`npm run build-storybook`, and `git diff --check`. Apply review corrections to the existing PR.
The confirmed merge made UI-015 eligible and brought the completed count to fourteen.

## UI-015 — Validate package in a clean React consumer application

**Status: Completed.** PR #14 merged at `764c96fe572a4ba2672b6b7111107f6405b5b447`. Its tree matches implementation `24594c9596b7b788f9dddb4bbd6b56b53c5f84eb`.

Branch `15/rittick-sdk/ui/validate-in-clean-react-consumer` starts at
`ac2c3e727bc63aa0af13c5bf9927f0c1d9df5caa`. GitHub confirmed the PR #13 merge and its tree
matched the verified UI-014 implementation. Local `main` was fast-forwarded. The story PR
and branch history identify the UI-015 implementation commit.

### Implementation and acceptance

- Root `npm run check:consumer` calls `scripts/check-ui-react-consumer.mjs` to pack the
  library, report its SHA-256, and install the exact archive in a fresh React app outside
  the workspace.
- The fixture under `scripts/fixtures/ui-react-consumer/` pins React and React DOM 19.3.1,
  React types 19.3.3 and React DOM types 19.3.0, TypeScript 5.9.3, Vite 8.4.2, and Playwright
  Core 1.66.0. These dependencies are isolated to the fixture. The UI package and root
  lockfile are unchanged.
- Strict TypeScript passes in Bundler and NodeNext modes with side-effect imports checked.
  The standalone installation resolves a shared React and React DOM with the UI package,
  resolves the public CSS path, rejects a private deep import, and contains no Tailwind.
- Headless Edge runs the Vite production build. It verifies light and dark palette colors,
  nested visual style inheritance, keyboard focus and Enter activation, reflow at 320 CSS
  pixels, unchanged unrelated styles, and absence of browser page errors.
- The architecture, README, and progress records document how to run the fixture and
  reconcile UI-014. The check follows ADR-001 and ADR-009 packed-consumer boundaries and
  the ADR-010 verification requirements.

### Regression and recovery

- On Node 22.13.0 and 24.16.0 with npm 10.9.2, `npm ci`, `npm test` (23 tests),
  `npm run test:coverage`, lint, workspace validation, typecheck, build, package check,
  packed React consumer, Storybook startup smoke, and static build passed. Formatting and
  Git whitespace checks passed.
- The packed archive matched UI-014 byte for byte. SHA-256
  `87f92e30abe923ede366588c61f19070259cf90023853abed5b95f09ed89056f`.
- Browser verification used Edge 158.0.4370.61. Standalone Playwright Chromium installation,
  other browser engines, production component coverage, SSR consumers, and the complete
  release matrix were outside this run. Storybook retains its preview chunk-size warning.

Run `npm ci` and `npm run check:consumer` with a Playwright Chromium binary available,
use `npm run check:consumer -- --install-browser` to install Chromium, or set
`RITTICK_BROWSER_CHANNEL=msedge` to run installed Edge. On failure, use the reported
temporary app and archive paths to reproduce typecheck, build, or browser verification.
The story PR was confirmed on origin/main after owner merge
and made UI-015A eligible.

## UI-015A — Implement six visual-style token systems and component appearance recipes

**Status: Completed.** PR #15 merged at `4443f96c46af03d85751616a1efa14d9f82bab2b`. Its tree matches verified implementation `f7441d509bef0185a069b5a6fdf8ad050142bf4f`.

Branch `15a/rittick-sdk/ui/implement-visual-style-tokens-and-recipes` starts at
`764c96fe572a4ba2672b6b7111107f6405b5b447`, the verified UI-015 merge. The story PR
and branch history identify the implementation commit. The existing UI-010–UI-014
theme, CSS, styling, accessibility, and showcase foundations are merged on main.

The six palettes of appearance tokens share surface, control, and field recipes.
The stylesheet consumes inherited brand and semantic CSS variables and reuses
UI-013 opt-ins for focus, target size, and reduced motion. Styling tokens are
separate from behavior and the existing public entry points are unchanged.
The confirmed merge made UI-015B eligible and brought the completed count to sixteen.

### Verification and recovery

- On Node 24.16.0 with npm 12.2.0, `npm test` passed all 23 existing tests.
  `npm run test:coverage` passed with 100% statements, branches, functions, and lines
  in the current coverage scope. Lint, formatting, workspace checks, typecheck, build,
  package verification, and Git whitespace checks passed.
- `npm run check:consumer` passed with `RITTICK_BROWSER_CHANNEL=msedge` (Edge
  159.0.4402.55). It checked distinct appearances side by side in light and dark modes,
  hover, disabled/loading, invalid fields, reduced motion, and forced colors, alongside
  the earlier keyboard, layout, scope, and package checks.
- The 21-file packed artifact had SHA-256
  `b113b08e2585e28c67b16909e1056dfab066e9449c13a0c73d4be11c593eb40a`.
  The compiled stylesheet is about 5.4 kB (1.3 kB gzip in the consumer build).
- Storybook initially failed because Vite minified uncompiled Tailwind directives.
  Both Storybook commands now build and load the package CSS. `npm run build-storybook`
  and `npm run storybook -- --smoke-test --ci --exact-port` passed. The static build
  retains the existing preview chunk-size warning.
- Node 22, Firefox, WebKit, formal contrast and assistive-technology audits, and
  visual snapshots were outside this verification run. Portal integration and the
  visual regression gallery remain UI-015B and UI-015C work.

To reproduce, run `npm run build`, `npm run check:package`, and the consumer and
Storybook commands above. Use the temporary fixture path printed by the consumer
script to diagnose a failure. Apply revisions to the same PR.

## UI-015B — Implement visual-style inheritance, per-component overrides and portal support

**Status: Completed.** PR #16 merged at `8d5c15067fb3bfe4174f09954b4db3c4eec63091`. Its tree matches verified implementation `fbee56063efb863306c2d0ce59f011c7e331343a`.

Branch `15b/rittick-sdk/ui/implement-visual-style-inheritance-and-portals` starts at
`4443f96c46af03d85751616a1efa14d9f82bab2b`, the verified UI-015A merge. The story PR
and branch history identify the implementation commit. Local main was fast-forwarded.

The private scope hook projects the existing theme and optional component style into
DOM attributes and CSS variables. The internal React portal uses the scope at its
destination and mounts after server hydration. It uses the existing React DOM peer.
The confirmed merge made UI-015C eligible and brought the completed count to seventeen.

### Verification and recovery

- On Node 24.16.0 with npm 12.2.0, `npm test` and `npm run test:coverage` passed
  all 28 tests with 100% coverage in the configured scope. New coverage includes
  override isolation, nested theme values, default and custom hosts, pending host
  resolution, cleanup, focus retention during updates, server rendering, and hydration.
- Lint, formatting, workspace validation, package build and checks, and Git whitespace
  checks passed. The first typecheck found an explicitly undefined optional prop in
  the Storybook example. Omitting that prop for the default host fixed the check.
- `npm run check:consumer` passed in Edge 159.0.4402.55. The 27-file packed artifact
  had SHA-256 `c6154aeb5b517daa5edbc177d246bb2be094a463c491dfc3d468786cab5498b4`.
- `npm run build-storybook` and `npm run storybook -- --smoke-test --ci --exact-port`
  passed. Both built **Development → Theme Portal** stories passed an Edge check
  for host placement, computed style and theme, keyboard focus, and OS motion
  preference. The custom host check verified that its reduced-motion setting
  did not override the portal's system preference.
- Storybook retains its existing preview chunk-size warning. Node 22, Firefox,
  WebKit, and the broader accessibility and release matrices were outside this run.
  Modal focus and dismissal behavior will be verified with the overlay components.

To reproduce, run `npm test`, `npm run test:coverage`, `npm run build`,
`npm run check:package`, and `npm run check:consumer` with Edge selected through
`RITTICK_BROWSER_CHANNEL=msedge`. Use the Storybook examples for both host types.
Apply review corrections to the existing PR.

## UI-015C — Build visual-style showcase, brand consistency and regression tests

**Status: Completed.** PR #17 merged at `4a56f4d1b5bc890784513aeabc4520093fc4f694`. Its tree matches verified implementation `f0f38ce85a9a33f340b67694bdb6a48249ccba06`.

Branch `15c/rittick-sdk/ui/build-visual-style-showcase-and-regression-tests` starts at
`8d5c15067fb3bfe4174f09954b4db3c4eec63091`, the verified UI-015B merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

Storybook compares a single set of controls across all six styles in both modes and
under a custom brand. The development-only Playwright suite checks the production
stylesheet through static Storybook and compares gallery and interaction baselines.
The confirmed merge made UI-016 eligible and brought the completed count to eighteen.

### Verification and recovery

- `@playwright/test@1.66.0` is pinned as a root development dependency. After
  `npm ci` and `npx playwright install chromium`, baseline creation and the
  follow-up `npm run test:visual` comparison passed all seven tests on Windows
  using Chromium 160.0.8195.19. The suite compares 17 PNGs covering four galleries,
  focus and hover for every style in both modes, and narrow-screen forced colors
  with reduced motion. It also checks actual brand colors, both font families,
  and semantic error colors.
- On Node 24.16.0 with npm 12.2.0, all 28 existing tests passed, with 100% coverage
  in the configured scope. Lint, formatting, workspace validation, typecheck,
  package build and checks, Storybook static build and startup smoke, and Git
  whitespace checks passed.
- The standalone React consumer passed in the same Chromium version. The 27-file
  tarball matched UI-015B byte for byte. SHA-256
  `c6154aeb5b517daa5edbc177d246bb2be094a463c491dfc3d468786cab5498b4`.
- Pixel baselines cover Windows Chromium. Node 22, Firefox, WebKit, other operating
  systems, and broader accessibility and release matrices were outside this run.
  Storybook retains its existing preview chunk-size warning.

Open **Development → Visual Style Showcase** for the four stories. Inspect image
diffs under `test-results/visual` on failure. On the baseline platform, review
intentional changes after `npm run test:visual -- --update-snapshots`, then rerun
`npm run test:visual` in comparison mode. Apply review corrections to the same PR.

## UI-016 — Implement Text and Heading

**Status: Completed.** PR #18 merged at `86f4f5ad09248645780e8f524881c9faf575a184`. Its tree matches verified implementation `6ec41a9b20707622b86577813babaa860a5449a6`.

Branch `16/rittick-sdk/ui/implement-text-and-heading` starts at
`4a56f4d1b5bc890784513aeabc4520093fc4f694`, the verified UI-015C merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

The root entry point exports native Text and Heading components and their prop types.
They use the shared theme scope, scoped compiled typography recipes, native element
semantics, and forwarded React 19 refs. [Typography documentation](docs/ui/typography.md)
covers the public API and both Storybook modes. The confirmed merge made UI-017 eligible and brought the completed count to nineteen.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm test` and `npm run test:coverage` passed
  all 32 tests, with 100% coverage in the configured scope. The new tests cover
  native tags and roles, size independence, attributes and refs, theme overrides,
  inline styles, and server rendering. Lint, formatting, workspace validation,
  typecheck, build, package checks, and Git whitespace checks passed.
- The 33-file packed React consumer passed in Chromium 160.0.8195.19. It verified
  public ESM and declaration resolution, native heading semantics, computed size,
  Cyberpunk tracking, muted colors in both modes, and prior browser regressions.
  The archive SHA-256 was
  `a7ff93f6303d86e3ec5232186f30e043c57591b5a4673a2e621822a9f1ff858a`.
  Explicit return types reduced the initially oversized inferred Text declaration
  to 579 bytes.
- All seven UI-015C visual tests passed against the existing baselines. Both new
  Typography stories rendered all six styles at 320 CSS pixels without horizontal
  overflow in Windows Chromium. Storybook static build passed. The first startup
  smoke found port 6006 occupied. The smoke passed on port 6196.
- Browser checks used Windows Chromium. Node 22, Firefox, WebKit, other operating
  systems, and broader accessibility and release matrices were outside this run.

Run `npm run check:consumer` and `npm run test:visual` after installing Playwright
Chromium. Open **Components → Typography** in Storybook. If its default port is
occupied, run `npm run storybook -- --smoke-test --ci --exact-port --port 6196`
or select another free port. Apply review corrections to the existing PR.

## UI-017 — Implement Label and Link

**Status: Completed.** PR #19 merged at `cb328535b2625bbea7a1a98c07020271afea7bb8`. Its tree matches verified implementation `1aea14123c8fa055bfc36f524ebe025ca6729692`.

Branch `17/rittick-sdk/ui/implement-label-and-link` starts at
`86f4f5ad09248645780e8f524881c9faf575a184`, the verified UI-016 merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

The public Label and Link primitives preserve native association and navigation.
Link protects new-tab opener isolation while retaining other rel tokens. Both
reuse the UI-016 typography stylesheet and the shared theme scope. See the
[component documentation](docs/ui/label-and-link.md). The confirmed merge made UI-018 eligible and brought the completed count to twenty.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 37 tests
  with 100% coverage in the configured scope. The new tests verify label
  association, link attributes and native semantics, forwarded refs and events,
  new-tab relationship tokens, local theme overrides, and server rendering.
  Lint, formatting, workspace validation, typecheck, package build and checks,
  and Git whitespace checks passed.
- The 39-file packed React consumer passed in Chromium 160.0.8195.19. It verified
  that clicking Label focuses the input and that Tab and Enter focus and activate
  Link in forced colors. The archive SHA-256 was
  `1fb9a7ca63e333537225b1e57e39c6c4cf4db1e73cf8f4f87a0dc3c3f04cb5c7`.
- All seven existing visual tests passed against the UI-015C baselines. Both
  **Components → Label and Link** stories rendered all six styles at 320 CSS
  pixels without horizontal overflow in Windows Chromium. Static Storybook
  build and startup smoke on port 6196 passed.
- Node 22, Firefox, WebKit, other platforms, and the broader accessibility and
  release matrices were outside this run.

To reproduce, run `npm run test:coverage`, `npm run check:consumer`, and
`npm run test:visual`. Use the light and dark Storybook stories for the six
styles. Apply review corrections to the same PR.

## UI-018 — Implement Code, Kbd and Blockquote

**Status: Completed.** PR #20 merged at `c009766a855c994cf1ce74ea763e992a4406a0ca`. Its tree matches verified implementation `48c346bf04a9bee4060fdac09092f2161d237843`.

Branch `18/rittick-sdk/ui/implement-code-kbd-and-blockquote` starts at
`cb328535b2625bbea7a1a98c07020271afea7bb8`, the verified UI-017 merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

The public Code, Kbd, and Blockquote primitives retain native semantics, attributes,
and refs. Code and Kbd use the brand monospace font. Blockquote preserves native
citation metadata and a logical start border. The shared stylesheet contains
the scoped recipes. See the [component documentation](docs/ui/code-kbd-blockquote.md).
The confirmed merge made UI-019 eligible and brought the completed count to twenty-one.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 41 tests
  with 100% coverage in the configured scope. The first run found a missing
  import in the new SSR test. Adding it resolved the failure. Lint, workspace
  validation, typecheck, formatting, and Git whitespace checks passed.
  A targeted strict TypeScript check also included the two updated test files
  and the matcher setup, because the test project inherits an exclusion for
  `*.test.tsx`.
- The 48-file packed React consumer passed in Chromium 160.0.8195.19. It verified
  public imports, native tags and citation metadata, custom monospace typography,
  style-specific borders, and wrapping at 320 CSS pixels. Package build and
  allowlist checks passed. Archive SHA-256
  `915d5612ef15f232da95a40094e0410815437326db2ed252bbfd4438654f77fd`.
- All seven existing visual tests passed against unchanged UI-015C baselines.
  Both new stories rendered all six styles at 320 CSS pixels without horizontal
  overflow. Storybook static build and startup smoke on port 6196 passed.
- Browser checks used Windows Chromium. Node 22, Firefox, WebKit, other platforms,
  and the broader accessibility and release matrices were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. See **Components → Code Kbd and Blockquote** in Storybook for both
modes. Apply review corrections to the existing PR.

## UI-019 — Implement Button

**Status: Completed.** PR #21 merged at `d6f2e89ee0145bbc8ae32e7a85107365d2307721`. Its tree matches final review commit `a3d344bceae53240ddb8c1140b92458d90e192ba`.

Branch `19/rittick-sdk/ui/implement-button` starts at
`c009766a855c994cf1ce74ea763e992a4406a0ca`, the verified UI-018 merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

The public Button renders a native button and uses the shared control recipe.
It defaults to the non-submit button type, supports solid and outline variants
and three sizes, and exposes a disabled busy state for loading. See the
[Button documentation](docs/ui/button.md). The confirmed merge made UI-020 eligible and brought the completed count to twenty-two.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 45 tests
  with 100% coverage in the configured scope. Tests cover native button,
  submit and reset behavior, blocked activation while disabled or loading,
  restoration, refs, attributes, theme overrides, and server rendering.
  Lint, typecheck, targeted strict checking of the two updated test files,
  workspace validation, formatting, and Git whitespace checks passed.
- The 51-file packed consumer passed in Chromium 160.0.8195.19, including the
  real Button across six styles, focus, disabled loading, reduced motion and
  forced colors. Package build and allowlist checks passed. Archive SHA-256
  `7c9e8466bf8915916c85329cb9ffc32dfc3987bf849cf0c7e667aa797e171ac9`.
- All nine visual tests passed in comparison mode. Seven prior tests used
  unchanged baselines. Two new galleries cover Button in light and dark across
  all styles, including loading and disabled states, target size, hover,
  focus, outline styling, and Enter and Space activation. Storybook static
  build and startup smoke on port 6196 passed.
- Browser verification used Windows Chromium. Node 22, Firefox, WebKit, other
  platforms, and broader accessibility and release matrices were outside this run.

Reproduce with `npm run test:coverage`, `npm run check:consumer`, and
`npm run test:visual`. Open **Components → Button** in Storybook for light
and dark examples. Apply review corrections to the existing PR.

### Review correction

Button labels remain undecorated on hover. The Button stylesheet overrides the
shared recipe's underline while retaining the focus outline. Both Button variants
passed the no-underline assertion across all six styles in both modes. Updated
the two Button baselines and preserved the seven existing visual regressions.

The corrected branch passed 45 tests, nine visual tests in comparison mode, lint,
typecheck, workspace validation, package verification, and the packed React
consumer in Windows Chromium 160.0.8195.19. The corrected tarball SHA-256 was
`b2c56a46343581e1abc4742c720ab1a91e6386faff4bd8367cc23120909ac50b`.

## UI-020 — Implement Icon and IconButton

**Status: Completed.** PR #22 merged at `836c5bb558652dec92ede2b3f813b3bb8212cbdc`. Its tree matches verified implementation `98b2d5e3b626a16a9b2431e009873e3b96675567`.

Branch `20/rittick-sdk/ui/implement-icon-and-icon-button` starts at
`d6f2e89ee0145bbc8ae32e7a85107365d2307721`, the verified UI-019 merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

Icon renders caller-supplied SVG children with inherited stroke and optional image
semantics. IconButton composes Button with a required accessible label, decorative
artwork, and square targets. See the [component documentation](docs/ui/icon-and-icon-button.md).
The confirmed merge made UI-021 eligible and brought the completed count to twenty-three.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 49 tests
  with 100% coverage in the configured scope. Tests cover SVG dimensions,
  decorative and named image semantics, action labels, theme inheritance, refs,
  loading and disabled activation, and server rendering. Lint, workspace,
  typecheck, targeted strict checking of updated tests, formatting, and Git
  whitespace checks passed.
- The 57-file packed React consumer passed in Chromium 160.0.8195.19. It checked
  square targets, hidden artwork, loading semantics, and prior controls. Package
  build and allowlist checks passed. Archive SHA-256
  `a06a029ca7fd2ce79ce2d3d93a86a143da314a134d7242e2a3ac53d90d0b7989`.
- All 11 visual tests passed in comparison mode against nine prior tests and
  two new light and dark Icon and IconButton baselines. The icon tests verify
  inherited stroke, labeled image semantics, 28-pixel small targets, disabled
  and loading states, and focus order in all six styles. Storybook static
  build and startup smoke on port 6196 passed.
- Browser verification used Windows Chromium. Node 22, Firefox, WebKit, other
  platforms, and broader accessibility and release matrices were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → Icon and IconButton** in Storybook. Apply
review corrections to the existing PR.

## UI-021 — Implement ButtonGroup and ToggleButton

**Status: Completed.** PR #23 merged at `0a7fdde4af2df00c59b5120f4060b6a5b0430ee5`. Its tree matches verified implementation `5bad0e3247a3d01f0aa58a131c82ed76cd5a15b0`.

Branch `21/rittick-sdk/ui/implement-button-group-and-toggle-button` starts at
`836c5bb558652dec92ede2b3f813b3bb8212cbdc`, the verified UI-020 merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

ButtonGroup exposes grouping semantics and responsive horizontal or vertical
layout with native tab order. ToggleButton composes Button with state reflected
through `aria-pressed` and supports both controlled and uncontrolled use. See
the [component documentation](docs/ui/button-group-and-toggle-button.md).
The confirmed merge made UI-022 eligible and brought the completed count to twenty-four.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 54 tests
  with 100% coverage in the configured scope. Tests cover native group semantics,
  independent toggles, controlled and uncontrolled state, canceled events,
  disabled and loading activation, refs, and SSR. Lint, typecheck, targeted
  strict checking of the updated tests, workspace validation, formatting, and
  Git whitespace checks passed.
- The packed React consumer passed in Windows Chromium 160.0.8195.19. It verified
  vertical layout, a visible pressed border in forced colors, Space activation,
  and native Tab order. Package build and allowlist checks passed. The 63-file
  archive SHA-256 was
  `d6874ea6ad4d48cceb0ae7a676f23bffe5fd0ad9ad24659bc05f7b985349d562`.
- All 13 visual tests passed in comparison mode, including two new baselines
  covering both orientations, independent pressed states, Enter and Space,
  and visible focus across six styles in light and dark. The 11 earlier
  tests passed against unchanged baselines. Storybook static build and startup
  smoke on port 6196 passed.
- Browser checks used Windows Chromium. Node 22, Firefox, WebKit, other platforms,
  and broader accessibility and release matrices were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → ButtonGroup and ToggleButton** in Storybook.
Apply review corrections to the same PR.

## UI-022 — Implement Box and Separator

**Status: Completed.** PR #24 merged at `df9981aaa8db30236686ff98acb377719d1a3c77`. Its tree matches verified implementation `298c9a9500df7bc38f2d758346a648cf279c2cb7`.

Branch `22/rittick-sdk/ui/implement-box-and-separator` starts at
`0a7fdde4af2df00c59b5120f4060b6a5b0430ee5`, the verified UI-021 merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

Box retains the selected native layout element and its ref type, with opt-in
padding presets. Separator supports visible semantic and decorative rules in
horizontal and vertical layouts. See the [component documentation](docs/ui/box-and-separator.md).
The confirmed merge made UI-023 eligible and brought the completed count to twenty-five.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 58 tests
  with 100% coverage in the configured scope. Tests cover Box element
  semantics, native attributes and refs, Separator orientation, themed
  borders, decorative semantics, and SSR. Lint, formatting, workspace
  validation, typecheck, targeted strict checking of the updated tests,
  package build and checks, and Git whitespace checks passed.
- The packed React consumer passed in Windows Chromium 160.0.8195.19. It checked
  Box padding, native semantic separators, and a visible decorative vertical
  rule. The 69-file archive SHA-256 was
  `b275e272783149ecfbbc6dd76ff3f2381e91f78912e018f78f9dbcfc5823d312`.
- All 15 visual tests passed in comparison mode. The two new baselines cover
  both modes. The corresponding browser tests verify 320 CSS pixel reflow
  and both orientations across all six styles. The 13 previous tests passed
  against unchanged baselines. Storybook static build and startup smoke on
  port 6196 passed.
- Browser verification used Windows Chromium. Node 22, Firefox, WebKit, other
  platforms, and broader accessibility and release matrices were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Use **Components → Box and Separator** in Storybook. Apply review
corrections to the existing PR.

## UI-023 — Implement Stack, HStack and VStack

**Status: Completed.** PR #25 merged at `c5ad27a70c3c74f45103ee90e39c28a87652ecf0`. Its tree matches verified implementation `7716689da4baf10c29073316cfbddcb6b304151d`.

Branch `23/rittick-sdk/ui/implement-stack-hstack-and-vstack` starts at
`df9981aaa8db30236686ff98acb377719d1a3c77`, the verified UI-022 merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

Stack composes Box to retain selectable native semantics, padding, attributes,
and element-specific refs. HStack and VStack select a fixed axis. Shared
scoped CSS sets direction, gap, and optional wrapping. See the [Stack documentation](docs/ui/stack.md).
The confirmed merge made UI-024 eligible and brought the completed count to twenty-six.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 62 tests
  with 100% coverage in the configured scope. Tests cover default and fixed
  axes, native elements and refs, DOM order, layout attributes and server
  rendering. Lint, formatting, workspace validation, typecheck, targeted
  strict checking of the updated tests, build, package checks, and Git
  whitespace checks passed.
- The packed React consumer passed in Windows Chromium 160.0.8195.19 and
  verified computed directions, spacing, wrapping and public imports. The
  72-file archive SHA-256 was
  `f87066990284681999bdbbdf606331ab543272fca620ea4f1301fc7e26a4f4cd`.
- All 17 visual tests passed in comparison mode, including two new stack
  screenshots and a 320 CSS pixel wrap check in both modes. The 15 prior
  tests passed against unchanged baselines. Storybook static build and
  startup smoke on port 6196 passed.
- Browser checks used Windows Chromium. Node 22, Firefox, WebKit, other
  platforms, and broader accessibility and release checks were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → Stack** in Storybook. Apply review corrections
to the same PR.

### Post-merge Storybook correction

On the original UI-023 branch, connected the Storybook controls for element,
padding, gap, direction, and wrapping to the rendered stacks. Added a Chromium
regression that changes the controls through the Storybook manager and checks
the live preview. Package implementation files and screenshot baselines were
unchanged.
The correction passed 62 unit tests and 18 visual tests, including the live
Controls regression, plus lint, typecheck, formatting, and the static build.

## UI-024 — Implement Flex and Grid

**Status: Completed.** PR #26 merged at `f104954b52bfbc587bb641fd359781997ebdfdf1`. Its tree matches final reviewed implementation `3249c6057afc78ec9a22ff4f94c25f9630c132b9`.

Branch `24/rittick-sdk/ui/implement-flex-and-grid` starts at
`c5ad27a70c3c74f45103ee90e39c28a87652ecf0`, the verified UI-023 merge. Local main was
fast-forwarded. The story PR and branch history identify the implementation commit.

Flex composes Stack and adds cross-axis alignment and main-axis justification.
Grid composes Box and accepts equal-width column counts or CSS track definitions.
Both use the shared spacing presets and retain native semantics and refs. See
the [component documentation](docs/ui/flex-and-grid.md). The confirmed merge made UI-025 eligible and brought the completed count to twenty-seven.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 66 tests
  with 100% coverage in scope. Tests cover defaults, direction, alignment,
  numeric and CSS track templates, fallback for an invalid count, native
  semantics and refs, and server rendering. Lint, formatting, typecheck,
  targeted strict checking of updated tests, workspace validation, build,
  package verification, and Git whitespace checks passed.
- The packed React consumer passed in Windows Chromium 160.0.8195.19 and
  verified computed Flex alignment and two equal Grid tracks. The 78-file
  archive SHA-256 was
  `358df2a11065b83cb92527be969c55bcc3c6e5efb83f0ad9803b119a3cccb32a`.
- All 19 visual tests passed in comparison mode. Two new baselines cover the
  six styles in light and dark, with a two-to-one-column Grid reflow check at
  320 CSS pixels. The 17 prior tests passed with unchanged baselines.
  Storybook static build and startup smoke on port 6196 passed.
- Browser checks used Windows Chromium. Node 22, Firefox, WebKit, other
  platforms, and broader accessibility and release matrices were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → Flex and Grid** in Storybook. Apply review
corrections to the same PR.

### Review correction

Connected the Storybook Flex controls to the rendered header and added a separately
labeled Grid columns control. A Chromium manager test changes Flex direction to
column and Grid columns to one, verifying the preview updates independently.
All 66 unit tests and 20 visual tests passed. The existing screenshots matched.
Lint, typecheck, Storybook static build, formatting, and whitespace checks passed.

## UI-025 — Implement Container and Spacer

**Status: Completed.** PR #29 merged at `9fbc472391b78d753b5ac3becbaaf8b3e7a1588e`. Its tree matches verified implementation `2e24afd451d519bb94989367976723b6ae9f974d`.

Branch `25/rittick-sdk/ui/implement-container-and-spacer` starts at
`8084ae81c57ab0f91e58aaf2883f8f96ca35a87f`, synchronized main. The verified UI-024 merge is in its ancestry and the
base also includes the Storybook Controls follow-ups.

Container composes Box with width presets, logical centering, and the responsive
gutter rule. Spacer is decorative and supports a fixed logical length or flex
growth. See the [component documentation](docs/ui/container-and-spacer.md).
The confirmed merge made UI-026 eligible and brought the completed count to twenty-eight.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 70 tests
  with 100% coverage in scope. Tests cover native semantics, width presets,
  gutter opt-out, fixed and flexible spacers, refs, and SSR. Lint, formatting,
  typecheck, targeted strict checking of updated tests, workspace validation,
  package build and verification, and Git whitespace checks passed.
- The 84-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It verified the width cap, responsive gutters, fixed spacer height, and
  flexible growth. The initial check expected 24px at the large breakpoint.
  The existing gutter rule correctly computes 32px, and the corrected test
  passed. Archive SHA-256
  `fe72e9399d392d8687b4405da5c7d976625eda982bc2c023222df274425abf1c`.
- All 30 visual tests passed in comparison mode. The 27 prior tests passed
  unchanged. The three new tests cover light and dark baselines, layout at
  320 CSS pixels, and live gutter and spacer-size controls. Storybook static
  build and startup smoke on port 6196 passed.
- Browser checks used Windows Chromium. Node 22, Firefox, WebKit, other
  platforms, and broader release checks were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → Container and Spacer** in Storybook. Apply
review corrections to the same PR.

## UI-026 — Implement Card and composable subcomponents

**Status: Completed.**

PR #30 merged at `3835181542969eb08af445fdbfd5f1fd1c29bc6f`.
The merged tree matches implementation `36a32215ce476c0f3be46396ea7450e16a70f24c`.

Branch `26/rittick-sdk/ui/implement-card-and-composable-subcomponents` starts at
`9fbc472391b78d753b5ac3becbaaf8b3e7a1588e`, the verified UI-025 merge. Local main
was fast-forwarded. The story PR and branch history identify the implementation
commit.

Card uses the shared surface recipe with semantic Box elements and scoped theme
values. Header, title, description, content, and footer reuse existing layout and
typography primitives. See the [Card documentation](docs/ui/card.md).
Completion becomes effective after owner merge and confirmation.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 73 tests
  with 100% coverage in scope. Tests cover optional composition, native
  semantics and refs, local theme overrides, and SSR. Lint, formatting,
  typecheck, targeted strict checking of the new and updated tests, workspace
  validation, package build and verification, and Git whitespace checks passed.
- The 87-file packed React consumer passed in Windows Chromium 160.0.8195.19
  with semantic heading and article markup, computed layout, and a scoped
  Glassmorphism override. Archive SHA-256
  `21aa3b00d136a3e7d7fe866f19b0a7c39c8f2acfe47f3267fec6aba1f1a48bdd`.
- All 33 visual tests passed in comparison mode. The 30 prior tests used
  their existing baselines. Three new tests cover six styles in both modes,
  320 CSS pixel reflow, forced colors, and live title, description and footer
  controls. Storybook static build and startup smoke on port 6196 passed.
- Browser checks used Windows Chromium. Node 22, Firefox, WebKit, other
  platforms, and the broader release matrix were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → Card** in Storybook. Apply review corrections
to the same PR.

## UI-027 — Implement Avatar and AvatarGroup

**Status: Completed.**

GitHub confirmed PR #31 merged at `94cfc312032dd3298ee2ac3f6f3ff29da305649a`.
The merged tree matches verified implementation `2330ab6816d7f806132192674c51c36c90624420`.
Local main was fast-forwarded. The verified merge brought the completed count to 30.

Branch `27/rittick-sdk/ui/implement-avatar-and-avatar-group` starts at
`3835181542969eb08af445fdbfd5f1fd1c29bc6f`, the verified UI-026 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective after owner merge and confirmation.

Avatar reuses the scoped surface recipe and displays initials or custom text
until the portrait loads. AvatarGroup limits visible children in order and
labels the overflow count. See [Avatar and AvatarGroup](docs/ui/avatar.md).
No dependencies or package boundaries changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 78 tests,
  with 100% line coverage and 97.7% branch coverage in scope. Lint, formatting,
  typecheck, workspace validation, package build and verification, and Git
  whitespace checks passed.
- The 93-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It checked successful and failed image loads and the named overflow.
  Archive SHA-256 `7b536ee0fbe4ee4af6876c075eb0e3ea8987b670d3b2915fd7e8dec1dfde1380`.
- All 36 visual tests passed, including 33 previous tests on their existing
  baselines. New checks cover six styles in both modes, 320 CSS pixel reflow,
  and live name, size, and maximum controls. The Storybook static build and
  startup smoke on port 6196 passed.
- Browser checks used Windows Chromium. Node 22, Firefox, WebKit, other
  platforms, and the broader release matrix were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → Avatar and AvatarGroup** in Storybook.
Apply review corrections to the same PR.

## UI-028 — Implement AspectRatio and responsive Image

**Status: Completed.**

GitHub confirmed PR #32 merged at `a48c51719f3183f131a9d93bb246a776b8e53f13`.
The merged tree matches verified implementation `6835ae6a28a86689d08e2fe01cdc8062fad27b27`.
Local main was fast-forwarded. The verified merge brought the completed count to 31.

Branch `28/rittick-sdk/ui/implement-aspect-ratio-and-responsive-image` starts at
`94cfc312032dd3298ee2ac3f6f3ff29da305649a`, the verified UI-027 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

AspectRatio uses a positive numeric width-to-height ratio with a square fallback.
Image requires alt text, accepts native responsive attributes, and uses the
compiled stylesheet to shrink within its container or fill an AspectRatio frame.
The package root exports both components and prop types.
See [AspectRatio and Image](docs/ui/media.md). No dependencies were added.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 86 tests
  including the 78 prior tests. Coverage was 100% for lines and 97.79% for branches.
  New tests cover refs, ratio defaults and invalid values, native image
  attributes, decorative semantics, and server rendering.
- Lint, formatting, workspace validation, typecheck, build, package validation,
  and Git whitespace checks passed. The packed React consumer passed in
  Windows Chromium 160.0.8195.19 and verified source selection, frame sizing, and
  object fit. The initial package validation exposed missing CSS selectors in the
  package check allowlist. The corrected allowlist passed.
- `npm run test:visual` built and served Storybook and passed all 38 tests,
  including 36 existing tests with their original baselines and two new checks
  for narrow-viewport resizing and live controls. The sandboxed run could not
  launch Chromium. The successful run used the regular Windows Chromium installation.
- Node 22, Firefox, WebKit, other platforms, and broader release checks were
  outside this verification run.

Rerun `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → AspectRatio and Image** in Storybook.
Apply review corrections to the same PR.

## UI-029 — Implement ScrollArea

**Status: Completed.**

GitHub confirmed PR #33 merged at `70f433911f2b19a02279cd3ef2ba797e6e0b86b7`.
The merged tree matches verified implementation `d60a94759592821d3016e6d8fce8e2d1b302a82f`.
Local main was fast-forwarded. The verified merge brought the completed count to 32.

Branch `29/rittick-sdk/ui/implement-scroll-area` starts at
`a48c51719f3183f131a9d93bb246a776b8e53f13`, the verified UI-028 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

ScrollArea exposes a native scrolling div with vertical, horizontal, and
two-axis overflow, optional landmark naming, and the shared visible focus style.
Consumers constrain the viewport through their layout. Browser and OS settings
control scrollbar appearance. See [ScrollArea](docs/ui/scroll-area.md).
No dependencies were added.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 89 tests,
  including 86 prior tests, with 100% line and 97.91% branch coverage. New unit
  coverage includes accessible naming, axis and tab order props, events, refs,
  and server rendering.
- Lint, formatting, workspace validation, typecheck, build, package validation,
  and Git whitespace checks passed.
- The 102-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It checked the viewport's dimensions, CSS overflow, focus, and keyboard
  scrolling. The initial run moved focus before the existing color-mode
  tab-order assertion. Moving the new check after the existing assertions
  preserved both checks. Archive SHA-256
  `3481ef5a6166ae5b73134cbeb4847b071b501c59fe23887a78cd26b7fa70dd86`.

- Storybook built and served successfully. All 40 Chromium tests passed,
  including the 38 existing tests with their original baselines. New tests
  cover keyboard entry and exit, forced-colors focus, viewport reflow at
  320 CSS pixels, horizontal keyboard scrolling, and live axis controls.
  The initial test pressed Tab before establishing focus in the story.
  Starting at the adjacent link made the keyboard check deterministic.
- Node 22, Firefox, WebKit, other platforms, and the broader release matrix
  were outside this run.

Run `npm run test:coverage`, `npm run check:consumer`, and `npm run test:visual`
to reproduce. Open **Components → ScrollArea** in Storybook. Apply review
corrections to the same PR.

## UI-030 — Test and document all atomic primitives and visual styles

**Status: Completed.**

GitHub confirmed PR #34 merged at `cf0b6be821b20ab04c82d75e029d2b372db8acad`.
The merged tree matches verified implementation `72736b879169d0d5f1a40bffecfed7c73a921eba`.
Local main was fast-forwarded. The verified merge brought the completed count to 33.

Branch `30/rittick-sdk/ui/test-and-document-atomic-primitives-and-visual-styles`
starts at `70f433911f2b19a02279cd3ef2ba797e6e0b86b7`, the verified UI-029 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

The Storybook atomic primitives gallery composes all 32 public components
introduced in UI-016 through UI-029 in all six styles in light and dark modes.
The [atomic primitives guide](docs/ui/atomic-primitives.md)
links each component family to its reference and describes style treatments
and verification. This story changes development stories, tests, and
documentation. No runtime code or dependencies changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 89 existing
  tests, with 100% line and 97.91% branch coverage. Lint, formatting, workspace
  validation, typecheck, build, package validation, and Git whitespace checks
  passed. The reference lists all 32 public components and its local guide
  links resolve.
- The 102-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  Its archive SHA-256 matches UI-029,
  `3481ef5a6166ae5b73134cbeb4847b071b501c59fe23887a78cd26b7fa70dd86`.

- Storybook built and served successfully. All 42 Chromium tests passed,
  including 40 existing tests with their original baselines. The two new
  tests verify the complete gallery in both modes, keyboard toggle isolation,
  and 320 CSS pixel reflow. The new Windows baselines were reviewed and then
  verified in comparison mode.
- Node 22, Firefox, WebKit, non-Windows baselines, and the broader release
  matrix were outside this run.

Run `npm run test:coverage`, `npm run test:visual`, and `npm run check:consumer`
to reproduce. Open **Development → Atomic Primitives** in Storybook for the
light and dark galleries. Apply review corrections to the same PR.

## UI-031 — Implement Field and form composition primitives

**Status: Completed.**

GitHub confirmed PR #35 merged at `b190fb1d4f6ea25907f22ad29462fa8f603bbbca`.
The merged tree matches verified implementation `b56421aa6c14164dfa36f32c1bb4eee3fb623c0d`.
Local main was fast-forwarded. The verified merge brought the completed count to 34.

Branch `31/rittick-sdk/ui/implement-field-and-form-composition-primitives`
starts at `cf0b6be821b20ab04c82d75e029d2b372db8acad`, the verified UI-030 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

Field connects one caller-rendered control to a visible label, optional help,
and error. It provides stable IDs and passes required, disabled, and ARIA
attributes to the control. Fieldset uses a native legend and fieldset behavior.
Both export from the package root. Callers own values, validation, and
submission. See [Field and Fieldset](docs/ui/field.md). No dependencies changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 94 tests,
  including 89 existing tests. Coverage was 100% for lines and 98.14% for branches.
  New cases cover native control props, label/help/error association, error
  removal, separate IDs, disabled grouping, refs, and server rendering.
- Lint, formatting, workspace validation, typecheck, library build, package
  validation, and Git whitespace checks passed.

- The 108-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It verified label activation, native required validity, accessible message
  links, and FormData. The initial consumer runs exposed a duplicate
  fixture variable and an ambiguous locator after adding a second email
  control. Both were corrected. Archive SHA-256
  `8201ed2fef0ee065bc719bacca1a7a5e6d02465a1934d426b1ae8d2c40609817`.
- Storybook built and served successfully. All 45 Chromium tests passed in
  comparison mode, including 42 existing tests with their original baselines.
  The three new cases verify light and dark coverage across all six styles,
  320 CSS pixel reflow, keyboard navigation, and live error and disabled states.
  The controls test passed after switching to Storybook's accessible switches.
- Node 22, Firefox, WebKit, other platforms, and the broader release matrix
  were outside this run.

Run `npm run test:coverage`, `npm run test:visual`, and `npm run check:consumer`
to reproduce. Open **Components → Field and Fieldset** in Storybook.
Apply review corrections to the same PR.

## UI-032 — Implement Input

**Status: Completed.**

GitHub confirmed PR #36 merged at `2ed343e6fccd914a29cbcfd73a3356596a7469ba`.
The merged tree matches verified implementation `52bb0e367436a8f77461eacc2845346ad45744db`.
Local main was fast-forwarded. The verified merge brought the completed count to 35.

Branch `32/rittick-sdk/ui/implement-input` starts at
`b190fb1d4f6ea25907f22ad29462fa8f603bbbca`, the verified UI-031 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

Input wraps a native input with the existing field recipe, scoped theme
tokens, and shared focus and motion styles. It preserves native props, refs,
controlled and uncontrolled values, and form behavior. It accepts control
props from Field. See [Input](docs/ui/input.md). No dependencies changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 99 tests,
  including 94 existing tests. Coverage was 100% for lines and 98.15% for
  branches. New tests cover native attributes, refs and values, Field
  composition, and server rendering.
- Lint, formatting, workspace validation, typecheck, library build, package
  validation, and Git whitespace checks passed.

- The 111-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It verified Field composition, native required validity and FormData, the
  visual-style override, and the invalid border. Archive SHA-256
  `aaf862f17513c873fb0b81cbcb22faa2462d8e9e8f1096f76ef95143c32ba9c8`.
- Storybook built and served successfully. All 48 Chromium tests passed in
  comparison mode, including 45 existing tests with their original baselines.
  The three new cases verify six styles in both color modes, 320 CSS pixel
  reflow, styling for invalid and focused inputs, reduced motion, keyboard
  editing, and native read-only and disabled controls.
- Node 22, Firefox, WebKit, other platforms, and the broader release matrix
  were outside this run.

Run `npm run test:coverage`, `npm run test:visual`, and `npm run check:consumer`
to reproduce. Open **Components → Input** in Storybook.
Apply review corrections to the same PR.

## UI-033 — Implement PasswordInput

**Status: Completed.**

GitHub confirmed PR #37 merged at `4c67567ed4ddef3526d1a91a8eed49aa1eac7edc`.
The merged tree matches verified implementation `41aa2b38f6bc35e0cb2a6e16fd786ccc10ecb195`.
Local main was fast-forwarded. The verified merge brought the completed count to 36.

Branch `33/rittick-sdk/ui/implement-password-input` starts at
`2ed343e6fccd914a29cbcfd73a3356596a7469ba`, the verified UI-032 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

PasswordInput composes the existing Input and Button. It starts masked,
keeps the native input mounted, and uses a keyboard-operable non-submit
button to change visibility. It defaults to current-password autocomplete,
works with Field, and applies visual-style overrides to both controls.
See [PasswordInput](docs/ui/password-input.md). No dependencies changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 103 tests,
  including 99 existing cases. Coverage was 100% for lines and 98.25% for branches.
  The new cases cover native input identity and values, controlled edits,
  label and description composition through Field, read-only and disabled states,
  and server-rendered masking.
- Lint, formatting, workspace validation, typecheck, library build, package
  validation, and Git whitespace checks passed.
- The 114-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It verified the native autocomplete override, both visibility states,
  non-submit button type, and FormData. Archive SHA-256
  `c3db2a8bd0bf35509a96b3db75e51f8bbf89d29aca27e0d3d71c133b0b94297a`.

- Storybook built and served successfully. All 51 Chromium tests passed in
  comparison mode, including 48 existing cases on their original baselines.
  Three new cases cover all six styles in both modes, 320 CSS pixel reflow,
  forced-colors focus, keyboard show and hide, and disabling both controls.
- Initial checks needed test corrections. Label queries now include the
  visible required indicator and assert the accessible name separately.
  The existing consumer comparison is scoped to its six style samples.
  The server test accepts either casing of the autocomplete attribute.
- Node 22, Firefox, WebKit, other platforms, and the broader release matrix
  were outside this run.

Run `npm run test:coverage`, `npm run test:visual`, and `npm run check:consumer`
to reproduce. Open **Components → PasswordInput** in Storybook.
Apply review corrections to the same PR.

## UI-034 — Implement Textarea and SearchInput

**Status: Completed.**

GitHub confirmed PR #38 merged at `79053ec2784796d8b533eda25fe95555c5b98f6f`.
The merged tree matches verified implementation `44b9680c2cf888e192e6407f85982e1b6bb3e410`.
Local main was fast-forwarded. The verified merge brought the completed count to 37.

Branch `34/rittick-sdk/ui/implement-textarea-and-search-input` starts at
`4c67567ed4ddef3526d1a91a8eed49aa1eac7edc`, the verified UI-033 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

Textarea applies the existing field recipe and text-control styles to a
native multiline control with vertical resizing. SearchInput uses Input
with the native search type. Both preserve refs, form behavior, and Field
composition. See [Textarea and SearchInput](docs/ui/textarea-and-search-input.md).
No dependencies changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 108 tests,
  including 103 existing cases. Coverage was 100% for lines and 98.25% for
  branches. New tests cover native attributes, refs, values, Field associations,
  form data, and server rendering.
- Lint, formatting, workspace validation, typecheck, library build, package
  validation, and Git whitespace checks passed.
- The 120-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It verified the native search type, textarea rows and resize behavior, and
  search and multiline values in FormData. Archive SHA-256
  `b167a2c56f79989b14c30905ab1bb70b60ff184237616486d2e81d7afa735487`.

- Storybook built and served successfully. All 54 Chromium tests passed in
  comparison mode, including 51 existing cases on their original baselines.
  Three new cases cover all six styles in light and dark, 320 CSS pixel
  reflow, native search submission and multiline keyboard editing, and
  disabling the controls through Field.
- Node 22, Firefox, WebKit, other platforms, and the broader release matrix
  were outside this run.

Run `npm run test:coverage`, `npm run test:visual`, and `npm run check:consumer`
to reproduce. Open **Components → Textarea and SearchInput** in Storybook.
Apply review corrections to the same PR.

## UI-035 — Implement InputGroup and NumberInput

**Status: Completed.**

GitHub confirmed PR #39 merged at `0a23071fe8311ab7fa0f12ef3d477917a7dbe192`.
The merged tree matches verified implementation `7f105a3ff0ccbc59645434a79410107e69334531`.
Local main was fast-forwarded. The verified merge brought the completed count to 38.

Branch `35/rittick-sdk/ui/implement-input-group-and-number-input` starts at
`79053ec2784796d8b533eda25fe95555c5b98f6f`, the verified UI-034 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

InputGroup places optional start and end content around an intact control,
preserving text direction and native tab order. NumberInput specializes Input
with the native number type and its value, step, and constraint behavior.
See [InputGroup and NumberInput](docs/ui/input-group-and-number-input.md).
No dependencies changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 113 tests,
  including 108 existing cases. Coverage was 100% for lines and 98.31% for
  branches. New tests cover optional and named grouping, refs, Field
  associations, native numeric props and form values, controlled empty
  values, and server rendering.
- Lint, formatting, workspace validation, typecheck, library build, package
  validation, and Git whitespace checks passed.
- The 126-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It verified the visible prefix, native numeric stepping, FormData, and
  step-mismatch validation. Archive SHA-256
  `d627f0f02dfbdb9531d16c54a12ed8f5df3783b29a8506a47fc2e467ddb49779`.

- Storybook built and served successfully. All 57 Chromium tests passed in
  comparison mode, including 54 existing cases on their original baselines.
  Three new cases cover all six styles in light and dark, 320 CSS pixel
  reflow, bounds-aware keyboard stepping, native reset, RTL add-on order,
  and collapsing an empty slot.
- Node 22, Firefox, WebKit, other platforms, and the broader release matrix
  were outside this run.

Run `npm run test:coverage`, `npm run test:visual`, and `npm run check:consumer`
to reproduce. Open **Components → InputGroup and NumberInput** in Storybook.
Apply review corrections to the same PR.

## UI-036 — Implement Checkbox and CheckboxGroup

**Status: Completed.**

GitHub confirmed PR #40 merged at `eb6e748c13a5281b19217a7b0540099d29e6df04`.
The merged tree matches verified implementation `a1adbdb68c8695b1fa456205a0fd598d3098401d`.
Local main was fast-forwarded. The verified merge brought the completed count to 39.

Branch `36/rittick-sdk/ui/implement-checkbox-and-checkbox-group` starts at
`0a23071fe8311ab7fa0f12ef3d477917a7dbe192`, the verified UI-035 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

Checkbox retains the native input and uses scoped accent and focus styles.
The indeterminate prop synchronizes the mixed state with the native
property. CheckboxGroup composes Fieldset for a legend and group disabling
and can supply an inherited name for FormData. See
[Checkbox and CheckboxGroup](docs/ui/checkbox.md). No dependencies changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 119 tests,
  including 113 prior cases. Coverage was 100% for lines and 97.83% for branches.
  New cases verify refs, controlled and uncontrolled selection, native mixed
  state, FormData, group disabling, and server rendering. The initial test
  used a value matcher that excludes checkboxes. The final test checks the
  native value attribute and checked state separately.
- Lint, formatting, workspace validation, typecheck, library build, package
  validation, and Git whitespace checks passed.
- The 132-file packed React consumer passed in Windows Chromium 160.0.8195.19.
  It verified shared names, keyboard selection, and multiple FormData
  entries. Archive SHA-256
  `b9377299121c1d5f0e697a3ce40d48ad6c46c868b70118c607bcef5cb2cc8918`.
- Storybook built and served successfully. All 60 Chromium tests passed in
  comparison mode, including 57 existing cases on their original baselines.
  Three new tests cover all six styles in light and dark, 320 CSS pixel
  reflow, forced-colors focus, keyboard selection, and native group disabling.
- Node 22, Firefox, WebKit, other platforms, and the broader release matrix
  were outside this run.

Run `npm run test:coverage`, `npm run test:visual`, and `npm run check:consumer`
to reproduce. Open **Components → Checkbox and CheckboxGroup** in Storybook.
Apply review corrections to the same PR.

## UI-037 — Implement RadioGroup

**Status: Completed.**

GitHub confirmed PR #41 merged at `7d705982f814c0ef980413a4250ef0516d78d7f4`.
Its tree matches implementation `4f816cfcc36349baae8aaf6592311e228874c6e3`.
Local main was fast-forwarded. The verified merge brought the completed count to 40.

Branch `37/rittick-sdk/ui/implement-radio-group` starts at
`eb6e748c13a5281b19217a7b0540099d29e6df04`, the verified UI-036 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

RadioGroup uses a named Fieldset and native radio inputs for single
selection. It supports controlled and uncontrolled selection, independent
generated names, required groups, and disabling at group and item level.
See [RadioGroup](docs/ui/radio-group.md). No dependencies changed.

### Verification and recovery

- On Node 24.16.0 and npm 12.2.0, `npm run test:coverage` passed all 124 tests,
  including 119 prior cases. Coverage was 100% for lines and 97.95% for branches.
  New cases exercise group names, native props and refs, controlled selection,
  group and item disabling, FormData, and server rendering.
- Lint, formatting, workspace validation, typecheck, and Git whitespace
  checks passed after aligning the generated ID name with the lint convention.

- The library build, package validation, and 135-file packed React consumer
  passed. Windows Chromium 160.0.8195.19 verified native arrow navigation
  past a disabled option, mutual exclusion, and FormData. Archive SHA-256
  `8ff968a09fee6dad640509b69845a73c6cc3d6e5f5c1a610c08b897b6d951527`.
- Storybook built and served successfully. All 63 Chromium tests passed in
  comparison mode, including 60 prior cases with their existing baselines.
  New tests cover six styles in light and dark, 320 CSS pixel reflow,
  forced-colors focus, independent groups, and native keyboard selection.
  The first preview startup failed. The subsequent targeted and full runs
  passed after the visual and packaging commands were run separately.
- Node 22, Firefox, WebKit, other platforms, and the broader release matrix
  were outside this run.

Run `npm run test:coverage`, `npm run test:visual`, and `npm run check:consumer`
to reproduce. Open **Components → RadioGroup** in Storybook.
Apply review corrections to the same PR.

## UI-038 — Implement Switch

**Status: Completed.** PR #42 merged at `ffdd9649a22d0db213cc469c28bda112c701bdc1`.
Its tree matches implementation `6fdd08f51664641d8c7a1fbe618d080f1256f94b`.
Local main was fast-forwarded. The verified merge brought the completed count to 41.

Branch `38/rittick-sdk/ui/implement-switch` starts at
`7d705982f814c0ef980413a4250ef0516d78d7f4`, the verified UI-037 merge.
The story PR and branch history identify the implementation commit.
Completion becomes effective on verified merge of the story PR.

Switch uses native checkbox behavior with switch semantics and a themed
track. See [Switch](docs/ui/switch.md). No dependencies changed.

On Node 24.16.0 and npm 12.2.0, all 127 unit and server-rendering tests
passed with 100% line and 97.95% branch coverage. Lint, formatting,
workspace validation, typecheck, library build, and package validation passed.

Rerun `npm run test:coverage`, `npm run test:visual`, and
`npm run check:consumer` to reproduce. Apply review corrections in the story PR.

All 65 Chromium tests passed in comparison mode, including 63 regressions.
The new tests cover the six styles in both modes, forced-colors focus,
keyboard activation, and reflow at 320 CSS pixels. The packed React consumer
passed in Windows Chromium 160.0.8195.19 and verified keyboard activation
and FormData. The 138-file archive SHA-256 was
`dc0e0d4f51af1a38536ba87ab43860055acb033a608a3df25c5f89be7f8e8e52`.
Node 22, Firefox, WebKit, and broader release checks were outside this run.

## UI-039 — Implement Select

**Status: Completed.** PR #44 merged at `452b2c6f57de870a00ef3d3a64327756eda9c0aa`.
The merged tree matches verified implementation `cdf799a5d0f1a8f82ea0ae6fa24c7de7103d6477`.
Local main was fast-forwarded and the completed count is 42.

Branch `39/rittick-sdk/ui/implement-select` starts at
`2eba8f45ea573107b3142333e243373539911511`. The base includes the verified
UI-038 merge and Storybook palette PR #43. Completion becomes effective on
verified merge of the story PR.

Select wraps a native single-selection control with scoped field styles,
Field composition, refs, and native submission. See [Select](docs/ui/select.md).
No dependencies changed. The open options menu follows browser and OS rendering.

On Node 24.16.0 and npm 12.2.0, all 130 unit and server-rendering tests
passed with 100% line and 97.95% branch coverage. The initial unit run
identified a role-query issue with explicit size. Select now uses the native
default size.

Rerun `npm run test:coverage`, `npm run test:visual`, and
`npm run check:consumer` to reproduce. Open **Components → Select** in Storybook.

The full Chromium run passed 69 tests, including 67 regressions. The new
tests exercise all six styles in both color modes, narrow viewport reflow,
disabled options, required validation, and isolation between selections.
Lint, formatting, workspace validation, typecheck, build, package validation,
and the packed React consumer passed. The 141-file archive SHA-256 was
`a2578a38759328c95739dc590692b703ea5e45fe2698a09ac2a2076d877f8cd7`.
The consumer verified native FormData in Windows Chromium 160.0.8195.19.
Node 22, Firefox, WebKit, and broader release checks were outside this run.
Both Select Chromium tests passed again after removing the explicit size.

## UI-040 — Implement Combobox and MultiSelect

**Status: Completed.** PR #45 merged at `e4b07122a361347522b47c287a85d598d47c8422`.
Its tree matches verified implementation `1d78d92632acfef5eab72e29e44766f79201c815`.
Local main was fast-forwarded. The completed count is 43.

Branch `40/rittick-sdk/ui/implement-combobox-and-multiselect` starts at
`452b2c6f57de870a00ef3d3a64327756eda9c0aa`, the verified UI-039 merge.
Completion becomes effective on verified merge of the story PR.

Combobox supports filtering and single selection with an editable input,
an accessible listbox, and a submitted selection value. MultiSelect uses
a native listbox and repeated form values. See
[Combobox and MultiSelect](docs/ui/combobox-and-multi-select.md).
No dependencies changed.

On Node 24.16.0 and npm 12.2.0, all 133 unit and server-rendering tests
passed. Line coverage was 98.59% and branch coverage was 94.16%.
Lint, formatting, workspace validation, and typecheck passed.

Rerun `npm run test:coverage`, `npm run test:visual`, and
`npm run check:consumer` to reproduce. Apply review fixes to the same PR.

All 71 Chromium tests passed, including 69 existing regressions.
Library and Storybook builds, package validation, and the packed React
consumer passed. Windows Chromium 160.0.8195.19 verified the selected
Combobox value and repeated MultiSelect values in FormData.
The 147-file archive SHA-256 was
`24846b2b860efc3b378c066288f5936575ae22958ae1d7c452d8863699678f08`.
Node 22, Firefox, WebKit, and broader release checks were outside this run.

## UI-041 — Implement Slider and RangeSlider

**Status: Completed.** PR #46 merged at `bc75e8777891eee87495717b658ac25587e35986`.
Its tree matches implementation `b9baf8c8b87eb10141fdf6b4bd2ca2159dae29bb`.
Local main was fast-forwarded. The completed count is 44.

Branch `41/rittick-sdk/ui/implement-slider-and-range-slider` starts at
`e4b07122a361347522b47c287a85d598d47c8422`, the verified UI-040 merge.
Completion becomes effective on verified merge of the story PR.

Slider styles a native range input. RangeSlider composes two independently
labeled sliders and constrains their bounds to maintain lower-to-upper order.
See [Slider and RangeSlider](docs/ui/slider.md). No dependencies changed.

On Node 24.16.0 and npm 12.2.0, all 137 unit and server-rendering tests passed.
Coverage was 98.75% for lines and 93% for branches. Lint, formatting,
workspace validation, and typecheck passed.

Rerun `npm run test:coverage`, `npm run test:visual`, and
`npm run check:consumer` to reproduce. Apply review fixes to the same PR.

All 73 Chromium tests passed, including 71 previous tests. New cases
exercise native keyboard bounds, focus in forced colors, six styles
in both color modes, and reflow at 320 CSS pixels. Library and Storybook
builds, package validation, and the packed React consumer passed.
The consumer verified both submitted bounds after keyboard selection
in Windows Chromium 160.0.8195.19. The 153-file archive SHA-256 was
`6bd41f7cc2b06c5dd79d963e549dbaf47fcd2fc9bb7c82a4cbcc1e3bc491c8a6`.
Node 22, Firefox, WebKit, and broader release checks were outside this run.

## UI-042 — Implement SegmentedControl and RatingInput

**Status: Completed.** PR #47 merged at `b96a70d8128d0b4f5ef655a07fb210937cc8dba6`.
Its tree matches implementation `9ce5042ee2fa8655458e0b6a1d2af6d5ce595168`.
Local main was fast-forwarded. The completed count is 45.

Branch `42/rittick-sdk/ui/implement-segmented-control-and-rating-input`
starts at `bc75e8777891eee87495717b658ac25587e35986`, the verified UI-041 merge.
Completion becomes effective on verified merge of the story PR.

Both controls compose RadioGroup so keyboard selection and form submission
stay native. RatingInput exposes a five-point scale. See
[SegmentedControl and RatingInput](docs/ui/segmented-control-and-rating-input.md).
No dependencies changed.

On Node 24.16.0 and npm 12.2.0, all 140 unit and server-rendering tests
passed. Coverage was 98.79% for lines and 93.11% for branches.
Lint, formatting, workspace validation, and typecheck passed.

Rerun `npm run test:coverage`, `npm run test:visual`, and
`npm run check:consumer` to reproduce. Apply review fixes to the same PR.

All 75 Chromium tests passed, including 73 existing cases. New tests
cover six styles in both modes, 320 CSS pixel reflow, forced-colors focus,
and native selection. Library and Storybook builds, package validation,
and the packed React consumer passed. Windows Chromium 160.0.8195.19
verified submitted segment and rating values. The 159-file archive SHA-256
was `98062c55021483769ce37917e9b13ed29699b8a138641ca81003c56466c40954`.
Node 22, Firefox, WebKit, and broader release checks were outside this run.

## UI-043 — Implement OTPInput and TagInput

**Status: Completed.** PR #48 merged at `4fca79d6860532a8817e94171c56326eeb15fdb6`. Its tree matches implementation `faf8a6a81a2d299d45e6f2ea2311b156a18d2d4f`. Local main was fast-forwarded. The completed count is 46.

Branch `43/rittick-sdk/ui/implement-otp-input-and-tag-input` starts at
`b96a70d8128d0b4f5ef655a07fb210937cc8dba6`, the verified UI-042 merge.
Completion becomes effective on verified merge of the story PR.

OTPInput normalizes a numeric-text code in a single input. TagInput
separates editable text from committed tags and submits repeated names.
See [OTPInput and TagInput](docs/ui/otp-input-and-tag-input.md).
No dependencies changed.

On Node 24.16.0 and npm 12.2.0, all 144 unit and server-rendering tests
passed with 98.58% line and 92.89% branch coverage. Lint, formatting,
workspace validation, and typecheck passed.

All 77 Chromium tests passed, including 75 existing regressions. The new cases
verify editing, focus, and reflow at 320 CSS pixels across six styles in both
color modes. The library build, Storybook build, package validation, and packed
React consumer passed. Chromium 160.0.8195.19 verified the OTP and repeated tag
values in FormData. The 165-file archive SHA-256 was
`567dae7d95c4c2556eb4be872fa5518e493217dcb0660714be70381582dda577`.
Node 22, Firefox, WebKit, and broader release checks were outside this run.

Rerun `npm run test:coverage`, `npm run test:visual`, and
`npm run check:consumer` to reproduce. Apply review fixes to the same PR.

## UI-044 — Implement form integration examples with React Hook Form and Zod

**Status: Completed.** [PR #49](https://github.com/RittickDatta/rittick-sdk/pull/49)
merged on 2026-12-19 at `33d47bfe812dc5a44d4044b074d39033f12f9092`.
Its tree matches implementation `11f652dbf0f345f01b8f103187ab7be288f15a8c`.
Local main was fast-forwarded. The completed count is 47.

Branch `44/rittick-sdk/ui/implement-react-hook-form-and-zod-examples` starts at
`4fca79d6860532a8817e94171c56326eeb15fdb6`, the verified UI-043 merge.
Completion becomes effective on verified merge of the story PR.

The [Storybook form integration guide](docs/ui/form-integration.md) shows a
registered Input and controlled TagInput with schema validation. Added pinned
development dependencies `react-hook-form@7.94.0`, `zod@4.6.7`, and
`@hookform/resolvers@7.0.22`.

On Node 24.16.0 and npm 12.2.0, lint, formatting, workspace validation,
typecheck, and both builds passed. `npm run test:coverage` passed all 144
unit and SSR tests with 98.58% line and 92.89% branch coverage.
`npm run test:visual` passed all 78 Chromium tests, including 77 regressions.
The acceptance case checks error association, focus, trimmed submission, and reset.
`npm run check:package` and `npm run check:consumer` passed. Chromium
160.0.8195.19 verified the packed React consumer using the same 165-file archive
SHA-256 as UI-043, `567dae7d95c4c2556eb4be872fa5518e493217dcb0660714be70381582dda577`.
Node 22, Firefox, WebKit, and broader release checks were outside this run.

Rerun these checks after review fixes on the same branch and pull request.

## UI-045 — Complete form tests, visual-style validation and release readiness

**Status: Completed.** [PR #50](https://github.com/RittickDatta/rittick-sdk/pull/50) merged on 2026-12-19 at `8f610ca3cc080c53ef4f2c0c64571d011b0fb26e`. Its tree matches implementation `4e9d731d1ed748fd2fec061f81940f8f0677bf28`. Local main was fast-forwarded. The completed count is 48.

Branch `45/rittick-sdk/ui/complete-form-validation-and-release-readiness`
starts at `33d47bfe812dc5a44d4044b074d39033f12f9092`, the verified UI-044 merge.
Completion becomes effective on verified merge of the story PR.

The Storybook gallery exercises error associations, focus on the invalid
control, keyboard submission, normalized values, reset of committed tags and
uncommitted text, and reflow at 320 CSS pixels. Windows Chromium compares two
reviewed validation screenshots and verifies visible focus in forced colors
with reduced motion. No dependencies or public package files changed.

On Node 24.16.0 and npm 12.2.0, lint, formatting, workspace validation,
typecheck, the library build, and the Storybook build passed.
`npm run test:coverage` passed all 144 unit and SSR tests with 98.58% line
and 92.89% branch coverage. `npm run test:visual` passed all 83 Chromium
tests, including 78 regressions.
`npm run test:visual -- scripts/visual/form-integration.spec.mjs --grep "form behavior" --browser=all`
passed all six cases across Chromium, Firefox, and WebKit.

`npm run check:package` and `npm run check:consumer` passed.
The clean React fixture typechecked in Bundler and NodeNext modes and passed
in Chromium 160.0.8195.19. The 165-file tarball SHA-256 was
`567dae7d95c4c2556eb4be872fa5518e493217dcb0660714be70381582dda577`,
which matches UI-044. `npm audit --omit=dev --audit-level=moderate`
reported zero vulnerabilities.

On Node 22.13.0, `npm run test:coverage` passed the same 144 tests and
coverage thresholds. `npm run check:consumer` passed against a tarball
with the same SHA-256 in Chromium 160.0.8195.19.

See the [form release checks](docs/ui/form-integration.md) for rerun commands.
The full Firefox and WebKit regression suites, automated axe scan, manual
assistive-technology review, and packed SSR hydration were outside this
milestone's run. Publication requires the full release gates in ADR-009 and
ADR-010. Apply review fixes to the same branch and pull request.

## UI-046 — Implement Alert

**Status: Completed.** [PR #51](https://github.com/RittickDatta/rittick-sdk/pull/51) merged on 2026-12-19 at `e75fcc99fc10681198a024f40ad77cf61d63ff3a`. Its tree matches implementation `4b02b6fb1d273ec8483f9ac658d94e415bd8275f`. Local main was fast-forwarded. The completed count is 49.

Branch `46/rittick-sdk/ui/implement-alert` starts at
`8f610ca3cc080c53ef4f2c0c64571d011b0fb26e`, the verified UI-045 merge.

Alert uses the existing themed surface recipe with four accents and optional
native live-region roles. See [Alert](docs/ui/alert.md). No dependencies changed.

Lint, format, workspace validation, typecheck, library build, Storybook build,
and package validation passed on Node 24.16.0 and npm 12.2.0.
Coverage passed all 147 unit and server-rendering tests on Node 24.16.0 and
22.13.0, including 144 regressions, with 98.59% line and 92.91% branch coverage.

The full Chromium suite passed all 85 tests, including 83 regressions. The two
targeted Alert cases also passed in Chromium, Firefox, and WebKit and cover
six styles, both modes, forced colors, reduced motion and 320px reflow.
The browser runs used the existing Playwright configuration with a temporary
port override to work around an occupied preview port and Vite lock.

The packed React consumer passed on Node 24 and 22 and verified the Alert
export and compiled CSS in Chromium 160.0.8195.19. The 168-file tarball SHA-256
was `bde80d1d6e808a2f3d64e6e569b5cf2efad68ce0764b21f9892d8b900bd911ce`.
`npm audit --omit=dev --audit-level=moderate` reported zero vulnerabilities.

Rerun `npm run test:coverage`, `npm run test:visual`,
`npm run test:visual -- scripts/visual/alert.spec.mjs --browser=all`,
`npm run check:package`, and `npm run check:consumer` after review fixes
on this branch. Full Firefox and WebKit regressions, automated axe scanning,
manual assistive-technology testing, and packed SSR hydration were outside
this story's verification. Completion becomes effective on verified merge.

## UI-047 — Implement Spinner

**Status: Completed.** [PR #52](https://github.com/RittickDatta/rittick-sdk/pull/52) merged on 2026-12-19 at `a07df342fc1c80f7b3b4c7aa0614f082664b0518`. Its tree matches implementation `b9b851b67c6bb073c379b5ebb21a0a776a9e58d3`. Local main was fast-forwarded. The completed count is 50.

Branch `47/rittick-sdk/ui/implement-spinner` starts at `e75fcc99fc10681198a024f40ad77cf61d63ff3a`, the verified UI-046 merge.

Spinner uses the theme foreground and shared motion preferences. Its three
sizes and optional status label are covered in [the usage guide](docs/ui/spinner.md).
The compiled stylesheet includes a namespaced animation. No dependencies changed.

On Node 24.16.0 and npm 12.2.0, lint, formatting, workspace validation,
typecheck, library build, Storybook build, and package validation passed.
Coverage passed all 150 unit and server-rendering tests on Node 24.16.0 and
22.13.0, including 147 regressions, with 98.61% line and 93.05% branch coverage.

The full Chromium suite passed 87 tests, including 85 regressions. The two
targeted Spinner cases passed in Chromium, Firefox, and WebKit and cover six
styles, both modes, size, system reduced motion, and forced colors. The initial
visual attempts hit an existing Vite preview lock and browser discovery under
the sandbox. The passing runs used the installed browsers and a temporary copy
of the existing Playwright config with a separate preview port and the already
built Storybook output.

The packed React consumer checked the public export and compiled sizing on
Node 24 and 22 in Chromium 160.0.8195.19. The 171-file tarball SHA-256 was
`3010a20d69fbbae39c4a48c4ec6d93b27dbccff2883de47ea3f56877d6ec79d4`.
`npm audit --omit=dev --audit-level=moderate` reported zero vulnerabilities.

Re-run `npm run test:coverage`, `npm run test:visual`,
`npm run test:visual -- scripts/visual/spinner.spec.mjs --browser=all`,
`npm run check:package`, and `npm run check:consumer` after review fixes on this
branch. Full Firefox and WebKit regressions, automated axe scanning, manual
assistive-technology review, and packed SSR hydration were outside this story's
verification. Completion becomes effective on verified merge.

## UI-048 — Implement Dialog

**Status: Completed.** [PR #53](https://github.com/RittickDatta/rittick-sdk/pull/53) merged on 2026-12-19 at `8dbb14ea6e6ab0d9edcbe289c0f417683268c222`. Its tree matches implementation `e53beb43bd98fab98f680b1b5ae67410d794e595`. Local main was fast-forwarded.

Branch `48/rittick-sdk/ui/implement-dialog` starts at
`a07df342fc1c80f7b3b4c7aa0614f082664b0518`, the verified UI-047 merge.

Dialog uses the ADR-008 themed portal and the shared surface recipe. Added
`@radix-ui/react-dialog@1.3.6` as a runtime dependency and
`@axe-core/playwright@4.14.1` as a development dependency.
See [Dialog usage](docs/ui/dialog.md).

Lint, formatting, workspace validation, typecheck, library build, Storybook
build, and package validation passed on Node 24.16.0 and npm 12.2.0.
`npm run test:coverage` passed 153 tests on Node 24.16.0 and 22.13.0, including
150 regressions, with 98.62% line and 93.05% branch coverage. Dialog tests cover
accessible naming, both state modes, focus restoration, theme inheritance
in a custom host, and hydration with an initially open dialog.

`npm run test:visual` passed all 90 Chromium tests, including 87 regressions
and 12 Windows Dialog baselines. The Dialog spec passed nine cases in
Chromium, Firefox, and WebKit, including keyboard focus, dismissal, 320px
reflow, reduced motion, forced colors, and scoped axe checks across six
styles in both modes. The initial browser run built Storybook but hit an
existing Vite preview lock. Passing runs used the installed browsers and
a temporary config with a separate preview port and the built Storybook.

`npm run check:consumer` passed on both Node lines in Chromium 160.0.8195.19
and verified the public Dialog API and compiled styling. The 174-file tarball
SHA-256 was `80fb85cfc866b214f317075f197b534dbc1ffd7162c188a6c94e41566ba1b0a5`
on both runs. The Vite consumer emitted Radix module-directive warnings.
npm 12.2.0 emitted a CLI compatibility warning on Node 22.13.0.
`npm audit --omit=dev --audit-level=moderate` reported zero vulnerabilities.

Rerun the coverage, package, packed consumer, and visual checks after review
fixes on the same branch and pull request. Use
`npm run test:visual -- scripts/visual/dialog.spec.mjs --browser=all` for the
Dialog matrix. Full Firefox and WebKit regressions, manual screen-reader
review, and packed SSR hydration were outside this story's verification.
Completion becomes effective on verified merge of the story PR.

## UI-049 — Implement Tabs

**Status: Completed.** [PR #54](https://github.com/RittickDatta/rittick-sdk/pull/54) merged on 2026-12-19 at `242ee8bb761e95d7d2a214cd13e6c943c5dc0348`. Its tree matches verified implementation `c9cb12ce4f3c24702e6b2d81d3c22a75f0a6d176`. Local main was fast-forwarded. Branch `49/rittick-sdk/ui/implement-tabs` starts at `8dbb14ea6e6ab0d9edcbe289c0f417683268c222`. Added `@radix-ui/react-tabs@1.2.6`.

Tabs adds controlled and uncontrolled selection, labeled tablists, disabled tabs,
horizontal and vertical orientation, automatic and manual activation, and a
theme override. See [Tabs usage](docs/ui/tabs.md).

On Node 24.16.0 and npm 12.2.0, lint, workspace validation, typecheck,
library build, Storybook build, and package validation passed.
Coverage passed 155 tests, including 153 regressions, with 98.64% line and
93.05% branch coverage. The same coverage suite passed with Node 22.13.0.
The packed React consumer passed on Node 24 and 22 in Chromium 160.0.8195.19
and checked the compiled styles and panel activation. The runtime dependency
audit reported zero vulnerabilities at the moderate threshold. The 177-file
tarball SHA-256 was `f575f7ac40b4bdff85604d28099e019d998c5d359e63aea050928199bce9c289`.
The build emitted Vite module-directive warnings for Radix.

Six targeted Playwright cases passed across Chromium, Firefox, and WebKit.
They cover six visual styles, light and dark modes, keyboard selection,
disabled-tab skipping and scoped axe checks. Two Windows Chromium snapshots
capture the six-style comparisons. The final Chromium suite passed all 92
cases, including 90 regressions. An earlier run overlapped a Storybook rebuild
and was invalid for Tabs snapshot comparison. One existing gallery focus/hover
case also failed in that run and passed on the final run.

The browser run used built Storybook assets and a temporary Playwright config
with a separate port to avoid an existing Vite preview lock. Rerun
`npm run test:coverage`, `npm run build`, `npm run check:package`,
`npm run check:consumer` and `npm run test:visual` after review fixes.
Full Firefox and WebKit regression suites, manual assistive-technology review,
and packed SSR hydration were outside the story verification.
Completion becomes effective on verified merge of the story PR.

## UI-050 — Implement Toast and Toaster

**Status: Completed.** [PR #55](https://github.com/RittickDatta/rittick-sdk/pull/55) merged on 2026-12-19 at `b769b7b3e440fa200dffad362f5dcafb7e543849`. Its tree matches verified implementation `852e82fd47f009b20ca501c81f2dd90fc479d4fa`. Branch
`50/rittick-sdk/ui/implement-toast-and-toaster` starts at
`242ee8bb761e95d7d2a214cd13e6c943c5dc0348`, the confirmed merge of UI-049.

Adds `@radix-ui/react-toast@1.3.6`, a configurable themed viewport, and
composable notification content and controls. Uses the existing ADR-008 portal
and surface recipe. See [Toast and Toaster usage](docs/ui/toast.md).

Lint, formatting, typecheck, workspace validation, the library and Storybook builds, and
package validation passed on Node 24.16.0 and npm 12.2.0. The 160-test Vitest
coverage suite passed on Node 24.16.0 and Node 22.13.0, including 155
regressions, with 98.67% line and 93.09% branch coverage. The toast suite covers
stacking, independent dismissal, controlled state, actions, timer suspension
and resumption, nested themes, a delayed custom host, and React hydration.
An initial hydration assertion ran before the toast's viewport mount, and the
updated test waits for the toast content. The package check initially flagged
omissions in the expected files and CSS selectors, which were corrected.

The Toast browser suite passed nine cases across Chromium, Firefox, and WebKit.
It covers scoped axe checks and all six styles in light and dark modes, Windows
Chromium visual snapshots, 320px reflow, keyboard dismissal and actions,
forced colors, reduced motion, and live-region markup. An initial keyboard
test skipped the toast itself in the tab order, which the updated test verifies.
The default browser command hit an existing Vite preview lock. The passing
runs used the built Storybook and a temporary config on a separate port.
The full Chromium suite passed all 95 cases, including 92 regressions.

The packed consumer passed on Node 24.16.0 and 22.13.0 with Chromium
160.0.8195.19, verifying public exports, compiled viewport styling, and
interactive dismissal. The Node 24 run produced a 180-file tarball with SHA-256
`5784ba805b7b3495db64a90c38cc8bfea675f88bb7718b370e7ea56dda40f204`.
Vite emitted Radix module-directive warnings.
`npm audit --omit=dev --audit-level=moderate` found zero vulnerabilities.

After review changes, rerun `npm run test:coverage`, `npm run build`,
`npm run check:package`, `npm run check:consumer`, `npm run test:visual`,
and `npm run test:visual -- scripts/visual/toast.spec.mjs --browser=all`
on this branch. Full Firefox and WebKit regression suites, packed SSR hydration,
and manual assistive-technology review remain release validation work.
Completion took effect on verified merge of PR #55.

## UI-051 — Create feedback and overlay integration examples

**Status: Completed.** Branch
`51/rittick-sdk/ui/create-feedback-and-overlay-integration-examples` starts at
`b769b7b3e440fa200dffad362f5dcafb7e543849`, the verified UI-050 merge.
The prerequisite feedback and overlay components UI-046 through UI-050 are completed.

The [integration guide](docs/ui/feedback-and-overlay.md) describes the Storybook
success and retry flows. The examples use the public UI APIs, with no change
to dependencies, package exports or accepted ADRs.

On Node 24.16.0, lint, formatting, workspace validation, typecheck, library and Storybook builds,
and package validation passed. The packed React consumer passed in Chromium
160.0.8195.19, with the existing Radix module-directive warnings. All 160 Vitest
regressions passed with 98.67% line and 93.09% branch coverage.

The full Chromium suite passed all 97 checks, including 95 regressions.
Six targeted Playwright checks passed across Chromium, Firefox and WebKit.
They cover keyboard tab selection, Escape and focus return, pending status,
inline error and retry, toast dismissal, scoped dialog axe checks and 320px
reflow. The default preview command hit an existing Vite lock. A temporary
Playwright config ran the built Storybook on an alternate port with the Vite
command lock bypass limited to that preview process. The sandbox lacked the
installed browser cache, so browser and packed-consumer validation used the
host environment. Initial typecheck and lint failures were corrected by using
the supported Button variant and referencing the browser document via globalThis.

After review changes, rerun `npm run test:coverage`, `npm run check:consumer`,
`npm run test:visual` and
`npm run test:visual -- scripts/visual/feedback-and-overlay.spec.mjs --browser=all`
on the same branch. Full Firefox and WebKit regression suites, Node 22
validation, manual assistive-technology review and packed SSR hydration were
outside this example verification. Completion took effect on verified merge of
[PR #56](https://github.com/RittickDatta/rittick-sdk/pull/56) at
`1ad2b4016fae428ec5937d2230f7d380d1549104`. Implementation commit
`ba4aaae6c8ec88dc22d268130c573b7657c45df9` is the second parent of that merge.

## UI-052 — Complete component, accessibility, theme and visual-style testing

**Status: Completed.** Branch
`52/rittick-sdk/ui/complete-component-accessibility-theme-and-visual-style-testing`
starts at `1ad2b4016fae428ec5937d2230f7d380d1549104`. GitHub reported PR #56
merged into main on 2026-12-19 at 05:57:28 UTC. The UI-051 examples and
verification records are present at that merge, and local main was fast-forwarded.
The lifecycle totals reconcile 54 completed stories and 140 planned stories
with UI-052 and the 195 approved roadmap IDs.

The matrix reuses the UI-051 retry story. It checks keyboard tab selection,
visible focus and Escape focus return, reduced-motion loading, the inline error
and retry, themed dialog and toast portals, notification dismissal, and 320px
reflow. Scoped axe checks audit the open dialog, error and toast. The existing
Storybook palette helper corrects light-palette inheritance in the dark example.
The test asserts computed text color in both modes. Twelve Windows Chromium
snapshots record the resulting inline error across all six styles and both modes.

The change follows ADR-008 and ADR-010. Package APIs, dependencies and release
configuration are unaffected.

On Node 24.16.0, lint, workspace validation, typecheck, library and Storybook
builds, and package validation passed. The packed React consumer passed in
Chromium 160.0.8195.19. The Storybook and packed consumer builds emitted
existing bundler warnings for Radix module directives.
The coverage suite passed all 160 tests on Node 24.16.0 and 22.13.0, with
98.67% line and 93.09% branch coverage on both.

For browser validation, the default preview encountered a Vite command lock.
Temporary Playwright configs served the built Storybook on alternate ports
using Vite's preview-only lock bypass and preserved all assertions. To resume
from a clean preview, run `npm run test:visual`, then
`npm run test:visual -- scripts/visual/feedback-matrix.spec.mjs scripts/visual/feedback-and-overlay.spec.mjs --browser=all`.
Use missing-baseline generation only when adding new snapshots, and review
intentional changes before updating existing baselines.

The final Chromium run passed 109 checks, including 97 previous-story
regressions and all 12 new snapshot comparisons with updates disabled. The
14 targeted feedback checks passed separately in both Firefox and WebKit.
The full Firefox and WebKit suites, manual keyboard and assistive-technology
review, and packed SSR hydration were not executed here. Existing source
SSR and hydration cases passed in the Vitest suite. UI-053 owns the separate
release verification. Completion took effect on [PR #57](https://github.com/RittickDatta/rittick-sdk/pull/57)
merge at `608e2e9ef6902194e7947445de40514b2b7864b1`. The implementation
commit was `59b6aec5b6f094e761e12cbf785f7d376ab04c0b`.

## UI-053 — Publish authentication-ready @rittick/ui release

**Status: In progress.** Branch
`53/rittick-sdk/ui/publish-authentication-ready-ui-release` starts at
`608e2e9ef6902194e7947445de40514b2b7864b1`. GitHub reported the UI-052 PR
merged to main on 2026-12-19 at 06:08:17 UTC. Local main was fast-forwarded
and contains the component, browser, and progress evidence.

The first release candidate is `0.1.0`. Changesets CLI 3.2.0 manages future
UI versions. The release workflow checks the archive in clean React 19 SPA
and SSR consumers on Node 22 and 24. It packages the existing component and
stylesheet exports and records source revision, archive integrity, inventory
and size measurements. The registry check compares integrity and installs
the published version in a fresh consumer.

The first audit reported a critical advisory in the transitive development
dependency `cross-spawn`. Updating it to 7.1.2 and `minimatch` to 11.0.19
cleared the audit. The publish and recovery procedure is in the
[UI release runbook](docs/ui/release.md).

Local validation passed `npm run lint`, `npm run format:check`,
`npm run check:workspace`, `npm run typecheck`, `npm run build`,
`npm run build-storybook` (through Playwright), `npm run check:package`,
and actionlint 1.7.12. All 160 `test:coverage` cases
passed on Node 22.13.0 and 24.16.0 with 98.67% line and 93.09% branch coverage.
The full Windows Chromium `test:visual` suite passed 109 cases with snapshot
updates disabled. The targeted `--browser=all` run across the feedback matrix
and feedback integration specs passed all 42 cases, 14 each in Chromium,
Firefox, and WebKit. The first sandboxed Playwright attempt lacked browser
access. The successful runs used the installed host browser cache.

The first hosted package job failed on a fresh checkout because the
candidate directory's parent was missing. The pack script now creates
parents while still requiring a fresh candidate directory.

The same 53,232-byte tarball passed the clean React 19 consumer on both Node
versions, with TypeScript 5.8.3 and 5.9.3 in NodeNext and Bundler modes.
The tests checked CSS, React singleton resolution, selective bundling, SSR
markup, DOM reuse during hydration, and interactions. Local npm 10.9.2 and
12.2.0 produced the same tarball integrity:

```text
sha512-cXXKX4yiaxKUWcbBV9urr6NpiaM/0JALDEAvvnuJofMaAgQuLejEm+oPkd4NCQbWIGVtPCViv1ZvcCFIvh1tuQ==
```

Initial local size measurements are 50,911 bytes of shipped JavaScript,
21,945 bytes of CSS (4,059 gzipped), and 1,781 gzipped bytes for the Button
fixture bundle. The representative SSR render took 32.7–33.3 ms and browser
hydration 17.4–17.9 ms. These readings provide a baseline for review of the
merged candidate. The Vite fixtures emitted existing Radix module-directive warnings.

Publication remains pending manual keyboard and assistive-technology review,
maintainer confirmation of npm scope and license, the protected deployment
setup, and release verification on the merged revision. The public registry
lookup returned 404 for `@rittick/ui` before this work. An npm scope
maintainer may need to bootstrap the first version from the verified artifact.

## UI-053A — Implementation checkpoint

The owner approved the [supplementary story](docs/stories/UI-053A.md),
style-specific default palettes with consumer overrides taking precedence,
and the six-panel reference as the visual benchmark. ADR-008 records palette
precedence and ADR-011 records the sequencing and counting decision.

### Reconciled evidence

UI-053 [PR #58](https://github.com/RittickDatta/rittick-sdk/pull/58) merged
at `4fd278287a972bf4caed7ef2fd006250fa0268fb`, with the same tree as
`c582a5eba0d3b722f424576269ae5fa002cd888f`. The 0.1.0 npm integrity matched
the SHA-512 above. The 0.1.1 patch merged at `a92a69f51daeac138f2c400cbebe49b23162098e`.
Its registry integrity matched the local merged candidate
`sha512-bCVpQd/JgxSMKOSoPueOEOxhfxoLBKdJam1bM/3KQSZNFDe37od2wJ+XDWTrI7qUXwM+ltTAtjVBvAm2sQx2AA==`.
Clean registry installs with React 19 verified Button, ThemeProvider and stylesheet
resolution for both versions. The original manual report remains unverified.
The owner deferred that retrospective review until after UI-109. Retain the
exact 0.1.0 artifact and follow the release runbook. ADR-010 and ADR-011
permit this work without waiving future release gates or changing original counts.

### Branch and delivery

[PR #62](https://github.com/RittickDatta/rittick-sdk/pull/62) merged the plan.
Fetched origin/main and synchronized main with a fast-forward-only merge.
Base `e06cb2268297d949e37c935d4127fa24958fddad`.
Branch `53a/rittick-sdk/ui/refine-visual-styles`.
Implementation `0ce3a3104178247f7a57b12f4d9b9fd506c19a8e`.
No dependency or public API changes. No package publication.

The [story](docs/stories/UI-053A.md) includes the design comparison and component
audit. The reference is a direction for human acceptance. The two new snapshots
show public components in both modes, alongside 80 updated Windows baselines.

### Automated verification

- Passed on Node 24.16.0 with npm run lint, check:workspace, typecheck, build,
  check:package, build-storybook and test:coverage. Vitest passed 161 tests
  across 41 files with 97.63% statements, 93.16% branches, 97.84% functions
  and 98.70% lines. The package selector inventory remains exact.
- The first sandboxed Playwright preview hung during teardown. Rebuilt Storybook,
  served the output with the Vite preview API on loopback in temporary Playwright
  global setup, and retained repository test paths, expectations and snapshots.
  A parallel snapshot run missed focus on the glass Project name field. The six
  form tests passed serially. The final single-worker run of npm run test:visual
  passed all 112 Chromium tests with snapshot updates off. No assertions or timeouts
  were relaxed. The parallel focus failure remains a reproducibility risk.
- npm run pack:ui-release -- test-results/053a-packed produced a local-only
  archive with SHA-256 `082d05eebe40cbf3308103ff8f308cc660b96d7c2be75088c18b5a9bc70eaf0e`.
  npm run check:consumer passed against those bytes on Node 24.16.0 and 22.13.0
  with Chromium 160.0.8195.19. The consumer checks 12px surface blur and 8px
  control blur separately. Vite emitted existing module-directive warnings.
- Compared with the merged 0.1.1 candidate, JS grew from 50,911 to 52,404 bytes,
  CSS from 21,945 to 28,890 (4,059 to 4,883 gzipped) and the tarball from
  55,297 to 57,397. The selective Button bundle grew from 1,781 to 2,035 bytes
  gzipped. The six palettes ship with theme resolution. The extra material rules,
  color-mix fallback declarations and component states increase stylesheet size.
  Only glass uses nonzero blur. Monitor nested translucent surfaces on slower GPUs.
  Under concurrent checks SSR/hydration measured 59.3/31.7 ms on Node 24 and
  55.0/23.0 ms on Node 22. These exceed the initial UI-053 readings. Repeat under
  controlled load before release. No release performance approval is implied.
- Reproduce visual checks with npm run test:visual on Windows and the representative
  matrix with npm run test:visual -- scripts/visual/feedback-matrix.spec.mjs
  scripts/visual/feedback-and-overlay.spec.mjs --browser=all. Playwright exercised
  keyboard behavior, forced colors, reduced motion and scoped axe checks.
  All 14 representative flows passed in each browser. Chromium and WebKit
  passed together. Firefox could not initialize its Windows registry settings
  in the sandbox. Its separate rerun outside the sandbox passed all 14.
  No human keyboard, assistive technology or visual sign-off was performed by Codex.
  Unsupported backdrop filtering was reviewed in CSS without a legacy browser.
  Full Firefox and WebKit suites, release CI, publication and deployment were not run.

### Recovery and handoff

GitHub confirmed [PR #63](https://github.com/RittickDatta/rittick-sdk/pull/63)
merged at `d26696a01b330d735cf8e6e932384a48eff32df2`. The owner confirmed
review and explicitly cleared AUTH-001 to proceed. Individual manual keyboard
and assistive technology results were not supplied. The earlier automation
limitations remain part of the historical record. If a merged regression requires rollback,
revert the UI-053A implementation and its matching tests and baselines through
review while preserving the approved decision and historical evidence.

## AUTH-001 — Initialize authentication repository, workspace and package architecture

**Completed.** The owner authorized this story after reviewing UI-053A.
The clean local main matched freshly fetched origin/main at
`ab3d745a18bb7d4f4521a25257cfcbff7fce8feb`.

- Branch: `54/rittick-sdk/auth/initialize-workspace-and-package-architecture`.
- The private ESM manifest and lockfile register the auth workspace without new dependencies.
- The core, backend and frontend source modules establish the ADR-001 boundaries.
- AUTH-002 owns TypeScript configuration, build setup, tests and public subpath exports.
- Implementation `615a1a3273e79115b24bbf47fadb3ddc9b145447` and verification
  follow-up `ead3ab4a2626fdada860771bf11099fa7ee65581` merged in
  [PR #65](https://github.com/RittickDatta/rittick-sdk/pull/65) at
  `66481f5510573806b8e83d0e03e714708f8388fc`.

### Verification

Node 24.16.0 and npm 12.2.0. The offline workspace install created the auth link
after the sandboxed attempt hit a Windows symlink permission error.
`npm run check:workspace` passed. Lint, formatting, typecheck, UI build and
package checks passed. `npm run test:coverage` passed all 161 UI tests across
41 files with 97.63% statement coverage.

`npm run check:consumer` passed packed UI TypeScript, SPA and SSR checks,
including hydration in Chromium 160.0.8195.19. The sandboxed attempt stalled
at fixture installation and was stopped. The rerun outside the sandbox
completed with module-directive warnings from the bundler.

Auth build, export, browser and consumer tests begin when those capabilities
exist. Recover from a workspace-scaffold regression by reverting the story
through a reviewed PR, including its workspace lockfile entries.

## AUTH-002 — Configure TypeScript, build, testing and subpath exports

**Completed.** Branch `55/rittick-sdk/auth/configure-typescript-build-testing-and-subpath-exports`
starts from the AUTH-001 merge at `66481f5510573806b8e83d0e03e714708f8388fc`.
Implementation `4d32d931c005eca78efa6368e7549813caa72f1b` merged in
[PR #66](https://github.com/RittickDatta/rittick-sdk/pull/66) at
`07bf31f031b252f88fe8d295d269f79f36304b3d`. The merge is on both local main
and origin/main.

- Strict TypeScript builds clean NodeNext ESM, declarations and source maps.
  The package exports only `/core`, `/backend` and `/frontend`. The lockfile
  and dependency lists were unchanged.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed
  on Node 24.16.0 with npm 12.2.0.
- `npm run test:coverage` on Node 24.16.0 and the equivalent Vitest command
  on Node 22.13.0 passed all 162 tests across 42 files. The 161 UI tests
  retained 98.70% line and 93.16% branch coverage. The auth entries only
  declare module boundaries. Auth coverage thresholds apply when executable
  auth behavior arrives.
- `npm run check:auth-package` passed under Node 22.13.0 with npm 10.9.2.
  Node 24.16.0 ran the same check through `npm run check:package`.
  The check installs the actual tarball without integration packages,
  verifies its file list and export map, tests native ESM and blocked imports,
  resolves types in NodeNext and Bundler modes, and inspects browser bundles
  for core and frontend. The npm 10 sandbox temp path contained a literal
  hash that npm treated as a fragment. The rerun used the normal Windows
  temp directory. Earlier runs exposed npm 12 pack output and Vite output
  shape differences, both handled by the final check.
- `npm run check:consumer` passed against a fresh UI tarball on Node 24.16.0,
  including SPA and SSR hydration in Chromium 160.0.8195.19. The sandboxed
  fixture install stalled. The offline rerun outside the sandbox completed
  and emitted existing module-directive warnings.

The full UI visual suite and release CI were not run for this build and
packaging story. Auth browser interaction, Express, React and adapter
integration tests apply when those integrations exist. For a packaging
regression, reproduce with `npm run check:auth-package` using the declared
npm baseline and a standard temp directory. Revert the AUTH-002 build and
export changes through a reviewed PR if needed.

## AUTH-003 — Define authentication domain types and entities

**Completed.** Branch
`56/rittick-sdk/auth/define-authentication-domain-types-and-entities` starts
from the verified AUTH-002 merge `07bf31f031b252f88fe8d295d269f79f36304b3d`.
Implementation `d6fe88fdacbb6edb3b5f8b8594c59cdbf867ff1a` merged in
[PR #67](https://github.com/RittickDatta/rittick-sdk/pull/67) at
`158d75f657b5e357cc868e0b4a597e3ec53319eb`. GitHub reports the PR as merged.
Local main and origin/main matched that merge, whose tree matched the verified
implementation.

- `@rittick/auth/core` declares a read-only account identity and the six
  ADR-002 account states. Realm and user IDs have distinct compile-time
  brands. The type model adds no runtime API or dependencies. User, credential,
  session and token contracts follow in AUTH-004.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed on
  Node 24.16.0 with npm 12.2.0.
- The installed auth tarball accepted all six states and rejected mismatched
  IDs, unbranded user IDs, an invalid account status and writes to the
  read-only identity in TypeScript NodeNext and Bundler modes. Native ESM and
  browser bundle isolation passed. `npm run check:auth-package` also passed
  on Node 22.13.0 with npm 10.9.2.
- `npm run test:coverage` on Node 24.16.0 and
  `node node_modules/vitest/vitest.mjs run --coverage` on Node 22.13.0
  passed 162 tests across 42 files. UI line and branch coverage held at
  98.70% and 93.16%. Auth domain declarations contain no executable branches.
- `npm run check:consumer` passed packed UI TypeScript, SPA and SSR hydration
  in Chromium 160.0.8195.19. The sandboxed offline install failed dependency
  resolution. The rerun used the regular Windows npm cache and produced
  existing bundler warnings about module directives.

The full UI visual suite and release CI were not run. Auth security workflow
and real-adapter tests apply when those features exist. Reproduce declaration
failures with `npm run check:auth-package` and recover from a merged regression
by reverting the domain declarations and their consumer assertions through review.

## AUTH-004 — Define user, credential, session and token contracts

**Completed.** Branch
`57/rittick-sdk/auth/define-user-credential-session-and-token-contracts`
starts from the verified AUTH-003 merge `158d75f657b5e357cc868e0b4a597e3ec53319eb`.
Implementation `449193f6220a6f853a4ead20483d3e9b842cea4c` merged in
[PR #68](https://github.com/RittickDatta/rittick-sdk/pull/68) at
`62eda2d9600fe7b65df87725c1210446cf74dc51`. GitHub reports the PR merged into
main. The merged tree matched the verified implementation, and local main
was fast-forwarded to the merge.

- Core declares user and password-credential records, session and device
  metadata, and purpose-bound single-use token fields. These declarations
  follow the package boundary in ADR-001, identity separation in ADR-002,
  session record requirements in ADR-003 and token lifecycle in ADR-006.
- The packed auth consumer resolves the declarations in TypeScript NodeNext
  and Bundler modes. It checks raw token, digest and password hash separation,
  branded ID and purpose separation, read-only user records and the session
  metadata field boundary. AUTH-003 identity assertions, native ESM imports
  and browser bundle isolation also passed. No dependency changes.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed on
  Node 24.16.0 with npm 12.2.0. A separate `npm run check:auth-package` passed
  on Node 22.13.0 with npm 10.9.2.
- `npm run test:coverage` on Node 24.16.0 and
  `node node_modules/vitest/vitest.mjs run --coverage` on Node 22.13.0 passed
  all 162 tests across 42 files. Coverage was 98.70% lines and 93.16% branches
  on both. Auth declarations emit no executable behavior.
- `npm run check:consumer` passed packed UI TypeScript, SPA and SSR hydration
  checks in Chromium 160.0.8195.19. The command used the existing offline
  cache and emitted existing bundler warnings about module directives.

TypeScript brands and metadata interfaces provide compile-time guarantees.
Device responses must project metadata explicitly at runtime. Runtime auth
security, adapter integration, full UI visual and release suites were outside
this story's validation scope. Reproduce declaration failures with
`npm run check:auth-package`. For a merged regression, revert the contracts
and corresponding consumer assertions through a reviewed PR.

## AUTH-005 — Define configuration schemas and environment validation

**Completed.** Branch
`58/rittick-sdk/auth/define-configuration-schemas-and-environment-validation`
starts from AUTH-004 merge `62eda2d9600fe7b65df87725c1210446cf74dc51`.
Implementation `6aefe6abeb5751ddae829073d4ba3482346ba540` merged in
[PR #69](https://github.com/RittickDatta/rittick-sdk/pull/69) at
`3b199b811ae45ed6b0c472160cc5ab01c5052d5b`. GitHub reports the PR merged into
main. The merged tree matched the verified implementation and local main
was fast-forwarded to the merge.

- `parseAuthConfig` validates the four ADR-002 registration modes and ADR-003
  session deadlines. Applications select their registration mode explicitly.
  Remember-me is disabled by default and capped at 30 days when enabled.
- `parseAuthEnvironment` validates an explicit environment object, requires
  canonical trusted origins, defaults to HTTPS cookie settings and limits the
  HTTP exception to explicit localhost development. Validation errors omit
  supplied values. The auth README documents supported inputs and defaults.
- The existing packed subpaths expose both validators and their declarations.
  Clean-install checks exercise valid and invalid startup configuration,
  AUTH-003 and AUTH-004 declarations, NodeNext and Bundler type resolution,
  native ESM, and browser dependency isolation. No dependency changes.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed on
  Node 24.16.0 with npm 12.2.0. `npm run check:auth-package` also passed on
  Node 22.13.0 with npm 10.9.2.
- `npm run test:coverage` on Node 24.16.0 and
  `node node_modules/vitest/vitest.mjs run --coverage` on Node 22.13.0 passed
  all 198 tests across 43 files, including 36 new validation cases. The runs
  passed the ADR-010 core threshold of 90% lines and branches and the separate
  backend and UI thresholds of 80% lines and branches.
- `npm run check:consumer` passed packed UI TypeScript, SPA and SSR hydration
  in Chromium 160.0.8195.19 using the offline npm cache. The bundler emitted
  existing module-directive warnings.

The validators run at the application's call site. Express wiring, runtime
auth enforcement, provider setup, adapter integration, the full UI visual
suite and release CI were outside this story's validation scope. Reproduce a
configuration failure with `npm test -- --project auth` and check the packed
entry points with `npm run check:auth-package`. For a merged regression, revert
the parsers, exports, acceptance checks and coverage configuration through a
reviewed PR.

## AUTH-006 — Define standardized authentication errors and result types

**Completed.** Branch
`59/rittick-sdk/auth/define-standardized-authentication-errors-and-result-types`
starts from the verified AUTH-005 merge `3b199b811ae45ed6b0c472160cc5ab01c5052d5b`.
Implementation `2a14e9c0607ad87ea3cff3123d2944ed08e7fa93` merged in
[PR #70](https://github.com/RittickDatta/rittick-sdk/pull/70) at
`524a9e75538b4389697a843e6c1bc70f2f356e49`. GitHub reports the PR merged into
main. The merged tree matched the verified implementation and local main
was fast-forwarded to the merge.

- The existing core subpath exports `AuthErrorCode`, `AuthError` and
  `AuthResult`. Consumers narrow success and failure by `ok` and can
  restrict the failure codes of each operation. The generic
  `authentication_failed` code supports the public response policies
  in ADR-002 and ADR-006. Raw diagnostic causes stay outside the contract.
- Packed declaration checks passed in TypeScript NodeNext and Bundler modes.
  They exercise result narrowing, success without a payload, operation-specific
  codes, and rejection of mixed result payloads, missing codes, account-specific
  failure codes and diagnostic fields. Prior identity, record and startup
  configuration assertions passed. Native ESM and browser bundle checks
  confirmed the type-only additions preserve the existing runtime exports
  and package isolation. No dependencies were added.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed on
  Node 24.16.0 with npm 12.2.0. `npm run check:auth-package` also passed on
  Node 22.13.0 with npm 10.9.2.
- `npm run test:coverage` on Node 24.16.0 and
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  on Node 22.13.0 passed all 198 tests across 43 files and the existing ADR-010
  coverage thresholds.
- `npm run check:consumer` passed packed UI TypeScript, SPA and SSR hydration
  in Chromium 160.0.8195.19 using the offline npm cache. The bundler emitted
  existing module-directive warnings.

Endpoint serialization, timing and HTTP status policy belong to backend
workflow stories. Runtime auth enforcement, adapter integration, the full UI
visual suite and release CI were outside this story's validation scope.
Reproduce declaration failures with `npm run check:auth-package`. For a merged
regression, revert the declarations and packed assertions through a reviewed PR.

## AUTH-007 — Define persistence and transaction adapter interfaces

**Completed.** Branch
`60/rittick-sdk/auth/define-persistence-and-transaction-adapter-interfaces`
starts from the verified AUTH-006 merge `524a9e75538b4389697a843e6c1bc70f2f356e49`.
Implementation `457fd20746aca2368223042fc30bb12a8458665c` merged in
[PR #71](https://github.com/RittickDatta/rittick-sdk/pull/71) at
`e309b4648bd81d1d893e55fbc100c461272275b4`. The tree fetched from GitHub
matched the verified implementation and local main was fast-forwarded.

- Core declares realm-scoped read repositories, transactional interfaces and
  explicit commands for identity ownership, challenge consumption, session
  mutation, role assignment with audit, and encrypted outbox intent. The
  adapter contract requires startup compatibility checks, durable commit,
  rollback on failed work and reconciliation of uncertain commits using a
  stable operation ID. It follows ADR-004 and the related identity, session,
  role and challenge policies in ADR-002, ADR-003, ADR-005 and ADR-006.
- Packed TypeScript checks passed in NodeNext and Bundler modes. They cover
  scoped reads and transactions, the compatibility check, command inputs,
  expected session state, and typed uncertain-commit results. Prior auth
  declaration and configuration checks passed. Native ESM and browser
  bundling confirmed the interfaces add no runtime exports or dependencies.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed on
  Node 24.16.0 with npm 12.2.0. `npm run check:auth-package` also passed on
  Node 22.13.0 with npm 10.9.2.
- `npm run test:coverage` on Node 24.16.0 and
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  on Node 22.13.0 passed 198 tests across 43 files and the ADR-010 coverage gates.
- `npm run check:consumer` passed packed UI TypeScript, SPA and SSR hydration
  in Chromium 160.0.8195.19 using the offline npm cache. The bundler emitted
  existing module-directive warnings.

Database integration, concurrency, crash recovery, and migration checks apply
when concrete adapters are implemented. Full UI visual and release suites
were outside this story's validation scope. Reproduce declaration failures
with `npm run check:auth-package`. For a merged regression, revert the
interfaces, exports and packed assertions through a reviewed PR.

## AUTH-008 — Define password hashing and verification interfaces

**Completed.** Branch
`61/rittick-sdk/auth/define-password-hashing-and-verification-interfaces`
starts from the verified AUTH-007 merge `e309b4648bd81d1d893e55fbc100c461272275b4`.
Implementation `02bcf83231b51e8c8ce9b87d76b32c438ac3236c` merged in
[PR #72](https://github.com/RittickDatta/rittick-sdk/pull/72) at
`b80ad68199a825e2da01a6fa43d02025c3fbaf67`. The fetched merge tree matched the
verified implementation and local main was fast-forwarded.

- `PasswordHasher` is a type-only core export for asynchronous password
  hashing and verification. It reuses `PasswordHash` and `AuthResult`.
  Verification distinguishes a match, a mismatch and an operational error.
  The auth README documents how to handle credentials and provider failures.
- Packed auth checks passed on Node 24.16.0 and 22.13.0 in NodeNext and
  Bundler modes. They cover result narrowing, credential compatibility,
  rejection of plaintext and token digests as stored hashes, and restricted
  failure codes. The native ESM and browser checks passed with no added
  runtime exports or dependencies, following ADR-001 and ADR-009.
- On Node 24.16.0, `npm run lint`, `npm run format:check`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build`,
  `npm run check:package` and `npm run test:coverage` passed. All 198 tests
  across 43 files passed with the ADR-010 coverage thresholds.
- On Node 22.13.0, `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  passed the same 198 tests and coverage thresholds.
- `npm run check:consumer` passed TypeScript, SPA and SSR hydration in Chromium
  160.0.8195.19 using the offline npm cache. The bundler emitted existing
  module-directive warnings.

Provider behavior, including Argon2id verification and runtime security tests,
belongs to AUTH-019. The full visual and release suites are outside this
contract story. Reproduce declaration failures with `npm run check:auth-package`.
For a merged regression, revert the contract and its packed checks through a
reviewed PR.

## AUTH-009 — Define token generation, hashing and expiration utilities

**Completed.** Branch
`62/rittick-sdk/auth/define-token-generation-hashing-and-expiration-utilities`
starts from the verified AUTH-008 merge `b80ad68199a825e2da01a6fa43d02025c3fbaf67`.
Implementation `9afd0b29048406ea6cb9042c269af09a94eb53b1` merged in
[PR #73](https://github.com/RittickDatta/rittick-sdk/pull/73) at
`7a78c1be43176d5c443df69c38e4d240fc2dc748`. The fetched merge tree matched the
verified implementation and local main was fast-forwarded.

- Core generates opaque tokens from 32 Web Crypto random bytes and hashes
  their canonical lowercase hexadecimal text with SHA-256 for storage and
  lookup. Expiration helpers take explicit Unix millisecond timestamps,
  reject invalid deadline inputs, and treat the exact deadline as expired.
  This follows ADR-001, ADR-003, and ADR-009. ADR-006 governs OTPs separately.
- Twenty-one new tests cover the random byte request, SHA-256 interoperability,
  malformed inputs, provider failures, exact expiry, invalid clocks, and
  overflow. Packed auth checks passed on Node 22.13.0 and 24.16.0 and covered
  native ESM, NodeNext and Bundler declarations, and browser bundle isolation.
- On Node 24.16.0, `npm run lint`, `npm run format:check`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build`,
  `npm run check:package`, and `npm run test:coverage` passed. The coverage
  run passed all 219 tests across 44 files and the ADR-010 thresholds.
- On Node 22.13.0, `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  passed the same tests and thresholds when run separately from the Node 24
  coverage run.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 using the offline npm cache. The bundler
  emitted existing module-directive warnings.

Session lifecycle, OTP handling and atomic token consumption belong to their
workflow stories. The full visual and release suites were outside this
utility story. Reproduce with `npm test -- --project auth` and
`npm run check:auth-package`. For a merged regression, revert the utility
module, exports and corresponding tests through a reviewed PR.

## AUTH-010 — Define email delivery and template adapter interfaces

**Completed.** Branch
`63/rittick-sdk/auth/define-email-delivery-and-template-adapter-interfaces`
starts from the verified AUTH-009 merge `7a78c1be43176d5c443df69c38e4d240fc2dc748`.
GitHub confirmed [PR #74](https://github.com/RittickDatta/rittick-sdk/pull/74)
merged at `0dcbe4df3515b8732b18b9fd5ffd5f18207d770a`. Its tree matches
implementation `ecc20190311b234c6ec500715e181f36464d64ed`.

- Core exports type-only adapters for rendering typed email templates and
  submitting rendered messages. The delivery request includes one workflow
  recipient, the realm and the outbox deduplication ID. The result models
  acceptance, retryable failure, permanent failure and uncertain submission.
  ADR-004 and ADR-006 govern post-commit delivery, retries and redaction.
- Packed checks passed on Node 24.16.0 and 22.13.0. The ES2022 consumer
  fixture verifies template ID and data matching, plain-text content, the
  single recipient, required deduplication ID and delivery outcomes under
  NodeNext and Bundler resolution. Existing ESM exports and browser bundle
  isolation passed. No dependencies were added.
- On Node 24.16.0, `npm run lint`, `npm run format:check`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build`,
  `npm run check:package`, and `npm run test:coverage` passed.
  On Node 22.13.0, `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  also passed. Both coverage runs passed all 219 tests across 44 files and
  the ADR-010 thresholds.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 using the offline npm cache. The
  bundler emitted existing module-directive warnings.

Live provider, retry, and outbox integration checks belong to their workflow
stories. The full visual and release suites were outside this contract story.
Reproduce declaration failures with `npm run check:auth-package`. For a merged
regression, revert the email contracts, exports and corresponding packed
checks through a reviewed PR.

## AUTH-011 — Define authentication events, hooks and audit contracts

**Completed.** Branch
`64/rittick-sdk/auth/define-authentication-events-hooks-and-audit-contracts`
starts from the verified AUTH-010 merge `0dcbe4df3515b8732b18b9fd5ffd5f18207d770a`.
GitHub confirmed [PR #75](https://github.com/RittickDatta/rittick-sdk/pull/75)
merged at `64cc78a618a8b0f7c13b8fc20d739c35eb0ea228`. Its tree matches
implementation `9df8ebde6864d94271c8d4d4bb0688db8bacf296`.

- Core exports type-only event payloads, a post-outcome hook and a transaction-bound
  audit writer. Role changes carry the actor, subject, scope and authorization
  version. Under ADR-004 and ADR-005, append failure fails the mutation.
  Producers explicitly project safe fields under ADR-003, ADR-006 and ADR-010.
  No dependencies were added.
- `npm run check:package` passed on Node 24.16.0, and
  `npm run check:auth-package` passed on Node 22.13.0. The packed ES2022 fixture
  checked event narrowing, required realm and operation context, scoped audit
  records, hook return types and rejection of extra credential fields under
  NodeNext and Bundler resolution. Native ESM and browser bundle isolation passed.
  npm 12 warns on Node 22.13.0.
- On Node 24.16.0, `npm run lint`, `npm run format:check`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build` and
  `npm run test:coverage` passed. On Node 22.13.0,
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  passed. Both runs passed all 219 tests across 44 files with the configured
  coverage thresholds. The first format check flagged the auth README and
  passed after formatting it.
- `npm run check:consumer` passed the packed React TypeScript, SPA and SSR
  hydration checks in Chromium 160.0.8195.19. The sandboxed offline cache
  initially failed React dependency resolution. The rerun used the existing
  user cache and emitted the existing module-directive warnings.

Reconciled the completion totals from 52 completed original UI stories and
10 completed auth stories. UI-053 remains in progress pending its retrospective
evidence, and supplementary UI-053A is excluded from the original count.

Runtime event dispatch, field projection, database atomicity and retention
require the corresponding workflow and adapter implementations. The full
visual and release suites were outside this type-only story. Reproduce with
`npm run check:auth-package`. For a merged regression, revert the event and
audit contracts, exports and corresponding packed checks through a reviewed PR.

## AUTH-012 — Implement shared validation schemas

**Completed.** Branch
`65/rittick-sdk/auth/implement-shared-validation-schemas` starts from
the verified AUTH-011 merge `64cc78a618a8b0f7c13b8fc20d739c35eb0ea228`.
GitHub confirmed [PR #76](https://github.com/RittickDatta/rittick-sdk/pull/76)
merged at `4b4f5d830ab95b93f12aafc8a29b8f0aca4e0f65`. Its tree matches
implementation `d0eaf8a5efb27d6748535a78cd5ed9c32e30ae22`.

- Core validates basic email, phone, password and OTP input shape and composes
  the email and phone schemas for all four registration modes. Results reuse
  `AuthResult` with generic `invalid_input` errors. The projection reads own
  identifier fields and keeps passwords verbatim and OTP leading zeros.
  No dependencies were added.
- `npm test -- --project auth` passed 67 tests, including nine schema cases.
  They cover valid and invalid shapes, whitespace, exact ASCII OTP length,
  all modes, malformed optional fields and projection of identifier fields.
- On Node 24.16.0, `npm run lint`, `npm run format:check`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build`,
  and `npm run test:coverage` passed. On Node 22.13.0,
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  passed. Both coverage runs passed all 228 tests across 45 files and the
  configured thresholds.
- `npm run check:package` passed on Node 24.16.0 and
  `npm run check:auth-package` passed on Node 22.13.0 with an npm 12
  compatibility warning. Packed checks cover ESM, ES2022 NodeNext and
  Bundler declarations and browser isolation.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 using the existing offline npm cache.
  The bundler emitted existing module-directive warnings.

ADR-002 and ADR-006 leave canonical identity parsing, ownership and
verification, password policy and OTP lifecycle enforcement to their
workflows. Database integration and full visual and release suites were
outside this schema story. Reproduce with `npm test -- --project auth` and
`npm run check:auth-package`. For a merged regression, revert the shared
schemas, exports and corresponding tests through a reviewed PR.

## AUTH-013 — Implement authentication policy and security utilities

**Completed.** Branch
`66/rittick-sdk/auth/implement-authentication-policy-and-security-utilities`
starts from verified AUTH-012 merge `4b4f5d830ab95b93f12aafc8a29b8f0aca4e0f65`.
GitHub confirmed [PR #77](https://github.com/RittickDatta/rittick-sdk/pull/77)
merged at `e019bc1ebecdbe5f7026ca29f56398677e11efe7`. Its tree matches
implementation `404e051cb1ce51d547e3ed2e176c4d102958120f`.

- Core computes session deadlines from parsed policy and explicit time, using
  the remember-me duration when explicitly requested and enabled. Timing
  checks reject revocation, expiration, malformed timestamps and backward
  clock movement relative to the last observed activity. Renewal returns a
  later idle deadline capped by the existing absolute deadline. No dependencies
  were added.
- `npm test -- --project auth` passed 74 tests, including seven new cases
  for duration selection, deadline boundaries, revocation, invalid timestamps
  and renewal limits. Coverage passed all 235 tests across 46 files and the
  configured thresholds on Node 24.16.0 and Node 22.13.0. The first Node 22
  run lost temporary coverage files while the Node 24 run used the parent
  report directory. It passed when run after Node 24 with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- On Node 24.16.0, `npm run lint`, `npm run format:check`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build`,
  `npm run check:package`, and `npm run test:coverage` passed.
  `npm run check:auth-package` also passed on Node 22.13.0 with an npm 12
  compatibility warning. The package checks cover ESM behavior, ES2022 NodeNext
  and Bundler declarations and browser bundle isolation.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing bundler warnings.

ADR-003 and ADR-004 require backend identity and authorization enforcement,
throttled renewal and atomic storage checks. No adapter-level race test or
full visual or release suite was run for this pure utility story. Reproduce
with `npm test -- --project auth` and `npm run check:auth-package`. For a
merged regression, revert the policy module, exports and tests through a
reviewed PR.

## AUTH-014 — Test framework-independent core contracts and utilities

**Completed.** Branch
`67/rittick-sdk/auth/test-framework-independent-core-contracts-and-utilities`
starts from verified AUTH-013 merge `e019bc1ebecdbe5f7026ca29f56398677e11efe7`.
GitHub confirmed [PR #78](https://github.com/RittickDatta/rittick-sdk/pull/78)
merged at `72befa7376e9ec553ed94706e14fe43824896aec`. Its tree matches
implementation `4a15b633224e56bc18bfd27749bcf87c3afd3b5b`.

- Added three compile-time checks for transaction results and uncertain
  commits, required challenge and session mutation fields, and durable audit
  typing. A runtime test composes configuration parsing, session issuance,
  renewal, absolute expiry and revocation with an explicit clock. There are
  no production source or dependency changes.
- `npm test -- --project auth` passed 78 tests. `npm run test:coverage`
  passed 239 tests across 47 files and the configured coverage thresholds on
  Node 24.16.0. The same suite passed on Node 22.13.0 with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build`, and `npm run check:package` passed
  on Node 24.16.0. `npm run check:auth-package` passed with Node 22.13.0
  first on PATH. Direct invocation of the package script lacked the
  npm-provided environment, and the first npm retry resolved Node 24 for
  the script.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with the existing offline npm cache.
  The bundler emitted existing module-directive warnings.

ADR-004 and ADR-010 reserve database atomicity and concurrency verification
for real adapter suites. Full visual and release suites were outside this
core test story. Reproduce the new coverage with `npm run typecheck` and
`npm test -- --project auth`. Correct regressions to these tests in a
reviewed PR. AUTH-013 reconciliation brings the original count to 65 of 195.

## AUTH-015 — Finalize and validate @rittick/auth/core exports

**Completed.** Branch
`68/rittick-sdk/auth/finalize-and-validate-core-exports` starts from verified
AUTH-014 merge `72befa7376e9ec553ed94706e14fe43824896aec`.
Fetched main contains [PR #79](https://github.com/RittickDatta/rittick-sdk/pull/79)
at merge `d2e6c19ae11d1536a9f65671ec53541dc0cc3383`, with the same tree as
implementation `1ca84553e9e4e8e6cb3cde3f5f89d28e4712b8b6`.

- Documented the runtime export inventory and type contract categories in the
  auth README. The packed check exercises the exact core runtime export set in
  its own Node process, imports persistence types in a TypeScript consumer,
  checks additional private paths, and verifies that a config-only browser
  bundle drops the unused core modules. The public names, runtime code,
  package export map and dependencies are unchanged.
- `npm test -- --project auth` passed 78 tests. `npm run test:coverage`
  passed 239 tests across 47 files and met coverage thresholds on Node 24.16.0.
  The same coverage suite passed on Node 22.13.0 with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed
  on Node 24.16.0. `npm run check:auth-package` passed on Node 22.13.0
  with that runtime first on PATH. The packed declaration checks used
  TypeScript 5.9.3 with NodeNext and Bundler resolution.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 using the offline npm cache.
  The bundler emitted existing module-directive warnings.

ADR-001, ADR-009 and ADR-010 govern the checked distribution boundaries.
Express, database adapter, full visual and release suites were outside this
core export story. Reproduce export checks with `npm run check:auth-package`
on both Node lines. For a regression, reproduce against a clean packed
consumer and correct the public entry point or its checks in a reviewed PR.
AUTH-014 reconciliation brings the original count to 66 of 195.

## AUTH-VERIFY-001 — Define registration policies

**Completed.** Branch `69/rittick-sdk/auth/define-registration-policies`
starts from the verified AUTH-015 merge `d2e6c19ae11d1536a9f65671ec53541dc0cc3383`.
AUTH-015 reconciliation brings the original count to 67 of 195.
[PR #80](https://github.com/RittickDatta/rittick-sdk/pull/80) merged at
`da01497eb87ae8247e99ddbbe235acef2773b849`. Its tree matches implementation
`e7b89df8965dc83196b0895dc5067d0d06afef09`.

- The framework-independent export evaluates verified email and phone flags
  for the configured registration mode under ADR-002 and ADR-006. The caller
  supplies trusted verification state for the pending registration. No
  dependencies were added.
- `npm test -- --project auth` passed all 84 tests, including the 16 mode
  and contact combinations, the distinction between valid input and verified
  contacts, and rejection of unknown modes. `npm run test:coverage` passed
  all 245 tests in 48 files and met the configured coverage thresholds on
  Node 24.16.0. The same result passed on Node 22.13.0 with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed
  on Node 24.16.0. `npm run check:auth-package` passed on Node 22.13.0.
  Packed checks cover ESM behavior, strict NodeNext and Bundler declaration
  resolution and browser bundle isolation under ADR-001 and ADR-009.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 using the existing offline npm cache
  after a sandbox cache permission failure. The bundler emitted existing
  module-directive warnings.

Pending-claim expiry, ownership commits and login or recovery enforcement
belong to later workflow and database integration suites. Full visual and
release suites were outside this core policy story. Reproduce with
`npm test -- --project auth` and `npm run check:auth-package`. Correct a
merged policy regression through a reviewed PR with the verification
matrix and packed consumer checks.

## AUTH-VERIFY-002 — Normalize identity identifiers and model verification states

**Completed.** Branch
`70/rittick-sdk/auth/normalize-identity-identifiers-and-verification-states`
starts from verified AUTH-VERIFY-001 merge `da01497eb87ae8247e99ddbbe235acef2773b849`.
Reconciliation brings the completed count to 68 of 195.
[PR #81](https://github.com/RittickDatta/rittick-sdk/pull/81) merged at
`91dd7a0db5f283da7ca40ac22f2cef7ca58e2ee8`. Its tree matches implementation
`2796a0df6a6fe668d98a56fd4e3b892cfe3efebc`.

- Core exports email and phone normalization, normalized identifiers and
  realm-scoped contact records with explicit verification state. Email local
  parts are preserved and domains convert to lowercase IDNA ASCII. National
  phone inputs require a region. E.164 parsing uses the new exact runtime
  dependency `libphonenumber-js@1.13.19`.
- `npm test -- --project auth` passed 105 tests. The 21 added cases cover
  IDNA, unchanged display and local parts, URL and DNS label rejection,
  ambiguous phone input, explicit regions and the verification state shape.
  `npm run test:coverage` passed all 266 tests across 49 files on Node
  24.16.0. The same tests and configured coverage thresholds passed on Node
  22.13.0 with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- On Node 24.16.0, `npm run lint`, `npm run format:check`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build` and
  `npm run check:package` passed. The initial lint and TypeScript checks
  found an unnecessary regex escape and a possibly undefined parser option.
  Both passed after correction. The initial packed check could not find
  the new dependency in the sandbox cache. The fixture now prefers cached
  packages and can resolve missing dependencies through npm.
- `npm run check:auth-package` passed on Node 22.13.0. Packed checks on both
  runtimes cover native ESM, NodeNext and Bundler declarations, browser bundle
  isolation and exclusion of phone metadata from config-only and email-only
  bundles. `npm run check:consumer` passed packed React TypeScript, SPA and
  SSR hydration in Chromium 160.0.8195.19 with existing bundler warnings.

Phone metadata checks structural possibility. Deliverability, purpose-bound
verification, unique ownership and activation require their workflow and
adapter tests under ADR-002, ADR-004 and ADR-006. The full visual and release
suites were outside this story. Reproduce with `npm test -- --project auth`
and `npm run check:auth-package`. For an identity regression, preserve
existing stored values and correct the normalizer or state contract through
a reviewed PR.

## AUTH-VERIFY-003 — Implement secure OTP generation, hashing, expiration and validation

**Completed.** Branch
`71/rittick-sdk/auth/implement-secure-otp-generation-hashing-expiration-and-validation`
starts from verified AUTH-VERIFY-002 merge `91dd7a0db5f283da7ca40ac22f2cef7ca58e2ee8`.
Reconciliation brings the completed count to 69 of 195 at the story base.
GitHub confirms [PR #82](https://github.com/RittickDatta/rittick-sdk/pull/82)
merged at `4683b02be6afdc980304cfdecc9a3ae3c21ea207`. The merge tree matches
verified implementation `cd4118669c395762637a6a0082579f8d2d97b481`.
The effective completed count is now 70 of 195.

- Core issues uniform six-digit codes and returns a separate state with
  context-bound HMAC-SHA-256 digest metadata. Versioned key identifiers allow
  applications to verify outstanding challenges after rotation. Validation
  checks the binding, five-minute window and current snapshot eligibility
  under ADR-006. No dependencies were added.
- `npm test -- --project auth` passed 131 tests. The 26 OTP cases cover
  leading zeroes, rejection sampling, context and key binding, rotation,
  exact expiry, malformed input, exhausted attempts, consumed state and
  invalidation. `npm run test:coverage` passed all 292 tests in 50 files and
  met configured thresholds on Node 24.16.0. The same tests and thresholds
  passed on Node 22.13.0 with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed
  on Node 24.16.0. The initial packed check retained the OTP module in a
  config-only browser bundle. Moving the random range calculation into
  issuance restored isolation. Targeted lint, formatting and coverage passed
  after the correction. `npm run check:auth-package` also passed on Node
  22.13.0. Packed checks cover native ESM, NodeNext and Bundler declarations,
  issuance and expiration behavior, and browser bundle isolation.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing bundler warnings.

Single-use enforcement, attempt mutation, resend invalidation, outbox
delivery, abuse controls and concurrency require subsequent workflow and
real adapter tests under ADR-004, ADR-006 and ADR-010. Full visual and release
suites were outside this core story. Reproduce with
`npm test -- --project auth` and `npm run check:auth-package`. For a merged
regression, preserve compatibility with issued challenges or invalidate them
through the application workflow before replacing their digest format.

## AUTH-RECOVERY-003 — Implement configurable multi-step recovery policies

**Completed.** Branch
`72/rittick-sdk/auth/implement-configurable-multi-step-recovery-policies`
starts from verified AUTH-VERIFY-003 merge
`4683b02be6afdc980304cfdecc9a3ae3c21ea207`.
[PR #83](https://github.com/RittickDatta/rittick-sdk/pull/83) merged at
`27c334969987111872efbdad087c9028126473c9`. Its tree matches verified
implementation `481d120d262750a7b91558bc916461080600bece`. The effective
completed count is now 71 of 195.

- Core exports a pure evaluator for server-configured ordered password-reset
  and lost-factor paths. Evidence is bound to the operation, attempt, path,
  realm and account. Tests cover ordered progress, cross-attempt reuse,
  unverified and mismatched contacts, missing and duplicate steps, disabled
  paths and the stronger lost-factor requirement. No dependencies were added.
- On Node 24.16.0, all 316 tests in 51 files passed with
  `npm run test:coverage`, including 24 recovery tests and 26 OTP regression
  tests. The configured line and branch thresholds passed.
  `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed.
  Packed auth checks exercise the recovery evaluator, NodeNext and Bundler
  declarations, and browser bundle isolation.
- On Node 22.13.0,
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  passed the same 316 tests and coverage thresholds. The auth packing script
  passed using the Node 22 executable and `npm_execpath` set to npm's CLI.
  npm 12.2.0 emitted a runtime support warning on Node 22.13.0.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing bundler warnings.
  Initial sandbox package installs failed at dependency resolution and
  registry access. The package checks passed with npm cache and registry
  access. A concurrent UI rebuild also removed an artifact during an
  intermediate package check. A sequential build and check passed.

The consuming workflow owns evidence freshness, replay protection, generic
public responses, atomic finalization, session revocation and required audit
under ADR-003, ADR-004 and ADR-006. Those workflows, real adapter concurrency,
and the full visual and release suites were outside this story. To investigate
a policy regression, reproduce with `npm test -- --project auth` and
`npm run check:auth-package`. Preserve the original path version until
active attempts expire or invalidate those attempts before changing policy.

## AUTH-OTP-001 — Define passwordless OTP login policies and channel resolution

**Completed.** Branch
`73/rittick-sdk/auth/define-passwordless-otp-login-policies-and-channel-resolution`
starts from verified AUTH-RECOVERY-003 merge
`27c334969987111872efbdad087c9028126473c9`.
[PR #84](https://github.com/RittickDatta/rittick-sdk/pull/84) merged at
`91a7787904d7e02433c7697e27ad9bcf5070e127`. Its tree matches implementation
`b11c54aec12f3a7ed52677adeaccb33e203ee55b`.

- Core exports an opt-in passwordless OTP policy and a server-side channel
  resolver. Active accounts with verified, owned email resolve to email.
  Attached unverified email blocks SMS. SMS requires confirmed email absence
  and a verified phone in the same account and realm. No dependencies were
  added.
- The 18 policy cases cover the contact matrix, disabled or missing opt-in,
  missing and inactive accounts, wrong contact ownership and contact slots,
  and incomplete account snapshots. `npm run test:coverage` passed all 334
  tests in 52 files on Node 24.16.0, including the 24 recovery-policy cases
  and 26 OTP primitive cases. Configured line and branch thresholds passed.
- On Node 22.13.0,
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  passed the same 334 tests and thresholds. The first run shared a parent
  coverage directory with Node 24 and lost temporary files during cleanup.
  Running after Node 24 completed resolved the collision.
- On Node 24.16.0, `npm run lint`, `npm run format:check`,
  `npm run check:workspace`, `npm run typecheck`, `npm run build` and
  `npm run check:package` passed. Packed auth checks also passed on Node
  22.13.0 using the Node 22 executable and `npm_execpath` set to npm's CLI.
  Both packed checks validated the public export, NodeNext and Bundler
  declarations, and resolver-only browser bundle isolation. npm 12.2.0
  emitted its runtime support warning on Node 22.13.0.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing bundler warnings.

The consuming workflow owns challenge issuance and acceptance, public
response behavior, rate limiting, required MFA and session creation.
Workflow, database concurrency, full visual and release tests were outside
this policy story. Reproduce resolver and package failures with
`npm test -- --project auth` and `npm run check:auth-package`. If routing
cannot be trusted, disable passwordless OTP in the consuming application's
server policy until the resolver or account lookup is corrected.

## AUTH-CAPTCHA-001 — Define CAPTCHA provider interface, configuration and enforcement policies

**Completed.** Branch
`74/rittick-sdk/auth/define-captcha-provider-configuration-and-enforcement-policies`
starts from verified AUTH-OTP-001 merge
`91a7787904d7e02433c7697e27ad9bcf5070e127`.
[PR #85](https://github.com/RittickDatta/rittick-sdk/pull/85) merged at
`472f83e3a7473914e43f1040de8271105d513b5c`. Its tree matches implementation
`94ec65ed64b564b978818bf9aa9f5340a864e7eb`.

Core adds a provider contract, per-operation mode validation and enforcement
decisions under ADR-007. No dependencies were added.

- `npm run test:coverage` passed all 346 tests in 53 files on Node 24.16.0,
  including 12 CAPTCHA cases and all previous story regressions.
  On Node 22.13.0,
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`
  passed the same suite and configured coverage thresholds.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed
  on Node 24.16.0. Packed auth checks also passed on Node 22.13.0 with
  `npm_execpath` set to npm's CLI. The package inventory and export assertions
  cover the new module, and the packed consumer exercises registration's default.
- `npm run check:consumer` passed TypeScript, SPA and SSR hydration checks in
  Chromium 160.0.8195.19 with existing Radix bundler warnings.

Provider verification, distributed replay and rate-limit tests, and CAPTCHA
browser flows belong to later stories. Full visual and release suites were
outside this core story. For a policy regression, reproduce with
`npm test -- --project auth` and `npm run check:auth-package`. If enforcement
cannot be trusted, fail closed for affected operations until corrected.

## AUTH-RBAC-001 — Define role, permission and authorization policy contracts

**Completed.** Branch
`75/rittick-sdk/auth/define-role-permission-and-authorization-policy-contracts`
starts from verified AUTH-CAPTCHA-001 merge
`472f83e3a7473914e43f1040de8271105d513b5c`.
[PR #86](https://github.com/RittickDatta/rittick-sdk/pull/86) merged at
`1930940b912a313609179d5e1f702acd276bffed`. Its tree matches implementation
`dad34f5269458526b99bb4580995a99e971744c5`.

Core exports role, permission, scope, trusted context and policy declarations
under ADR-005. The existing persistence assignment uses the same scope type.
No dependencies were added.

- `npm run test:coverage` passed 346 tests in 53 files and configured coverage
  gates on Node 24.16.0. Node 22.13.0 passed the same checks with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed on
  Node 24.16.0. Packed auth also passed on Node 22.13.0 using the Node 22
  executable and `npm_execpath` set to npm's CLI. NodeNext and Bundler consumers
  compiled the valid contracts and rejected missing organization IDs, organization
  IDs on global scope literals and permissions without a resource-action separator.
  The browser bundle excludes the new type-only module.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR hydration
  in Chromium 160.0.8195.19 with existing Radix bundler warnings.

Initial format and packed fixture errors were corrected. Sandbox npm registry
DNS failures cleared when packed checks ran with npm cache and registry access.
Reproduce declaration or package failures with `npm run check:auth-package`.
Runtime enforcement, database concurrency, full visual and release checks were
outside this contract story. Applications must continue to enforce existing
server-side authorization until runtime policy support is available.

## AUTH-RBAC-002 — Implement role-to-permission mapping and policy evaluation

**Completed.** Branch
`76/rittick-sdk/auth/implement-role-to-permission-mapping-and-policy-evaluation`
starts from verified AUTH-RBAC-001 merge
`1930940b912a313609179d5e1f702acd276bffed`.
[PR #87](https://github.com/RittickDatta/rittick-sdk/pull/87) merged at
`fde151ce86da14156dd32b4aabdbd5bcaedfa398`. Its tree matches implementation
`9fde33379d41584b0c0a7c52a21f899ff8b637d8`.

Core adds `createAuthorizationPolicy`, a deny-by-default evaluator that loads
current role assignments and definitions for each decision under ADR-005.
It grants explicit catalog permissions only for an active subject with
matching realm and scope and current membership for organization resources.
No dependencies were added.

- `npm run test:coverage` passed all 378 tests across 54 files and configured
  coverage gates on Node 24.16.0. The 32 new cases cover flat role mapping,
  revocation, realm and scope isolation, malformed inputs, ambiguous mappings,
  unavailable state and global permissions.
  Node 22.13.0 passed the same suite and thresholds with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed on
  Node 24.16.0. Packed auth also passed on Node 22.13.0 with `npm_execpath`
  set to npm's CLI. The packed checks exercised a global policy decision,
  NodeNext and Bundler declarations, and evaluator-only bundle isolation.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR hydration
  in Chromium 160.0.8195.19 with existing Radix bundler warnings.

Callers must supply current server-resolved account, membership and resource
facts and enforce application-specific ownership checks. Database concurrency,
backend enforcement, full visual and release suites were outside this story.
Reproduce policy and package failures with `npm test -- --project auth` and
`npm run check:auth-package`. Deny affected operations if the role-state
provider cannot supply current data.

## AUTH-RBAC-003 — Implement global and organization-scoped role models

**Completed.** Branch
`77/rittick-sdk/auth/implement-global-and-organization-scoped-role-models`
starts from verified AUTH-RBAC-002 merge
`fde151ce86da14156dd32b4aabdbd5bcaedfa398`.
[PR #88](https://github.com/RittickDatta/rittick-sdk/pull/88) merged at
`db776b97495c31c3dde5fbec2d48233b6ee6a24d`. Its tree matches implementation
`48002377013e5263d8e11a67587fcb832143f081`.

Core exports global and organization role scope and definition types and
`parseRoleDefinition`. The parser validates realm and role IDs, required
organization scope, and resource-action permission syntax. It copies the
scope and permissions. Authorization still resolves exact realm, scope and
role ID and validates permissions against the catalog. No dependencies were added.

- `npm run test:coverage` passed all 389 tests across 54 files and configured
  coverage gates on Node 24.16.0. The 11 new cases cover valid models, input
  copying, malformed definitions and identical role IDs across realm and scope.
  Node 22.13.0 passed the same suite and thresholds with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed
  on Node 24.16.0. Packed checks compile scoped models in NodeNext and
  Bundler mode and exercise a parsed role through the evaluator. Packed auth
  also passed on Node 22.13.0 using the Node 22 executable and `npm_execpath`
  set to npm's CLI.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR hydration
  in Chromium 160.0.8195.19 with existing Radix bundler warnings.

Use trusted configuration or storage as the source of role definitions.
Grant authorization and persistence are scheduled in later stories. Database
concurrency, full visual and release suites were outside this model story.
Reproduce model and package failures with `npm test -- --project auth` and
`npm run check:auth-package`.

## AUTH-RBAC-004 — Define trusted role assignment and privilege escalation prevention

**Completed.** Branch
`78/rittick-sdk/auth/define-trusted-role-assignment-and-privilege-escalation-prevention`
starts from verified AUTH-RBAC-003 merge
`db776b97495c31c3dde5fbec2d48233b6ee6a24d`.
[PR #89](https://github.com/RittickDatta/rittick-sdk/pull/89) merged at
`ccb829be15295b66758363f9bc8fdc4205e260d8`. Its tree matches implementation
`9c83135f7c94969d237c216b334f039607a0e6a3`.

Core adds `evaluateRoleAssignment`. Ordinary grants require active accounts in
the same realm, an exact target scope and role, current memberships for
organization grants, explicit scoped management permission, and a single
approved definition with the same effective permission set. The persistence
contract requires current transaction facts and authority through commit.
No dependencies were added.

- `npm run test:coverage` passed all 417 tests across 55 files and configured
  coverage gates on Node 24.16.0. The 28 new cases cover scoped authority,
  explicit grantability, self-elevation, role edits, malformed facts, and
  unavailable authorization.
  Node 22.13.0 passed the same suite and thresholds with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed
  on Node 24.16.0. The packed checks exercised the grant decision and NodeNext and
  Bundler type compatibility. Packed auth also passed on Node 22.13.0 using the
  Node 22 executable and `npm_execpath` set to npm's CLI.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

An allow decision is valid only for the current trusted facts. Adapters must
keep the authorization check, write, version and audit atomic. Provisioning,
role edits, revocation, last-administrator protections and database concurrency
are later work. Full visual and release suites were outside this core policy
story. Reproduce with `npm test -- --project auth` and
`npm run check:auth-package`. Deny grants when current authority or approved role
definitions are unavailable.

## AUTH-016 — Implement Express adapter and authentication router factory

**Completed.** Branch
`79/rittick-sdk/auth/implement-express-adapter-and-authentication-router-factory`
starts from the verified AUTH-RBAC-004 merge
`ccb829be15295b66758363f9bc8fdc4205e260d8`. Reconciliation brings original
story completion to 77 of 195.
[PR #90](https://github.com/RittickDatta/rittick-sdk/pull/90) merged at
`304f1cedba4544eb037d9bbb57f7bd01f49b33c6`. Its tree matches implementation
`c5aa4c4e52dc278df040e31072fbeb457f7dc7e1`.

The backend exports `createAuthRouter()` for mounting in an Express 5
application. Each call returns an independent router with an empty middleware
stack. The host chooses the mount path. Express 5 is an optional peer, with
Express 5.3.0 and `@types/express` 5.0.6 pinned for development.

- `npm run test:coverage` passed 418 tests across 55 files and the configured
  coverage gates on Node 24.16.0. Node 22.13.0 passed the same suite and gates
  with `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22`.
- `npm run lint`, `npm run format:check`, `npm run check:workspace`,
  `npm run typecheck`, `npm run build` and `npm run check:package` passed
  on Node 24.16.0. The packed auth check also passed on Node 22.13.0 using
  `node scripts/check-auth-package.mjs` with `npm_execpath` set to npm's CLI.
  Packed checks verify Express mount paths, instance isolation, fallthrough,
  native ESM, NodeNext and Bundler declarations, and peer-free core and frontend imports.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration checks in Chromium 160.0.8195.19 with existing Radix bundler warnings.

The router starts empty. Backend configuration and dependency injection
follow in AUTH-017. Endpoint security and database integration suites apply
as those workflows are implemented. The full visual and release suites were
outside this story's scope. Reproduce router and peer-resolution failures
with `npm test -- --project auth` and `npm run check:auth-package` on the
supported Node versions. If a deployment must roll back, revert the AUTH-016
implementation and remove its router mount from the host.

## AUTH-017 — Implement backend configuration and dependency injection

**Completed.** Branch
`80/rittick-sdk/auth/implement-backend-configuration-and-dependency-injection`
starts from verified AUTH-016 merge `304f1cedba4544eb037d9bbb57f7bd01f49b33c6`.
Reconciliation brought original story completion to 78 of 195.
[PR #91](https://github.com/RittickDatta/rittick-sdk/pull/91) merged at
`2054b482477d92d52370dad3fd17681d15639fee`. Its tree matches implementation
`a4c6cd7a04a1b2526de2b9e75723531852ba0d4a`.

`createAuthBackend` reuses the existing environment parser and router
factory. It snapshots configuration, accepts host-owned persistence and
password hashing adapters, and checks schema and transaction compatibility
through the persistence contract before returning a router. No dependencies
were added.

- `npm run test:coverage` passed 431 tests across 56 files and coverage
  thresholds on Node 24.16.0. The same suite and gates passed on Node 22.13.0
  with `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22-final`.
  The suite covers startup success, invalid configuration,
  missing adapters, failed or malformed compatibility results, redacted
  adapter failures, and per-instance configuration and dependency isolation.
- Lint, formatting, workspace checks, typecheck, build and `npm run check:package`
  passed on Node 24.16.0. The packed auth check passed on Node 22.13.0 using
  `node scripts/check-auth-package.mjs` with `npm_execpath` set to npm's CLI.
  The packed Express consumer initializes and mounts the public ESM backend.
  It verifies NodeNext and Bundler declarations and prior router and peer isolation.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

The host supplies the expected schema version and runs any required migrations.
The compatibility check delegates to the supplied adapter. Real database
compatibility and concurrency suites, endpoint security, and full visual and
release suites were outside this startup story. Reproduce startup failures
with `npm test -- --project auth` and `npm run check:auth-package`. For a
failed compatibility check, verify the adapter deployment and schema version
before starting the host.

## AUTH-018 — Implement user registration and account creation

**Completed.** Branch
`81/rittick-sdk/auth/implement-user-registration-and-account-creation`
starts from verified AUTH-017 merge `2054b482477d92d52370dad3fd17681d15639fee`.
Reconciliation brought original story completion to 79 of 195.
[PR #92](https://github.com/RittickDatta/rittick-sdk/pull/92) merged at
`ff7db91173e216fe1e7924b939bbb6d1eb1d9572`. Its tree matches implementation
`30f3de6a32635bd8aad7f6a9abea0b8d721a7f4f`.

The registration service checks the configured identifier combination and
normalizes contacts. It requires host admission before hashing the password
and submitting a pending account, credential hash and 24-hour claims to one
atomic command. The server supplies the realm and operation ID. Adapters
implement the optional command when using registration. No package
dependencies changed.

- `npm run test:coverage` passed 447 tests across 57 files and configured
  thresholds on Node 24.16.0. Node 22.13.0 passed with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22-registration`.
  The first concurrent Node 22 run lost its temporary coverage files when
  the Node 24 run cleared the parent directory. The sequential rerun passed.
- Lint, formatting, workspace checks, typecheck, build and
  `npm run check:package` passed on Node 24.16.0. Packed auth passed on
  Node 22.13.0 using `node scripts/check-auth-package.mjs` with
  `npm_execpath` set to npm's CLI.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

The host owns the HTTP handler and admission controls. The adapter owns
durability, duplicate handling, expiry enforcement and retry reconciliation.
Real database race tests, HTTP enumeration and abuse-control integration,
OTP verification, and full visual and release suites were outside this
service story. Reproduce with `npm test -- --project auth` and
`npm run check:auth-package`. If deployment fails, disable the host
registration handler while restoring the compatible adapter.

## AUTH-019 — Implement secure password hashing with Argon2id

**Completed.** Branch
`82/rittick-sdk/auth/implement-secure-password-hashing-with-argon2id`
starts from verified AUTH-018 merge `ff7db91173e216fe1e7924b939bbb6d1eb1d9572`.
Reconciliation brought original story completion to 80 of 195.
[PR #93](https://github.com/RittickDatta/rittick-sdk/pull/93) merged at
`45b99a1b540c723830f3e867eb8d5694c39b2ef8`. Its tree matches implementation
`fcbb1d96868c52f0d2b267dbb15c5db42c7bc7ed`.

The backend exports an injectable Argon2id password hasher using
`@node-rs/argon2@2.2.2` as a pinned optional peer and development dependency.
The issued PHC profile is v19 with 19 MiB, two passes, one lane, a random
16-byte salt and a 32-byte tag. The verifier bounds work to that profile
before calling the native binding. Malformed input and native failures
return typed errors without provider diagnostics. The original
`argon2@0.45.3` candidate crashed Node 22.13.0 on Windows during focused
and packed checks and was replaced before commit.

The auth workspace advisory check, `npm audit --workspace=@rittick/auth --json`,
reported zero vulnerabilities for the final resolved dependencies.

- `npm run test:coverage` passed 452 tests across 58 files and all configured
  thresholds on Node 24.16.0. Node 22.13.0 passed with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22-auth019`.
  Tests cover unique salts, matching and nonmatching inputs, malformed or
  excessive-cost stored hashes, and redacted provider errors.
- Lint, formatting, workspace checks, typecheck, build and
  `npm run check:package` passed on Node 24.16.0. Packed auth passed on
  Node 22.13.0 using `node scripts/check-auth-package.mjs` with
  `npm_execpath` set to npm's CLI. The packed tests check native hashing
  and verification as well as behavior without the optional peer.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

Use `npm test -- --project auth packages/auth/test/password-hasher.test.ts`
and `npm run check:auth-package` to reproduce. If the provider cannot load,
restore the supported native package for the deployment before accepting
password operations. Deployments with credentials from another profile
must retain their existing verification provider during migration.
Native execution was verified on Windows x64. Other platforms and the full
visual and release suites were outside this story's local verification.

## AUTH-020 — Implement login and credential verification

**Completed.** Branch
`83/rittick-sdk/auth/implement-login-and-credential-verification` starts
from verified AUTH-019 merge `45b99a1b540c723830f3e867eb8d5694c39b2ef8`.
Reconciliation brought original story completion to 81 of 195.
[PR #94](https://github.com/RittickDatta/rittick-sdk/pull/94) merged at
`59feac1df19cbcf4ed07f9633a5368b947e66ae8`. Its tree matches implementation
`d86e22b5240678e0344b94265001d1e532e386d0`.

The backend exposes password first-factor verification for trusted host
handlers. It normalizes one login identifier, applies host admission, reads
the realm-scoped owner and credential snapshot, and verifies the password for
an active account with a verified matching contact. Ineligible credentials use
host-supplied dummy verification and a generic denial. No dependencies changed.

- `npm run test:coverage` passed 479 tests across 59 files and configured
  thresholds on Node 24.16.0. The same suite and gates passed on Node 22.13.0
  with `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22-auth020`.
  The new tests cover email and phone normalization, realm and owner
  binding, all non-active states, unverified contacts, admission failures
  and persistence or hasher failures.
- Lint, formatting, workspace checks, typecheck, build and
  `npm run check:package` passed on Node 24.16.0. Packed auth passed on
  Node 22.13.0 using `node scripts/check-auth-package.mjs` with
  `npm_execpath` set to npm's CLI. The packed fixture verifies the password
  login service with the real Argon2id provider and compares the denial
  from unknown accounts and wrong passwords.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

The host owns admission and public responses. The dummy verification covers
comparable hash work. End-to-end timing, real database consistency, public
HTTP integration, MFA and session issuance require their own verification.
Reproduce failures with `npm test -- --project auth packages/auth/test/login.test.ts`
or `npm run check:auth-package`. If a deployment fails, disable its host login
handler while restoring the compatible repository and dummy hash.

## AUTH-021 — Implement opaque session creation and persistence

**Completed.** Branch
`84/rittick-sdk/auth/implement-opaque-session-creation-and-persistence`
starts from verified AUTH-020 merge `59feac1df19cbcf4ed07f9633a5368b947e66ae8`.
Reconciliation brought original story completion to 82 of 195.
[PR #95](https://github.com/RittickDatta/rittick-sdk/pull/95) merged at
`d204669336c0e13eeac898804a8eb28314514bd5`. Its tree matches implementation
`32dd676ec1c3a85dcf33e640655d665e0fb579a6`.

The backend issues fresh opaque session bearers using the existing token and
deadline utilities. The host revalidates authentication inside the session
transaction. The backend checks the current realm and active user before
writing the digest, timestamps and authorization version. The adapter
acknowledges the exact session after durable commit. No dependencies changed.

- `npm run test:coverage` passed 493 tests across 60 files and configured
  thresholds on Node 24.16.0. Node 22.13.0 passed with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22-auth021`.
  Tests exercise fresh token issuance, digest-only writes, normal and
  remember-me deadlines, current account and authorization checks, delayed
  commit, replay and uncertain outcomes, and expiry before commit.
- Lint, formatting, workspace checks, typecheck, build and
  `npm run check:package` passed on Node 24.16.0. Packed auth passed on
  Node 22.13.0 using `node scripts/check-auth-package.mjs` with
  `npm_execpath` set to npm's CLI. The packed fixture checks consistency
  between the issued token and the digest written through the adapter.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

The host supplies transaction-scoped factor revalidation. Adapter
implementations own durable conflict handling and cross-instance revocation
coordination. Real database concurrency, HTTP cookie and retrieval flows,
plus the full visual and release suites are outside this story's local
verification. Reproduce with `npm test -- --project auth packages/auth/test/session.test.ts`
and `npm run check:auth-package`. On ambiguous commits, reconcile the
operation ID in the adapter before retrying issuance. The caller receives
no bearer for an unconfirmed write.

## AUTH-022 — Implement secure HttpOnly cookie handling

**Completed.** Branch
`85/rittick-sdk/auth/implement-secure-httponly-cookie-handling` starts from
verified AUTH-021 merge `d204669336c0e13eeac898804a8eb28314514bd5`.
Reconciliation brought original story completion to 83 of 195.
[PR #96](https://github.com/RittickDatta/rittick-sdk/pull/96) merged at
`f9e12565780fdea2a5ce189ce59423c0500c5925`. Its tree matches implementation
`0b291d7c7956c0e81631bfcc1dc14695579838dc`.

The Express helpers set and clear the host-only session cookie using parsed
configuration, enforce transport policy, and accept only one canonical
bearer on read. Session issuance carries its remember-me election into cookie
handling without persisting the bearer or changing the session record.
No dependencies changed.

Cookie set and clear use matching host-only attributes. Ordinary cookies
use the browser session lifetime, and remember-me cookies are bounded by
the session's absolute deadline. HTTPS transport follows Express's trusted
proxy configuration. Local HTTP requires an explicit development
configuration, the localhost hostname and a loopback connection.

- `npm run test:coverage` passed 514 tests across 61 files and configured
  thresholds on Node 24.16.0. Node 22.13.0 passed with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22-auth022`.
  Tests cover production attributes, persistent vs. browser-session cookies,
  localhost restrictions, expired sessions and duplicate or malformed
  request cookies.
- Lint, formatting, workspace checks, typecheck, build and
  `npm run check:package` passed on Node 24.16.0. Packed auth passed on
  Node 22.13.0 using `node scripts/check-auth-package.mjs` with
  `npm_execpath` set to npm's CLI. The packed Express server verifies
  rejected spoofed HTTPS, trusted proxy HTTPS, and matching set and clear
  attributes on the wire.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

Reproduce with `npm test -- --project auth packages/auth/test/session-cookie.test.ts`
and `npm run check:auth-package`. If issuance fails behind TLS termination,
check the trusted proxy configuration before retrying. Clearing the browser
cookie leaves server-side revocation to the logout workflow. Multi-origin
browser login, database-backed lookup and CSRF flows are outside this
story's local verification, along with the full visual and release suites.

## AUTH-023 — Implement session retrieval and authentication middleware

**Completed.** Branch
`86/rittick-sdk/auth/implement-session-retrieval-and-authentication-middleware`
starts from verified AUTH-022 merge `f9e12565780fdea2a5ce189ce59423c0500c5925`.
Reconciliation brought original story completion to 84 of 195.
[PR #97](https://github.com/RittickDatta/rittick-sdk/pull/97) merged at
`2ff3c6c94f0a300eda43217eacc1b0c96dade0da`. Its tree matches implementation
`a913ef23046be9d9c6eb5e92559a6e6e1a8fc48c`.

The backend retrieves a session by bearer digest in a realm-scoped
transaction. It checks revocation, both deadlines, the active account,
and the authorization version supplied by the host from the same
snapshot. The Express middleware exposes a safe session context and
responds with 401 for rejected cookies or 503 for unavailable dependencies.
No dependencies changed.

- `npm run test:coverage` passed 539 tests across 62 files and configured
  thresholds on Node 24.16.0. Node 22.13.0 passed with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage-node22-auth023`.
  The added cases cover digest and realm binding, inactive accounts,
  current versions, revocation, deadline boundaries, ambiguous cookies,
  and fail-closed dependency failures.
- Lint, formatting, workspace checks, typecheck, build and
  `npm run check:package` passed on Node 24.16.0. Packed auth passed on
  Node 22.13.0 using `node scripts/check-auth-package.mjs` with
  `npm_execpath` set to npm's CLI. The packed Express fixture verifies
  successful authentication, cache prevention and cookie clearing on
  revocation.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

Reproduce with
`npm test -- --project auth packages/auth/test/session-authentication.test.ts`
or `npm run check:auth-package`. For 503 responses, check the transaction
adapter and the current-version reader before restoring protected traffic.
The packed fixture uses an in-memory adapter. Real database concurrency,
multi-origin browser flows, the full visual suite, and release verification
remain outside this story's local checks.

## AUTH-024 — Implement logout and session revocation

**Completed.** Branch
`87/rittick-sdk/auth/implement-logout-and-session-revocation` starts from
verified AUTH-023 merge `2ff3c6c94f0a300eda43217eacc1b0c96dade0da`.
Reconciliation brought original story completion to 85 of 195.
[PR #98](https://github.com/RittickDatta/rittick-sdk/pull/98) merged at
`93fcb6fd5234b862ac31f605ce4e47b649b22c0a`. Its tree matches implementation
`5aa10cde3096670efc09a35713ea8d2ef1aac97c`.

The backend revalidates the acting session inside the revocation
transaction and invokes the existing atomic commands for current-session,
owned-device and account-wide revocation. Owned-device lookup is an
optional adapter capability. The Express POST handler requires a
host-supplied origin and CSRF guard and clears the cookie after durable
commit. No dependencies changed.

- `npm run test:coverage` passed 552 tests across 63 files and configured
  thresholds on Node 24.16.0. Node 22.13.0 passed with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22-auth024`.
  The 13 added cases cover all three revocation targets, exact ownership
  checks, stale and expired acting sessions, guard rejection, command
  conflicts and delayed or uncertain commit outcomes.
- Lint, formatting, workspace checks, typecheck, build and
  `npm run check:package` passed on Node 24.16.0. Packed auth passed on
  Node 22.13.0 using `node scripts/check-auth-package.mjs` with
  `npm_execpath` set to npm's CLI. The Express fixture verifies guard
  rejection, cookie expiry after successful logout and denial on reuse.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

Reproduce with
`npm test -- --project auth packages/auth/test/session-revocation.test.ts`
or `npm run check:auth-package`. Reconcile an uncertain commit against the
adapter's operation record. The packed fixture uses in-memory persistence.
Database isolation, production audit storage, cross-instance concurrency,
multi-origin browser authentication, the full visual suite and release
verification were outside this story's local checks.

## AUTH-025 — Implement CSRF protection and origin validation

**Verified, awaiting merge.** Branch
`88/rittick-sdk/auth/implement-csrf-protection-and-origin-validation` starts
from verified AUTH-024 merge `93fcb6fd5234b862ac31f605ce4e47b649b22c0a`.
Reconciliation brings original story completion to 86 of 195. Completion
becomes effective upon successful merge and verification of the story PR.

The Express helpers require one exact configured Origin and issue
purpose-separated HMAC proofs for authenticated and pre-authentication
requests. Session proofs bind the origin and current authenticated
session. Pre-login proofs bind the origin to a separate HttpOnly,
host-only cookie and expire after ten minutes. The SDK provides guards
for login, authenticated mutations and the existing logout callback.
No dependencies changed.

- `npm run test:coverage` passed 569 tests across 64 files and all configured
  thresholds on Node 24.16.0. Node 22.13.0 passed with
  `node node_modules/vitest/vitest.mjs run --coverage --coverage.reportsDirectory=coverage/node22-auth025`.
  The 17 added cases cover exact origins, header ambiguity, stale and
  substituted proofs, cookie attributes and localhost transport.
- Lint, formatting, workspace checks, typecheck, build and
  `npm run check:package` passed on Node 24.16.0. Packed auth passed on
  Node 22.13.0 with `node scripts/check-auth-package.mjs` and `npm_execpath`
  set to npm's CLI. The Express HTTP fixture verifies browser-style
  login, protected mutation and logout requests, including untrusted
  sibling origins and duplicate origin or proof headers.
- `npm run check:consumer` passed packed React TypeScript, SPA and SSR
  hydration in Chromium 160.0.8195.19 with existing Radix bundler warnings.

Reproduce with `npm test -- --project auth packages/auth/test/csrf.test.ts`
or `npm run check:auth-package`. When a client receives 403, check the
configured public Origin, cookie transport, and whether a new proof is
needed after cookie replacement or session rotation. The packed auth
fixture simulates origins over HTTP behind the trusted proxy configuration.
Browser-driven same-site deployment and production CORS, real database
concurrency, and full visual and release verification were outside these
local checks.
