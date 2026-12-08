# phase_15: Angular 14 -> 15

Status: Complete

## Goal

Reach Angular 15 and complete the Material MDC migration without redesigning the app.

## Prerequisites

- [x] Complete [phase_14](phase_14.md) and record its verified checkpoint.
- [x] Review official 14 -> 15 migrations and Material MDC migration instructions.
- [x] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.
- [x] Capture representative Material screenshots before migration.

## Required Work

- [x] Run Angular core/CLI migrations to the latest Angular 15 patch.
- [x] Upgrade Material/CDK and compatible Angular ESLint packages.
- [x] Run the Material MDC migration and resolve generated migration TODOs.
- [x] Replace legacy Material component imports and adapt affected style overrides.
- [x] Verify theme compilation, typography, spacing, icons, and interaction behavior.
- [x] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [x] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [x] Inventory standalone candidates: homepage and leaf components are candidates;
	defer conversion to phase_19 to keep this phase focused on MDC compatibility.

## Exit Gates

- [x] Pass local [shared exit gates](README.md#shared-exit-gates); external checks remain deferred.
- [x] Compare Material screenshots and keyboard/sidenav behavior against the baseline.
- [x] Record remaining legacy Material work: none in application source.
- [x] Record the verified working tree and update the index status.
- [x] Record the user's Angular 15 commit as the final phase checkpoint.

## User Commit Handoff

- [x] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [x] After the user confirms the commit, record it and mark this phase Complete.
- [x] Wait for explicit user authorization before starting the next phase.

User commit: 3042d02649dae3b389b4f8cc4dd5eb5ba3706ca0 (`phase15`)

## Execution Log

- Toolchain and exact package versions: Node 16.20.2 / npm 8.19.4;
	Angular/compiler 15.2.10, CLI/build 15.2.11, Material/CDK 15.2.9,
	Angular ESLint 15.2.1, TypeScript 4.9.5, Node typings 16.18.11,
	RxJS 7.8.2, Zone.js 0.11.8. Jenkins retains the same pinned runtime.
- Starting commit / verified checkpoint: 3046258d0a2e5fecdd908dd426a39b1aa4743f49 / 3042d02649dae3b389b4f8cc4dd5eb5ba3706ca0
- Commands and results: Official core/CLI/ESLint update completed, then Material
	update and MDC generator completed. Unit tests validated each intermediate
	checkpoint. Final clean install, production build, lint, 11 unit tests, and
	6 desktop/mobile smoke checks pass. All locked Node engine ranges accept Node 16.
- Blockers and decisions: User committed phase_14 and authorized phase_15.
	Docker/Nginx and actual Jenkins checks remain deferred, not passed.
	`npm start` compiles successfully under Node 16.20.2; the earlier startup failure
	was not reproduced, so no speculative startup fix was made.
- Optional work completed or deferred: Standalone inventory only; no architecture rewrite.

## Migration Notes

- Ran `ng update @angular/core@15.2.10 @angular/cli@15.2.11
	@angular-eslint/schematics@15.2.1 --allow-dirty` through the local CLI.
- Ran `ng update @angular/material@15.2.9 @angular/cdk@15.2.9 --allow-dirty`.
- Ran `ng generate @angular/material:mdc-migration --directory=src
	--components=all --interactive=false`.
- No force flags, legacy peer bypasses, or automatic commits were used. The
	starting worktree was clean; dirty permission covered only current phase work.
- CLI migrated Karma test discovery and set ES2022/useDefineForClassFields=false.
- TypeScript 4.9 exposed an AbortSignal conflict with old Node typings. Updating
	typings within Node 16 resolved it without disabling library type checking.
- MDC migration updated card appearances and progress-bar selector. Removed
	generated obsolete typography TODO comments while retaining component typography.
- MDC cards stopped inheriting the old body font/padding. Restored card host
	typography/padding locally, plus natural homepage paragraph line spacing.
- Smoke coverage now captures homepage/sidenav/park screenshots, checks the
	homepage font/line spacing, and verifies focused Escape-close before reopening.
- The legacy Protractor project was skipped by Material schematics because its
	workspace target has no tsconfig. It contains no Material app components;
	removal remains phase_16 work.

## Validation Results

| Check | Result |
| --- | --- |
| `npm ci --no-audit` | Pass |
| `npm run build` | Pass; initial bundle about 800.70 kB, estimated transfer 150.88 kB |
| `npm run lint` | Pass |
| `npm test` | Pass; 11 ChromeHeadless tests with coverage |
| `npm run smoke` | Pass; 6 desktop/mobile cases, keyboard and typography assertions |
| Legacy imports/mixins and migration TODO search | No remaining matches in app source |
| Locked Node engine compatibility | Pass |
| Docker/Nginx and actual Jenkins | Deferred by user; not verified |

Screenshots compared in `/tmp/celebrityskateboards-phase14-material` and
`/tmp/celebrityskateboards-phase15-material`. These are temporary local artifacts,
not committed baselines. Run with `MATERIAL_SCREENSHOT_DIR` to retain future captures.
MDC has expected differences in borders, sizing, and typography metrics; the
existing palette/content remain, and serif fallback/crowded paragraph lines were fixed.

The initial bundle increased from phase_14's 696.08 kB with MDC component/runtime
and theme changes. It remains below the unchanged 2 MB warning/5 MB error budgets;
no budget was raised to hide the increase.

Audit: 88 findings (4 low, 56 moderate, 23 high, 5 critical), versus 85 in phase_14.
This remains an unsupported migration baseline, not a security-cleared release.
No forced security update was applied. Revisit temporary Node compatibility
overrides and old Playwright after updating Node in later phases.

The unused environment.prod.ts development warning and missing-map fixture's
literal `null` remain existing behavior. Fixture tests do not validate live API,
external media, actual CI, or container serving. Deferred deployment checks remain
required before production publication.