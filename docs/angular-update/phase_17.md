# phase_17: Angular 16 -> 17

Status: Not Started

## Goal

Reach Angular 17 without legacy Material or Protractor blockers.

## Prerequisites

- [ ] Complete [phase_16](phase_16.md) and record its verified checkpoint.
- [ ] Confirm all legacy Material migration work is complete before updating Material.
- [ ] Confirm Protractor has been removed and replacement browser checks pass.
- [ ] Review the 16 -> 17 update guide.
- [ ] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [ ] Run Angular core/CLI migrations to the latest Angular 17 patch.
- [ ] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [ ] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [ ] Keep the current builder unless a required migration demands a change.
- [ ] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Migrate templates to built-in control flow in a separate checkpoint.
- [ ] Verify loop tracking preserves rendering and interaction behavior if migrated.
- [ ] Evaluate stable signals for local UI state without replacing RxJS API flows wholesale.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [ ] Confirm no legacy Material imports or migration TODOs remain.
- [ ] Record the verified Angular 17 checkpoint and update the index status.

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