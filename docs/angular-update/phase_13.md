# phase_13: Angular 13 Baseline

Status: Not Started

## Goal

Establish a reproducible, tested Angular 13 baseline before changing majors.

## Prerequisites

- [ ] Record the starting commit and preserve unrelated work.
- [ ] Inspect actual installed/locked versions against package declarations.
- [ ] Capture current install, build, lint, and test failures before fixing them.

## Required Work

- [ ] Select and record a Node/npm environment supported by the chosen Angular 13 patch.
- [ ] Align Angular core, CLI, Material/CDK, and build tooling on Angular 13.
- [ ] Align TypeScript, RxJS, Zone.js, Angular ESLint, and test dependencies with their peers.
- [ ] Replace Node Sass with Dart Sass; verify existing Material theme compilation.
- [ ] Audit RxJS imports; remove `rxjs-compat` only after migrating any consumers.
- [ ] Audit and remove unused Codelyzer/TSLint and obsolete direct tooling dependencies.
- [ ] Verify the existing ESLint configuration and repair meaningful baseline test failures.
- [ ] Verify and update the existing lockfile; establish a passing `npm ci`.
- [ ] Pin the local and Jenkins toolchain; replace CI `npm install` with `npm ci`.
- [ ] Restore CI unit tests and add lint checks with headless browser support.
- [ ] Establish browser smoke coverage for the app's real navigation and API states.
- [ ] Document baseline commands and known issues without treating failures as passes.

## Optional Modernization

- [ ] Consider introducing Playwright now rather than waiting until phase_16.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [ ] Confirm baseline issues affecting upgrade validation are resolved.
- [ ] Record the verified Angular 13 checkpoint and update the index status.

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