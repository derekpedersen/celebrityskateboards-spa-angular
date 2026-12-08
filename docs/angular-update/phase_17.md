# phase_17: Angular 16 -> 17

Status: Awaiting User Commit

Application changes are already in the existing `phase17` commit
`5dd17c992fa1553decbbd440ac5da971d4636b0b`. Only these final tracker updates
remain uncommitted. The assistant did not create that commit and has not started
phase_18; user confirmation/continuation authorization is still required.

## Goal

Reach Angular 17 without legacy Material or Protractor blockers.

## Prerequisites

- [x] Complete [phase_16](phase_16.md) and record its verified checkpoint.
- [x] Confirm all legacy Material migration work is complete before updating Material.
- [x] Confirm Protractor removal and the phase_16 replacement browser baseline.
- [x] Review the 16 -> 17 update guide.
- [x] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [x] Run Angular core/CLI migrations to the latest Angular 17 patch.
- [x] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [x] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [x] Keep the current builder unless a required migration demands a change.
- [x] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Deferred: migrate templates to built-in control flow in a separate checkpoint.
- [ ] Not applicable until control-flow migration: verify loop tracking behavior.
- [x] Evaluate signals: loading/local UI state remain candidates, but preserve
	current RxJS behavior in this framework/toolchain upgrade.

## Exit Gates

- [x] Pass local [shared exit gates](README.md#shared-exit-gates); external checks remain deferred.
- [x] Confirm no legacy Material imports or migration TODOs remain.
- [x] Record the validated Angular 17 working tree and update the index status.
- [ ] Record the user's Angular 17 commit as the final phase checkpoint.

## User Commit Handoff

- [x] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [ ] After the user confirms the commit, record it and mark this phase Complete.
- [ ] Wait for explicit user authorization before starting the next phase.

User commit: 5dd17c992fa1553decbbd440ac5da971d4636b0b (`phase17` application changes);
final tracker update commit pending.

## Execution Log

- Toolchain and exact package versions: Node 20.20.2 / npm 10.8.2;
	Angular/compiler 17.3.12, CLI/build 17.3.17, Material/CDK 17.3.10,
	Angular ESLint 17.5.3, TypeScript 5.4.5, Zone.js 0.14.10,
	Node typings 20.11.30, Playwright 1.58.2, RxJS 7.8.2.
- Starting commit / verified checkpoint: 172763770d14007d7cb84ff6aa282c4524574c5e / 5dd17c992fa1553decbbd440ac5da971d4636b0b
- Commands and results: Public Zone.js runtime/testing entry points passed
	all 11 unit tests on the Angular 16 baseline. Node 20.20.2 installed and npm
	10.8.2 verified. Official Angular 17 core/CLI/ESLint and Material/CDK migrations
	completed. Final normal clean install, top-level dependency check, production
	build, lint, 11 unit tests, and 8 desktop/mobile CI-mode browser tests pass.
- Blockers and decisions: User committed phase_16 and authorized phase_17.
	Docker/Nginx and actual Jenkins checks remain deferred, not passed.
- Optional work completed or deferred: Control flow, signals adoption, standalone,
	and application-builder conversion remain outside this phase.

## Migration Decisions

- Angular 17 requires Node 18/20 and TypeScript 5.2 or newer. Node 20.20.2 and
	npm 10.8.2 are pinned in `.nvmrc` and the manifest; Jenkins reads these pins,
	so local and CI runtime selection remain aligned without a separate CI version.
- Node 20 and Angular 17 are unsupported intermediate migration environments,
	not the final deployment destination.
- Replaced removed `zone.js/dist/zone` and `zone.js/dist/zone-testing` imports
	with public `zone.js` and `zone.js/testing` entry points before upgrading.
- Removed temporary Node 16 dependency overrides; recheck all locked engines
	under Node 20 before handoff. Updated Node typings to match the runtime family.
- Updated Playwright from the Node 16-constrained 1.40.1 to 1.58.2, keeping the
	existing installed-Chrome fixtures and public e2e commands. Browser validation
	of the updated driver is required before handoff.
- Retain `.npmrc` peer omission: Angular 17's build package still declares an
	unused optional Protractor peer. Compatibility checks still run; verify no
	installed Protractor after the final clean install.
- Keep `@angular-devkit/build-angular:browser` and the current output path;
	phase_18 owns the separate application-builder migration.
- Reviewed Angular 17 redirect changes: the root wildcard redirect has no
	absolute redirect chain. Validate actual route behavior with browser checks.
- The official Angular ESLint migration invokes `npm install --ignore-scripts
	--force` internally. This was observed in npm's migration log, not requested
	as a conflict workaround. A subsequent normal `npm ci --no-audit` and
	`npm ls --depth=0` passed independently, without force or legacy-peer flags.
	The updater's repeated package installs were slow; it completed all schematics
	before the attempted stop took effect. No remaining migration had to be resumed.

## Migration Results

- Official core/CLI/ESLint update: `ng update @angular/core@17.3.12
	@angular/cli@17.3.17 @angular-eslint/schematics@17.5.3 --allow-dirty`.
- Material/CDK update: `ng update @angular/material@17.3.10
	@angular/cdk@17.3.10 --allow-dirty`. Audit was disabled only for this install;
	the security audit ran separately after verification.
- CLI migrated serve/extract-i18n references from `browserTarget` to `buildTarget`.
	Kept the browser builder, output path, production flags, and bundle budgets.
- Core migration checked reserved control-flow characters, TransferState imports,
	obsolete compiler options, and invalid two-way bindings; no app edits needed.
- Material/CDK migration completed without app changes; no legacy Material imports
	or unresolved MDC migration TODOs remain.
- Jenkins continues loading `.nvmrc` and verifying manifest engines, now selecting
	Node 20.20.2 / npm 10.8.2. Actual agent execution remains deferred.
- No Git commit or phase_18 implementation was performed.

## Validation Results

| Check | Result |
| --- | --- |
| `npm ci --no-audit` | Pass without force or legacy peer bypass |
| `npm ls --depth=0` | Pass; aligned installed packages, no invalid root peers |
| `npm run build` | Pass; initial bundle 769.76 kB, estimated transfer 149.95 kB |
| `npm run lint` | Pass |
| `npm test` | Pass; 11 ChromeHeadless unit tests with coverage |
| `CI=true npm run e2e` | Pass after clean install; 8 desktop/mobile checks |
| Runtime pins / locked Node engines | Pass |
| Installed Protractor / temporary Node 16 overrides | Absent |
| Actual Jenkins and Docker/Nginx | Deferred by user; not verified |

The browser checks cover navigation through state/city/park pages, route reloads,
pending/empty/failed API responses, shell sizing, keyboard sidenav behavior, and
homepage typography. The updated Playwright driver uses installed Chrome; no
browser download or WebDriver is needed. Control-flow and signals work remains
optional and deferred, so there is no loop-tracking behavior change in this phase.

The initial bundle increased from phase_16's 745.92 kB to 769.76 kB. The existing
2 MB warning / 5 MB error budgets were not increased.

Final audit: 80 findings (5 low, 51 moderate, 21 high, 3 critical), versus 85 in
phase_16. This remains an unsupported Angular/Node intermediate version, not a
security-cleared production release. No forced audit fixes were applied.

Known limitations remain: unused environment.prod.ts development warning,
missing-map fixture's literal `null`, and fixture tests that do not verify live
API/media or actual Nginx/Jenkins execution. External gates must pass before
production deployment. The commented zone-error example is unused and unchanged.