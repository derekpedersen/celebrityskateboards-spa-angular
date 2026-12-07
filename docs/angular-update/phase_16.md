# phase_16: Angular 15 -> 16

Status: Not Started

## Goal

Reach Angular 16 and replace Protractor before the Angular 17 upgrade.

## Prerequisites

- [ ] Complete [phase_15](phase_15.md) and record its verified checkpoint.
- [ ] Review the 15 -> 16 update guide and dependency compatibility.
- [ ] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [ ] Run Angular core/CLI migrations to the latest Angular 16 patch.
- [ ] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [ ] Audit dependencies for View Engine packages affected by `ngcc` removal; replace them.
- [ ] Port useful Protractor coverage to Playwright, replacing scaffold-only assertions.
- [ ] Add deterministic API fixtures and navigation/loading/error smoke coverage.
- [ ] Remove Protractor builders, configuration, dependencies, and obsolete JasmineWD types.
- [ ] Update the e2e command, documentation, and CI browser installation/execution.
- [ ] Resolve remaining compiler, template, and CLI configuration incompatibilities.
- [ ] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Evaluate `takeUntilDestroyed` for subscription lifecycle cleanup where appropriate.
- [ ] Record signals candidates without requiring adoption of preview APIs.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [ ] Confirm Playwright runs locally and in CI without Protractor.
- [ ] Record the verified Angular 16 checkpoint and update the index status.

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