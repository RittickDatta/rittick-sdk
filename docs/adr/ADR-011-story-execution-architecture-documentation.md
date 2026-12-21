# ADR-011: Story Execution and Architecture Documentation

- **Status:** Accepted
- **Date:** 2026-10-31
- **Projects:** `@rittick/ui`, `@rittick/auth`
- **Related decisions:** ADR-001 through ADR-010

## Context

The two independently versioned npm packages have an approved 195-story master roadmap. Implementation must remain auditable, testable, resumable, and consistent with the accepted architecture. A proposed implementation, passing test, document edit, or git commit must not be represented as executed unless evidence exists.

## Decision

### 1. Story identification and lifecycle

Each original roadmap story has one stable ID and one status: **planned**, **in-progress**, **verified**, **completed**, or **blocked**. A story moves to **verified** only when its applicable acceptance criteria and required tests have demonstrably passed. It moves to **completed** only after verification, applicable documentation updates, and the required implementation handoff and git requirements are fulfilled. A story blocked before or during work retains an explicit blocker and any resumable checkpoint. Status changes must be supported by evidence.

### 2. Dependencies and ordering

Check documented prerequisites before implementation. Unmet prerequisites block dependent work; never assume they exist. Independent stories may be implemented out of roadmap order when their actual dependencies are satisfied. Do not silently implement unrelated prerequisite stories as part of the requested story. If a dependency is discovered during work, document it and update the checkpoint.

### 3. Scope and story splitting

Preserve each original story's scope, identifier, and acceptance criteria. Large stories may be divided into explicitly tracked implementation subtasks, but subtasks do not add to the 195-story master count and do not independently complete the parent. New master stories, changes to original acceptance criteria, or roadmap count changes require explicit approval and a recorded roadmap revision.

### 4. Implementation request and response contract

The user requests implementation with `<story-id>_IMPL`, for example `UI-001_IMPL`. In the implementation response, the **exact suffixed identifier appears once, as the heading only**. The response must include:

1. Scope, prerequisites, and relevant accepted ADRs.
2. Actual files changed and substantive implementation details.
3. Commands actually run, distinguished from proposed commands.
4. Tests and checks run, observed results, and checks not run or unavailable.
5. Each acceptance criterion marked passed, failed, or pending with evidence.
6. Applicable `ARCHITECTURE.md` and `PROGRESS.md` updates.
7. Actual git commit identifier if created; otherwise git status and suggested command, explicitly labeled unexecuted.
8. Honest final lifecycle status, blockers or recovery checkpoint, and recommended next story with prerequisites.

Do not repeat the suffixed story identifier outside the heading. Do not claim execution, test success, file modification, or git commit without direct evidence.

### 5. Git policy

Prefer one logically coherent conventional commit per completed story; independently verifiable subtasks may justify separate commits. Keep unrelated changes out of story commits. Include relevant code, tests, and documentation. A suggested commit command is not a commit; only an actual repository commit hash constitutes commit evidence. If the repository, permissions, or git tooling are unavailable, report that limitation. Where a commit is required for completion, an otherwise verified but uncommitted story remains **verified**, not **completed**.

### 6. Architecture and progress documentation

- `ARCHITECTURE.md` describes the **currently implemented** architecture, actual boundaries, integration contracts, and references to accepted ADRs. Clearly distinguish planned features from implemented ones.
- `PROGRESS.md` tracks all original story IDs, status, dependencies, verified evidence, blockers, outstanding work, git evidence where applicable, and next actions. Record checkpoints for interrupted work.
- `docs/adr/` stores accepted decisions, status, rationale, consequences, and any explicit amendments or supersession.

Update both `ARCHITECTURE.md` and `PROGRESS.md` as applicable for each implementation story. If a file does not need substantive modification, explain why rather than introducing meaningless changes. Accepted ADRs describe architectural intent and are not proof of implementation.

### 7. Failure recovery

On failed tests, incomplete implementation, environment restrictions, or interruption, preserve a resumable checkpoint: actual files and changes, commands and observed outcomes, remaining acceptance criteria, failures, blockers, and exact next actions. Do not automatically discard safe partial work, and do not label it completed. A blocked story may have partially implemented work; its status and checkpoint must make that clear.

### 8. Progress accounting

The master roadmap starts at **195 original stories**. Only original stories in **completed** state count toward the completed total. Planned, in-progress, verified, and blocked stories do not count. Subtasks never count as separate master stories. Track package and stage breakdowns without double-counting. Change the denominator only through an approved roadmap revision.

**Accepted sequencing amendment for [UI-053A](../stories/UI-053A.md).**
The owner approved one supplementary story after verified UI-053 completion
and release and before AUTH-001. Track it separately throughout its lifecycle.
It contributes to neither original stage counts nor the completion numerator
or denominator. All original IDs and scopes remain unchanged.

An explicit implementation request for UI-053A, including its bare ID, follows
the existing one-story, one-PR workflow. Planning approval alone does not start
implementation. AUTH-001 requires verified merge and completion of UI-053A
and separate authorization.

