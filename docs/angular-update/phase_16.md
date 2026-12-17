# phase_16: Angular 15 -> 16

Status: Complete

## Goal

Reach Angular 16 and replace Protractor before the Angular 17 upgrade.

## Prerequisites

- [x] Complete [phase_15](phase_15.md) and record its verified checkpoint.
- [x] Review the 15 -> 16 update guide and dependency compatibility.
- [x] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [x] Run Angular core/CLI migrations to the latest Angular 16 patch.
- [x] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [x] Audit View Engine dependencies affected by `ngcc` removal; no replacements needed.
- [x] Port useful Protractor coverage to Playwright, replacing scaffold-only assertions.
- [x] Add deterministic API fixtures and navigation/loading/error smoke coverage.
- [x] Remove Protractor harness, direct dependencies, installed optional peer, and JasmineWD types.
- [x] Update the e2e command, documentation, and CI browser requirements/execution.
- [x] Resolve remaining compiler, template, and CLI configuration incompatibilities.
- [x] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [x] Evaluate `takeUntilDestroyed`: route-parameter subscriptions are candidates;
	defer lifecycle changes to separately scoped modernization.
- [x] Record signals candidates: component loading/local UI state could use signals;
	keep current RxJS flows and avoid Angular 16 preview API adoption here.

## Exit Gates

- [x] Pass local [shared exit gates](README.md#shared-exit-gates); external checks remain deferred.
- [x] Confirm Playwright runs locally in CI mode without installed Protractor.
- [ ] Verify actual Jenkins execution on its provisioned agent; deferred by user.
- [x] Record the validated working tree and update the index status.
- [x] Record the user's Angular 16 commit as the final checkpoint.

## User Commit Handoff

- [x] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [x] After the user confirms the commit, record it and mark this phase Complete.
- [x] Wait for explicit user authorization before starting the next phase.

User commit: 172763770d14007d7cb84ff6aa282c4524574c5e (`phase16`)

## Execution Log

- Toolchain and exact package versions: Node 16.20.2 / npm 8.19.4;
	Angular/compiler 16.2.12, CLI/build 16.2.16, Material/CDK 16.2.14,
	Angular ESLint 16.3.1, TypeScript 4.9.5, RxJS 7.8.2, Zone.js 0.13.3,
	Node typings 16.18.11, Playwright 1.40.1 using installed Google Chrome.
- Starting commit / verified checkpoint: 3042d02649dae3b389b4f8cc4dd5eb5ba3706ca0 / 172763770d14007d7cb84ff6aa282c4524574c5e
- Commands and results: Official core/CLI/ESLint and Material/CDK migrations
	completed. Final clean install, production build, lint, 11 unit tests, and
	8 desktop/mobile Playwright tests with CI settings pass.
- Blockers and decisions: User committed phase_15 and authorized phase_16.
	Docker/Nginx and actual Jenkins checks remain deferred, not passed.
- Optional work completed or deferred: Lifecycle cleanup and signals adoption
	evaluated and deferred; no architecture, builder, or visual redesign performed.

## Migration Notes

- Ran `ng update @angular/core@16.2.12 @angular/cli@16.2.16
	@angular-eslint/schematics@16.3.1 --allow-dirty`, then `ng update
	@angular/material@16.2.14 @angular/cdk@16.2.14 --allow-dirty` via the local CLI.
- No force flags, legacy peer bypasses, or automatic commits. Starting tree was
	clean; dirty permission covered only current phase work.
- Zone.js migrated from 0.11.8 to 0.13.3. Node/npm and TypeScript already satisfy
	Angular 16 compatibility; Jenkins retains the pinned runtime from `.nvmrc`.
- Removed both duplicated scaffold Protractor suites, page objects, configs,
	obsolete e2e tsconfig/project, and the dead ESLint e2e tsconfig reference.
	Their assertions expected old scaffold welcome text; real homepage/navigation
	coverage lives in the existing Playwright suite.
- Removed direct Protractor, JasmineWD types, Jasmine spec reporter, and ts-node.
	`npm run e2e` invokes Playwright; `npm run smoke` remains equivalent. Jenkins
	uses `CI=true npm run e2e` with installed Chrome/CHROME_BIN, not WebDriver.
- Added a held-response fixture test to assert overlay/spinner visibility while
	pending, then release the response and verify the homepage recovers. No sleeps
	or live backend dependencies were introduced.

## Temporary Install Policy

Angular 16's builder still declares an optional Protractor peer. npm retained it
after removing the direct dependency. `.npmrc` now uses `omit=peer` to avoid
installing peer-only packages; peer resolution and compatibility checks still run.
This is not `legacy-peer-deps`. Required root tooling is explicitly declared.
Revisit this policy when upgrading the builder in phase_17.

The lockfile can still describe optional Protractor peers and their metadata;
that does not mean they are installed or executed. Clean-install assertions verify
no installed Protractor, JasmineWD types, or stale ngcc cache. The existing lockfile
was updated, not discarded.

## Validation Results

| Check | Result |
| --- | --- |
| `npm ci --no-audit` | Pass; Protractor/JasmineWD/ngcc cache absent |
| `npm run build` | Pass; initial bundle 745.92 kB, estimated transfer 146.34 kB |
| `npm run lint` | Pass |
| `npm test` | Pass; 11 ChromeHeadless tests with coverage |
| `CI=true npm run e2e` | Pass after clean install; 8 desktop/mobile cases |
| Locked Node engine compatibility | Pass |
| View Engine audit | No root metadata or ngcc-processed markers in direct runtime dependencies |
| Actual Jenkins and Docker/Nginx | Deferred by user; not verified |

The production build succeeds without ngcc, providing executable validation of
the app's Ivy compatibility. Desktop homepage and mobile sidenav screenshots were
inspected; existing presentation and keyboard/navigation behavior are retained.
The initial bundle decreased from phase_15's about 800.70 kB to 745.92 kB with
unchanged budgets. New loading cases passed on Angular 15 before the upgrade too.

`npm audit --json` with repository install settings: 85 findings (8 low,
46 moderate, 28 high, 3 critical), versus 88 in phase_15. Counts reflect the
resolved graph/install policy and are not evidence of a security-cleared release.
No forced audit updates were applied.

This is an unsupported Angular/Node intermediate version. Revisit temporary Node
compatibility overrides and the old Playwright driver when Node is upgraded.
The unused environment.prod.ts development warning and missing-map fixture's
literal `null` remain existing behavior. Fixture tests do not validate live API,
external media, Nginx routing, or actual Jenkins provisioning/execution.