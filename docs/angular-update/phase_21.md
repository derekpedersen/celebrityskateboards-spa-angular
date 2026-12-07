# phase_21: Angular 20 -> 21

Status: Not Started

## Goal

Reach Angular 21 with verified change detection and compatible test tooling.

## Prerequisites

- [ ] Complete [phase_20](phase_20.md) and record its verified checkpoint.
- [ ] Review the 20 -> 21 update guide and confirm release-specific tasks below.
- [ ] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [ ] Run Angular core/CLI migrations to the latest Angular 21 patch.
- [ ] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [ ] Verify existing-app change detection configuration; do not assume new-app defaults apply.
- [ ] Verify the unit runner, test bootstrap, async helpers, and browser tooling remain compatible.
- [ ] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [ ] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Trial zoneless operation in a separate checkpoint only if supported dependencies allow it.
- [ ] Verify async API updates, loading indicators, navigation, and Material behavior if trialed.
- [ ] Evaluate a supported modern unit runner separately; preserve meaningful coverage.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [ ] Verify asynchronous UI updates with deterministic browser tests.
- [ ] Record the verified Angular 21 checkpoint and update the index status.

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