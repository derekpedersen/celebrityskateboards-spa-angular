# phase_20: Angular 19 -> 20

Status: Not Started

## Goal

Reach Angular 20 and align browser support and deprecated API usage with its requirements.

## Prerequisites

- [ ] Complete [phase_19](phase_19.md) and record its verified checkpoint.
- [ ] Review the 19 -> 20 update guide and confirm release-specific tasks below.
- [ ] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [ ] Run Angular core/CLI migrations to the latest Angular 20 patch.
- [ ] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [ ] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [ ] Review browserslist against Angular's browser support and actual audience needs.
- [ ] Audit polyfills and remove only those no longer needed by supported browsers/app code.
- [ ] Inventory deprecated APIs and fix removals or blockers for subsequent majors.
- [ ] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Complete deferred built-in control flow work if the migration is suitable.
- [ ] Adopt stable signals APIs where they simplify existing local state.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [ ] Record supported browsers and verify representative desktop/mobile coverage.
- [ ] Record the verified Angular 20 checkpoint and update the index status.

## User Commit Handoff

- [ ] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [ ] Stop for the user to review and make the Git commit; do not commit for them.
- [ ] After the user confirms the commit, record it and mark this phase Complete.
- [ ] Wait for explicit user authorization before starting the next phase.

User commit: Pending

## Execution Log

- Toolchain and exact package versions: Pending
- Starting commit / verified checkpoint: Pending / Pending
- Commands and results: Pending
- Blockers and decisions: None recorded
- Optional work completed or deferred: Pending