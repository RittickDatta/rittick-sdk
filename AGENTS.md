
# Rittick SDK — Agent Instructions

## Project identity

Repository: RittickDatta/rittick-sdk
Default branch: main
Master roadmap: 195 approved original stories.

Packages:
- @rittick/ui
- @rittick/auth

The repository is the authoritative source of
project context and development state.

## Mandatory context

Before implementing any story, read:

- AGENTS.md
- ROADMAP.md
- ARCHITECTURE.md
- PROGRESS.md
- DEVELOPMENT_PROGRESS.md
- Relevant accepted ADRs under docs/adr/
- CODEX_HANDOVER.md

Inspect the current source code and Git history.

Do not assume previous chat context is available.


## Story execution

A user message containing an original bare story ID,
such as UI-005, authorizes implementation of that
story only.

No _IMPL suffix is required.

For every requested story:

1. Verify the story exists in the approved roadmap.
2. Verify its scope and prerequisites.
3. Verify preceding required stories are completed.
4. Inspect the working tree for unexpected changes.
5. Fetch the latest origin/main.
6. Synchronize main using fast-forward-only updates.
7. Create a fresh story-specific feature branch.
8. Record the story as in progress.
9. Implement only the approved story scope.
10. Run all applicable acceptance tests.
11. Run previous-story regression checks.
12. Review the implementation diff.
13. Correct implementation and test failures.
14. Update all mandatory documentation.
15. Reconcile any outstanding previous-story merge
    evidence and progress records.
16. Commit implementation, tests and documentation.
17. Push the feature branch.
18. Create one pull request targeting main.
19. Report the PR URL and verification evidence.
20. Stop and await human review and merge.

Do not start another story without user authorization.

Each story must have exactly one implementation PR
containing all applicable code, tests, configuration
and documentation changes.

## Branch naming

Preserve the established repository convention:

<number>/rittick-sdk/<package>/<story-description>

Example:

5/rittick-sdk/ui/configure-vitest-and-react-testing-library

Never reuse an unrelated story branch.

Never overwrite or discard unexpected user changes.

## Architecture governance

Follow all accepted ADRs.

Do not silently change:

- Package boundaries.
- Public API contracts.
- Security policies.
- Runtime compatibility.
- Approved dependency policies.
- Master roadmap IDs or scope.

If an architectural change is required, explain
the conflict and request user approval.

Do not invent new master stories.

## Implementation standards

Use strict TypeScript.

Follow the existing linting, formatting,
testing and build conventions.

Pin development dependencies according to
the repository's dependency policy.

Do not use --force or --legacy-peer-deps
to bypass dependency compatibility problems.

Keep changes limited to the requested story.

Do not introduce unnecessary abstractions,
dependencies or unrelated refactoring.

Never commit secrets or credentials.

## Validation

Run all relevant existing checks, including:

- npm run lint
- npm run format:check
- npm run check:workspace
- npm run typecheck
- npm run build
- npm run check:package

Run applicable unit, integration, browser,
security and package-consumer tests as those
capabilities become available.

Follow ADR-010 testing and release requirements.

Do not claim that a test passed unless it
was actually executed successfully.

Do not weaken tests to obtain passing results.

Report all unexecuted tests and limitations.


## Documentation

Maintain:

- PROGRESS.md
- DEVELOPMENT_PROGRESS.md
- ARCHITECTURE.md

Include all applicable documentation updates in the
same pull request as the story implementation.

Preserve historical evidence.

Record actual branches, commit SHAs, commands,
test results, risks and recovery instructions.

Avoid duplicate story sections.

Distinguish implemented and planned architecture.

Before merge, record the story as verified only if
all applicable acceptance criteria have passed.

Document that completion becomes effective upon
successful merge and verification of the story PR.

Do not count an unmerged story as completed.

After merge, use actual GitHub merge evidence to
determine the effective completion status.

Reconcile previous-story completion records,
merge SHAs and aggregate progress counts within
the next authorized story's pull request.

Do not create separate completion documentation PRs.

Do not invent future commit or merge SHAs.

Only completed original story IDs contribute
to the 195-story completion count.


## Git and pull requests

Use story-scoped conventional commit messages.

Include the story ID in implementation commits.

Push only the authorized feature branch.

Create a pull request targeting main.

The PR description must contain:

- Story ID and objective.
- Prerequisite verification.
- Implementation summary.
- Files changed.
- Dependencies added or changed.
- Acceptance criteria and results.
- Regression test results.
- Architecture and ADR implications.
- Known risks and limitations.
- Documentation updates.

Do not merge or approve your own pull request.

Do not force-push or bypass branch protection.

Do not push directly to main.

The user retains final merge authority.

Each original story must have one pull request
containing its complete implementation, tests,
configuration and applicable documentation.

All review corrections must be committed to
the same story branch and existing pull request.

Do not create a separate documentation or
completion checkpoint pull request for a story.

Multiple logically coherent commits within the
same story pull request are permitted.


## Review feedback

When the user requests PR corrections:

- Continue on the same story branch.
- Address the requested review findings.
- Repeat relevant validation.
- Commit and push corrections.
- Update the existing pull request.

Do not create a second implementation PR
for the same story unnecessarily.


## Post-merge reconciliation

When the user confirms that a PR is merged,
or requests the next story:

1. Verify the preceding PR is actually merged.
2. Fetch the latest origin/main.
3. Synchronize the primary local main checkout
   using fast-forward-only updates.
4. Verify the merged implementation and required
   documentation.
5. Determine the effective completion status
   using actual merge and verification evidence.
6. Identify outstanding merge SHA and progress
   record reconciliation.
7. Confirm the next story's prerequisites.

Do not create a separate documentation branch,
commit directly to main or open a completion PR.

Include outstanding previous-story completion
record reconciliation in the next authorized
story's pull request.

For the final story, the verified merged PR
and repository history constitute final
completion evidence.

A commit cannot contain its own final hash.

Do not create redundant commits solely to
record their own identifiers.

Do not start the next implementation until
the preceding required story's completion
has been verified.

## Completion report

For every story, report:

- Story ID and lifecycle status.
- Branch name.
- Base and implementation commit SHAs.
- Pull request URL.
- Acceptance and regression test results.
- Documentation updates.
- Blockers and limitations.
- Next eligible story.

Never fabricate evidence.

Human approval remains mandatory for merging.
