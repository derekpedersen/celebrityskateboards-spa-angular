# phase_21: Angular 20 -> 21

Status: Complete

## Goal

Reach Angular 21 with verified change detection and compatible test tooling.

## Prerequisites

- [x] Complete [phase_20](phase_20.md) and record its verified checkpoint.
- [x] Review Angular 21 compatibility and zoneless-default migration behavior.
- [x] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [x] Run Angular core/CLI migrations to the latest Angular 21 patch.
- [x] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [x] Verify existing-app change detection configuration; do not assume new-app defaults apply.
- [x] Verify the unit runner, test bootstrap, async helpers, and browser tooling remain compatible.
- [x] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [x] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Trial zoneless operation in a separate checkpoint only if supported dependencies allow it.
- [ ] Verify async API updates, loading indicators, navigation, and Material behavior if trialed.
- [x] Evaluate a modern unit runner: defer replacement to a separate checkpoint;
	retain the passing Karma/Jasmine coverage in this upgrade.

## Exit Gates

- [x] Pass local [shared exit gates](README.md#shared-exit-gates); external checks remain deferred.
- [x] Verify asynchronous UI updates with deterministic browser tests.
- [x] Record the validated working tree and update the index status.
- [x] Record the user's Angular 21 commit as the final checkpoint.

## User Commit Handoff

- [x] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [x] After the user confirms the commit, record it and mark this phase Complete.
- [x] Wait for explicit user authorization before starting the next phase.

User commit: 36615ad306392dbc3edc991954fd9a70e3402dca (`phase21`).

## Execution Log

- Toolchain and exact package versions: Node 20.20.2 / npm 10.8.2;
	Angular/compiler 21.2.27, CLI/build 21.2.32, Material/CDK 21.2.14,
	Angular ESLint 21.4.0, TypeScript 5.9.3, Node typings 20.19.43,
	Zone.js 0.15.1, RxJS 7.8.2, Playwright 1.58.2.
- Starting commit / verified checkpoint: b43e2bf0a5c59de5bf5b55f15447f683163b7079 / 36615ad306392dbc3edc991954fd9a70e3402dca
- Commands and results: Angular 20 baseline passed 12 unit tests including the
	new asynchronous NgZone rendering test. Official core/CLI/ESLint and Material/CDK
	migrations completed. Angular 21 unit suite passed 13 tests including async
	rendering and migrated loop DOM-identity reorder coverage. Final clean install,
	dependency check, build, lint, unit, browser, and generation checks pass.
- Blockers and decisions: User committed phase_20 and authorized phase_21.
	Docker/Nginx and actual Jenkins checks remain deferred, not passed.
- Optional work completed or deferred: Zoneless and unit-runner replacement
	remain separate work; current production and affected TestBed tests use Zone.js.

## Migration Notes

- Ran `ng update @angular/core@21.2.27 @angular/cli@21.2.32
	@angular-eslint/schematics@21.4.0 --allow-dirty`, then `ng update
	@angular/material@21.2.14 @angular/cdk@21.2.14 --allow-dirty` via the local CLI.
- Angular 21 defaults to zoneless. The official bootstrap migration explicitly
	added `provideZoneChangeDetection()` to preserve the app's existing behavior;
	Zone.js imports remain in place. A future zoneless trial requires separate work.
- TestBed also defaults to zoneless. Explicit Zone change detection in the three
	async component specs matches production. The new unit test verifies that an
	asynchronous NgZone response clears the loading view without manual detection.
- The core update automatically migrated six templates to block control flow.
	Generated loops track by identity, matching the prior default `*ngFor` behavior.
	A focused unit test verifies skatepark list DOM nodes survive a reorder.
- Updated Node 20 typings to 20.19.43 after TypeScript 5.9 exposed typed-array
	declaration conflicts; library type checking remains enabled.
- Retained Karma/ChromeHeadless, Playwright, the application builder and NgModules.
	No standalone, zoneless, signals, SSR, or unit-runner conversion was performed.

## Validation Results

| Check | Result |
| --- | --- |
| `npm ci --no-audit`, `npm ls --depth=0` | Pass; aligned dependencies |
| `npm run build` | Pass; initial 804.23 kB, estimated transfer 160.02 kB |
| `npm run lint` | Pass |
| `npm test` | Pass; 13 ChromeHeadless tests, including Zone async and list reorder |
| `CI=true npm run e2e` | Pass; 8 Chrome desktop/mobile cases |
| Component generation dry run | SCSS and AppModule registration; no files created |
| Locked Node engines, browser artifact, Zone bootstrap | Pass |
| Actual Docker/Nginx and Jenkins execution | Deferred by user; not verified |

The initial bundle increased from phase_20's 795.27 kB to 804.23 kB; existing
budgets remain unchanged. `npm audit --json` reports 27 findings (22 moderate,
4 high, 1 critical), versus 25 in phase_20. Angular 21 is an intermediate
target and Node 20 is unsupported; this is not a security-cleared deployment.

Browser tests use API fixtures and installed Chrome. Live API/media, Safari,
Firefox, physical devices, Nginx routing and actual Jenkins remain unverified.
VS Code may show existing Jasmine-global diagnostics for a spec despite Jasmine
being included in the test tsconfig; the Angular test compiler and suite pass.
No Git commit or phase_22 work was performed.