**Owner-approved amendment for UI-053A implementation.** The verified merge,
publication, matching archive hashes and clean consumer checks allow UI-053A
work to proceed while the owner defers UI-053's missing retrospective manual
review until after UI-109. Track that evidence gap separately under ADR-010.
Do not infer a historical pass. This changes sequencing only, with no consumer
migration, change to release gates or change to the AUTH-001 prerequisite.

### 9. ADR governance

Accepted ADRs are authoritative. If implementation conflicts with one, stop the conflicting change and propose an explicit amendment or superseding ADR for approval. Record the rationale, compatibility and migration implications, and affected stories. Do not silently override decisions through code or documentation.

### 10. Verification and handoff integrity

Verification must follow ADR-010 and other applicable ADR security and compatibility gates. Distinguish **executed**, **verified**, **proposed**, and **not run** actions. Environment limitations do not permit fabricated results. A story handoff must enable another contributor to reproduce the checks or resume remaining work.

## Consequences

- Each implementation has traceable requirements, evidence, and git/documentation state.
- Work can resume safely after interruptions without inflating progress counts.
- Some stories may remain verified or blocked despite substantial code being written.
- Documentation and status updates add overhead but prevent drift between architectural intent and shipped behavior.

## Acceptance criteria for this ADR

- The implementation workflow enforces prerequisite checks and the five statuses.
- The response format uses the exact suffixed story ID once, in its heading.
- `ARCHITECTURE.md` and `PROGRESS.md` distinguish plans from actual implementation and record verification.
- Only original completed stories count toward the 195-story roadmap.
- Git hashes and test results are never invented.
- Conflicting architectural changes require approved ADR amendment or supersession.

## Status rationale

All initial and remaining policies were explicitly approved on 2026-10-31. No unresolved architecture-critical choice remains. **Accepted**.

## Amendment 001 — Codex story execution workflow

- **Status:** Accepted
- **Approval:** Project owner explicitly approved
  during the Codex migration.
- **Effective from:** UI-005
- **Affected decisions:** Sections 1, 4, 5, 6, 8
  and 10.

### Context

Development is transitioning from manual
ChatGPT-assisted implementation to Codex-driven
repository implementation.

The project owner retains architecture approval,
pull request review and final merge authority.

The original story request syntax and separate
completion documentation checkpoints are no
longer required.

### Decision 1 — Bare story identifiers

The original story ID is the canonical
implementation request.

Examples:

- UI-005
- UI-006
- AUTH-001
- AUTH-RBAC-001

The _IMPL suffix is no longer required.

The implementation report uses the original
story ID as its heading.

This supersedes the suffixed request and
response-heading requirements in Section 4
and the corresponding ADR acceptance criterion.

All other implementation reporting requirements
remain mandatory.

### Decision 2 — One pull request per story

Each original story must have one pull request
targeting main.

The pull request must contain all applicable:

- Implementation code.
- Configuration changes.
- Dependency changes.
- Acceptance and regression tests.
- Architecture documentation.
- Progress documentation.
- Development recovery documentation.
- Verification evidence.

Multiple logically coherent commits within
the same pull request are permitted.

Review corrections must be made within the
existing story branch and pull request.

Separate story completion documentation
pull requests are prohibited.

### Decision 3 — Completion and merge evidence

The five existing story lifecycle statuses
remain unchanged:

- Planned.
- In progress.
- Verified.
- Completed.
- Blocked.

A story becomes verified when its applicable
acceptance criteria and required tests pass.

Before merge, the story documentation must
contain the verification evidence and the
explicit completion condition.

A story becomes effectively completed when
its verified implementation and mandatory
documentation have been merged into main
and the merge has been confirmed.

A future merge SHA must never be fabricated.

Any outstanding previous-story merge SHA,
lifecycle status and progress count
reconciliation must be included in the
next authorized story pull request.

Until that reconciliation is published,
effective completion status is determined
from the recorded verification evidence
and actual GitHub merge state.

For the final story, the verified merged
pull request and repository history provide
the final completion evidence.

No additional self-referencing documentation
commit or pull request is required.

### Decision 4 — Human approval boundary

Codex may:

- Create story-specific feature branches.
- Implement authorized stories.
- Execute tests and validation.
- Update project documentation.
- Commit and push feature branches.
- Create pull requests.
- Address review findings.
- Verify completed merges.
- Synchronize local main.

Codex must not:

- Approve its own pull requests.
- Merge pull requests.
- Push directly to main.
- Bypass branch protection.
- Force-push story branches.
- Start unauthorized stories.

The project owner retains final merge authority.

### Unchanged policies

- Original 195-story master roadmap.
- Existing story identifiers and scope.
- Accepted architecture and security decisions.
- Prerequisite verification.
- Testing and release gates.
- Evidence-based lifecycle accounting.
- Mandatory architecture and progress documentation.
- Failure recovery requirements.

### Historical applicability

This amendment applies from UI-005 onward.

Historical records for UI-001 through UI-004
remain valid and must not be rewritten.

This administrative amendment is not an
additional master roadmap story.

Where this amendment conflicts with earlier
ADR-011 workflow provisions, this amendment
takes precedence.

**Status: Accepted.**
