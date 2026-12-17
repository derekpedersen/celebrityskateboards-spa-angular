# phase_14: Angular 13 -> 14

Status: Complete

## Goal

Reach a verified Angular 14 app and remove Flex Layout as a future upgrade blocker.

## Prerequisites

- [x] Complete [phase_13](phase_13.md) and record its verified checkpoint.
- [x] Review official 13 -> 14 migration instructions and compatibility, including Material.
- [x] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [x] Replace Flex Layout directives/imports with CSS flex/grid on the verified baseline.
- [x] Validate layout, then remove `@angular/flex-layout` and update the lockfile.
- [x] Run Angular core/CLI migrations to the latest Angular 14 release.
- [x] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [x] Resolve typed-form migration changes; preserve behavior before tightening types.
- [x] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [x] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [x] Evaluate typed-form modernization: not applicable; no forms exist in app code/templates.

## Exit Gates

- [x] Pass local [shared exit gates](README.md#shared-exit-gates); record deferred external checks.
- [x] Confirm sidenav and full-size layout rules on desktop/mobile using assertions and screenshots.
- [x] Record the validated Angular 14 working tree and update the index status.
- [x] Record the user's Angular 14 commit as the final phase checkpoint.

## User Commit Handoff

- [x] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [x] After the user confirms the commit, record it and mark this phase Complete.
- [x] Wait for explicit user authorization before starting the next phase.

User commit: 3046258d0a2e5fecdd908dd426a39b1aa4743f49 (`phase14`)

## Execution Log

- Toolchain and exact package versions: Node 16.20.2 / npm 8.19.4;
	Angular/compiler 14.3.0, CLI/build 14.2.13, Material/CDK 14.2.7,
	Angular ESLint 14.4.0, TypeScript 4.6.4, RxJS 7.8.2, Zone.js 0.11.8.
- Starting commit / verified checkpoint: b657b6c55967c37bf9ec20a8d71e20fd6fe71ca5 / 3046258d0a2e5fecdd908dd426a39b1aa4743f49
- Commands and results: CSS-only replacement passed 6 desktop/mobile smoke
	checks on Angular 13. Official core/CLI/ESLint update passed, followed by
	6 smoke checks with explicit column/full-size CSS assertions. Official
	Material/CDK update passed, followed by 11 unit tests. Build and lint pass;
	initial bundle 696.08 kB, estimated transfer 141.75 kB. Final clean install,
	unit tests, smoke tests, installed-version check, and locked-engine check pass.
- Blockers and decisions: User authorized proceeding after the phase_13 commit.
	Docker/Nginx and actual Jenkins validation are deferred external checks, not
	blockers for the local upgrade phases. They remain unverified, not passed.
- Optional work completed or deferred: No form model or template consumers
	found, so typed-form modernization is not applicable. Standalone, signals,
	MDC, and build-system migrations remain outside this phase.

## Migration Notes

- Commands: `ng update @angular/core@14.3.0 @angular/cli@14.2.13
	@angular-eslint/schematics@14.4.0 --allow-dirty`, then `ng update
	@angular/material@14.2.7 @angular/cdk@14.2.7 --allow-dirty` through the local CLI.
- No force, legacy-peer-deps, or automatic Git commits were used. Dirty-worktree
	permission applied only to our current phase changes; the starting tree was clean.
- CLI migration removed `defaultProject` and changed the TypeScript target to ES2020.
- Core route/pathMatch and typed-form migrations ran without app changes.
- Material/CDK migrated the app and skipped the legacy Protractor project because
	its architect configuration has no tsconfig. It has no Material app components;
	deterministic Playwright checks remain the browser gate.
- Node/npm and TypeScript already satisfy Angular 14's compatibility ranges;
	Jenkins continues selecting the same pinned runtime from `.nvmrc`.
- Newer VS Code TypeScript diagnostics about TS6 deprecations are not Angular 14
	compiler failures. Select workspace TypeScript 4.6.4; do not add TS6-only options.

## Final Validation

Verified on 2026-12-07 under Node 16.20.2 / npm 8.19.4:

| Check | Result |
| --- | --- |
| `npm ci --no-audit` | Pass; no locked Node engine incompatibilities |
| `npm run build` | Pass; initial bundle 696.08 kB, estimated transfer 141.75 kB |
| `npm run lint` | Pass |
| `npm test` | Pass; 11 unit tests with ChromeHeadless coverage |
| `npm run smoke` | Pass; 6 desktop/mobile checks including shell CSS rules |
| Installed Angular/tooling versions | Aligned; no invalid top-level peers |
| Flex Layout source/package/lockfile references | Removed |
| Docker/Nginx and actual Jenkins execution | Deferred by user; not verified |

Initial bundle decreased from phase_13's 802.71 kB to 696.08 kB. Desktop/mobile
park screenshots were inspected, and the existing visual presentation is retained.
The missing-map fixture still renders `null`, as recorded in phase_13; unrelated
map/error-message behavior was not redesigned in this upgrade.

Final `npm audit --json`: 85 findings (4 low, 56 moderate, 20 high, 5 critical),
down from 97. Angular 14/Node 16 remain unsupported temporary migration versions,
not a security-cleared deployment. No forced audit fixes applied.

The existing unused environment.prod.ts development-compilation warning remains.
Backend integration, external media, container serving, and actual CI execution
are not proven by fixture-based browser tests. The phase_13 temporary Node
compatibility overrides remain; revisit them when later phases update Node.