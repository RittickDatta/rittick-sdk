# UI release runbook

UI-053 prepares the first public `@rittick/ui` candidate, version `0.1.0`.
The [runtime and publishing ADR](../adr/ADR-009-runtime-builds-publishing.md)
and [release gates ADR](../adr/ADR-010-testing-security-release-gates.md)
govern the release. Use Changesets for subsequent independently versioned
UI changes. Run `npm exec -- changeset` to record a change and
`npm exec -- changeset version` in the reviewed version change.
The initial version and its changelog are included directly in UI-053.

## Published release evidence for 0.1.2

The maintainer published [@rittick/ui 0.1.2](https://www.npmjs.com/package/@rittick/ui/v/0.1.2)
on 2026-12-21 at 09:43:31 UTC after [UI-053A](https://github.com/RittickDatta/rittick-sdk/pull/63).
The public registry reported `latest` as `0.1.2` at verification.
See the [release notes](../../packages/ui/CHANGELOG.md#012) for migration guidance.

| Evidence                                                                  | Verified value                                                                                    |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Source used for reproduction                                              | `d26696a01b330d735cf8e6e932384a48eff32df2` with the UI workspace version set to `0.1.2`           |
| [Registry archive](https://registry.npmjs.org/@rittick/ui/-/ui-0.1.2.tgz) | 182 files, 57,396 bytes compressed                                                                |
| npm integrity                                                             | `sha512-cWgJ/cJc5fzuiQjk66J4Mez1VBQjIC5mLuarGxLcx1GpiHWTdX/5MHyurKLOJX9FucgaY3IhbchbgUD3VfvsFA==` |
| SHA-256                                                                   | `26e69c1a15e24ad3d77a849090bccb1a9a962a9114430a5feed4a0ea0c939f8e`                                |

The registry did not supply a `gitHead`. Before the documentation edits, a
fresh build and pack with Node 24.16.0 and npm 10.9.2 reproduced the downloaded
archive byte for byte. The SHA-512 matched npm. The clean consumer check
(`npm run check:consumer -- --tarball=<archive>`) passed on Node 22.13.0 and
24.16.0, including TypeScript, SPA and SSR builds and hydration in Chromium
160.0.8195.19.

After reconciliation, a second pack contained the same 182 paths. All 179
files under `dist/` and the manifest matched the registry byte for byte.
Only the README and changelog changed. The published archive retains the
earlier versions of both documents. Keep 0.1.2 immutable. This retrospective
verification establishes package contents and consumer behavior only. No
publishing workflow URL or prepublication manual accessibility report was
verified. The release gates below still apply to future versions.

## Candidate verification

From a clean checkout use npm 10.9.2 and run `npm ci`, `npm run build`,
`npm run check:package`, and
`npm run pack:ui-release -- test-results/ui-candidate`. Pass a fresh output
directory per attempt. Keep the archive and `candidate.json` together.
Use `npm run check:consumer -- --tarball=<path-to-archive>` on Node 22 and 24.
Use `--install-browser` if Playwright Chromium is absent.

The [UI release workflow](../../.github/workflows/ui-release.yml) runs the
repository checks, coverage, dependency scan and Playwright gates. Review the
archive inventory and package metadata, dependency findings, coverage and visual
results. Candidate evidence records raw shipped JavaScript, raw and gzipped
CSS, and archive sizes. Review representative selective imports, rendering
and hydration results when establishing the initial performance budgets.
Investigate unexplained regressions over 10% against approved baselines.

Record a manual accessibility report for the exact release commit. Include the
browser and assistive technology used, reproduction steps, and the observed
result for keyboard navigation, focus visibility and restoration, names and
states, validation errors, and live feedback. Exercise forms, composite
controls, modal dialogs and toasts at minimum. Review this report with the
automated results before approval. Failed mandatory gates block publishing.

## Maintainer approval and registry setup

Before dispatching publication, the maintainer confirms ownership of
`@rittick` on npm and the licensing terms for public distribution. Set up the
`npm-ui` GitHub environment with a required reviewer and a deployment policy
restricted to `main`. Set the environment variable
`NPM_UI_PUBLISH_ENABLED` to `true` once the release setup is ready.
Configure npm trusted publishing for
`RittickDatta/rittick-sdk`, workflow `ui-release.yml`, environment
`npm-ui`, with the publish action enabled. The publishing CLI is pinned
separately from the workspace npm because trusted publishing requires a newer
CLI. See [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/).

For the first version, if npm requires an existing package before configuring
the trusted publisher, an authorized npm scope maintainer can bootstrap it
with an interactive two-factor publish of the **same** approved tarball from
the merged commit. Retain the archive integrity and verification results.
Then configure the trusted publisher for subsequent versions.

Dispatch **UI release** on `main` with the manual accessibility report URL.
Approve the environment only after confirming the source SHA, matching test
evidence, correct package, version, integrity, visibility and provenance
settings. The registry job confirms the published version has the same
integrity and smoke-tests its public ESM and stylesheet exports. Record the
workflow run URL, source SHA, npm version, integrity, and registry result as
release evidence. For an interactive bootstrap, perform those same registry
checks and record the results.

If a job fails before publication, correct the cause and rerun the relevant
gates on the corrected revision. If publishing succeeds but registry checks
fail, check the registry integrity and installation against the recorded
candidate before attempting remediation. Published versions are immutable.
Use a corrective patch release and deprecate a defective version as appropriate.
