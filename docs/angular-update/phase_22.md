# phase_22: Angular 21 -> 22

Status: Not Started

## Goal

Reach the planned supported destination and complete upgrade/deployment documentation.

## Prerequisites

- [ ] Complete [phase_21](phase_21.md) and record its verified checkpoint.
- [ ] Confirm Angular 22 is still an appropriate supported destination when executing.
- [ ] Review the 21 -> 22 update guide and confirm release-specific tasks below.
- [ ] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [ ] Run Angular core/CLI migrations to the latest Angular 22 patch.
- [ ] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [ ] Resolve release-specific API removals and compiler/template/configuration changes.
- [ ] Recheck third-party package maintenance, peer dependencies, and security findings.
- [ ] Update the lockfile and pin a supported local/CI runtime.
- [ ] Update root development, test, build, and deployment documentation to actual commands.
- [ ] Remove obsolete configuration only after verifying it is no longer consumed.
- [ ] Review remaining modernization decisions and assign deferred work explicitly.
- [ ] Validate the deployable image in staging and record production rollback procedures.
- [ ] Record an ongoing dependency/security review and Angular update cadence.

## Optional Modernization

- [ ] Complete justified deferred work in separate checkpoints, not a final wholesale rewrite.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [ ] Complete desktop/mobile and supported-browser regression checks.
- [ ] Confirm no unsupported intermediate runtime is used by final CI or deployment.
- [ ] Record the verified Angular 22 checkpoint and update the index status.

## User Commit Handoff

- [ ] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [ ] Stop for the user to review and make the Git commit; do not commit for them.
- [ ] After the user confirms the commit, record it and mark this phase Complete.
- [ ] Stop after the final phase; further work requires explicit user authorization.

User commit: Pending

## Execution Log

- Toolchain and exact package versions: Pending
- Starting commit / verified checkpoint: Pending / Pending
- Commands and results: Pending
- Blockers and decisions: None recorded
- Optional work completed or deferred: Pending
- Staging result / deployment and rollback notes: Pending