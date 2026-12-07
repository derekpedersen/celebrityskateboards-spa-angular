# phase_18: Angular 17 -> 18

Status: Not Started

## Goal

Reach Angular 18, then modernize the build system in a separately validated checkpoint.

## Prerequisites

- [ ] Complete [phase_17](phase_17.md) and record its verified checkpoint.
- [ ] Review the 17 -> 18 update guide and application builder migration guide.
- [ ] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.
- [ ] Record current bundle sizes, output paths, and deployed asset behavior.

## Required Work

- [ ] Run Angular core/CLI migrations to the latest Angular 18 patch.
- [ ] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [ ] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [ ] Validate the framework upgrade before accepting the application builder migration.
- [ ] Run the application builder migration in a separate checkpoint.
- [ ] Adapt build flags, Sass import resolution, polyfills, and configuration as required.
- [ ] Align Docker COPY paths with the actual browser output directory.
- [ ] Verify Nginx serves index/assets correctly and retains route fallback behavior.
- [ ] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Tune bundle budgets from measured results, without hiding unexplained regressions.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates) after both checkpoints.
- [ ] Confirm the container serves the new output, including direct route reloads.
- [ ] Record before/after bundle sizes and explain meaningful changes.
- [ ] Record the verified Angular 18 checkpoint and update the index status.

## User Commit Handoff

- [ ] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [ ] Stop for the user to review and make the Git commit; do not commit for them.
- [ ] After the user confirms the commit, record it and mark this phase Complete.
- [ ] Wait for explicit user authorization before starting the next phase.

User commit: Pending

## Execution Log

- Toolchain and exact package versions: Pending
- Starting commit / framework checkpoint / builder checkpoint: Pending / Pending / Pending
- Commands and results: Pending
- Blockers and decisions: None recorded
- Optional work completed or deferred: Pending