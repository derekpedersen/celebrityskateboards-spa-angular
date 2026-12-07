# phase_19: Angular 18 -> 19

Status: Not Started

## Goal

Reach Angular 19 while preserving the current NgModule application behavior.

## Prerequisites

- [ ] Complete [phase_18](phase_18.md) and record its verified checkpoint.
- [ ] Review the 18 -> 19 update guide, including standalone-default changes.
- [ ] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [ ] Run Angular core/CLI migrations to the latest Angular 19 patch.
- [ ] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [ ] Verify migrations preserve NgModule declarations with explicit non-standalone metadata.
- [ ] Verify component generation defaults match the chosen architecture.
- [ ] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [ ] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Convert to standalone using supported migrations in a separate checkpoint.
- [ ] Verify bootstrap, shared imports, provider scope, and lazy routes after conversion.
- [ ] Enable stricter TypeScript/template checking incrementally with focused tests.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [ ] Verify route/provider behavior remains unchanged, including lazy-loaded features.
- [ ] Record the verified Angular 19 checkpoint and update the index status.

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