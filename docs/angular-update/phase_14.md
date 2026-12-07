# phase_14: Angular 13 -> 14

Status: Not Started

## Goal

Reach a verified Angular 14 app and remove Flex Layout as a future upgrade blocker.

## Prerequisites

- [ ] Complete [phase_13](phase_13.md) and record its verified checkpoint.
- [ ] Review the 13 -> 14 update guide with Angular Material selected.
- [ ] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [ ] Replace Flex Layout directives/imports with CSS flex/grid on the verified baseline.
- [ ] Validate layout, then remove `@angular/flex-layout` and update the lockfile.
- [ ] Run Angular core/CLI migrations to the latest Angular 14 patch.
- [ ] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [ ] Resolve typed-form migration changes; preserve behavior before tightening types.
- [ ] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [ ] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Replace migrated untyped forms with explicitly typed forms where forms exist.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [ ] Confirm sidenav and full-height layouts match the baseline on desktop/mobile.
- [ ] Record the verified Angular 14 checkpoint and update the index status.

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