# phase_19: Angular 18 -> 19

Status: Complete

## Goal

Reach Angular 19 while preserving the current NgModule application behavior.

## Prerequisites

- [x] Complete [phase_18](phase_18.md) and record its verified checkpoint.
- [x] Review the 18 -> 19 update guide, including standalone-default changes.
- [x] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [x] Run Angular core/CLI migrations to the latest Angular 19 patch.
- [x] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [x] Verify migrations preserve NgModule declarations with explicit non-standalone metadata.
- [x] Verify component generation defaults match the chosen architecture.
- [x] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [x] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Convert to standalone using supported migrations in a separate checkpoint.
- [ ] Verify bootstrap, shared imports and provider scope after conversion.
- [ ] Enable stricter TypeScript/template checking incrementally with focused tests.

## Exit Gates

- [x] Pass local [shared exit gates](README.md#shared-exit-gates); external checks remain deferred.
- [x] Verify route/provider behavior with browser tests; feature modules are eager-loaded.
- [x] Record the validated working tree and update the index status.
- [x] Record the user's Angular 19 commit as the final checkpoint.

## User Commit Handoff

- [x] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [x] After the user confirms the commit, record it and mark this phase Complete.
- [x] Wait for explicit user authorization before starting the next phase.

User commit: e26c8e1509c0780501cbebe9081f3508465b57f3 (`phase19`).

## Execution Log

- Toolchain and exact package versions: Node 20.20.2 / npm 10.8.2;
	Angular/compiler 19.2.25, CLI/build 19.2.27, Material/CDK 19.2.19,
	Angular ESLint 19.8.1, TypeScript 5.8.3, Zone.js 0.15.1,
	RxJS 7.8.2, Playwright 1.58.2, Node typings 20.11.30,
	TypeScript-ESLint 8.75.0, ESLint 8.57.1.
- Starting commit / verified checkpoint: e9208ba882a3a26ef777eea8b80866799d553f40 / e26c8e1509c0780501cbebe9081f3508465b57f3
- Commands and results: SCSS/non-standalone generation passed a dry run on
	Angular 18. Official framework/CLI/ESLint migrations passed, followed by
	11 unit tests. Material/CDK migrated the theme, followed by 8 browser tests.
	Final normal clean install, dependency check, build, lint, 11 unit tests,
	8 browser tests, and Angular 19 component-generation dry run pass.
- Blockers and decisions: User committed phase_18 and authorized phase_19.
	Preserve NgModule architecture and the application builder. Actual Docker/Nginx
	and Jenkins execution remain deferred, not passed.
- Optional work completed or deferred: Standalone conversion and stricter
	TypeScript/template checking deferred; preserve current architecture and behavior.

## Migration Notes

- Ran `ng update @angular/core@19.2.25 @angular/cli@19.2.27
	@angular-eslint/schematics@19.8.1 --allow-dirty`, then `ng update
	@angular/material@19.2.19 @angular/cdk@19.2.19 --allow-dirty` via the local CLI.
- Core migration added `standalone: false` to all seven app components and the
	safeHtml pipe, preserving NgModule declarations rather than rewriting bootstrap.
- Component-generation settings explicitly use standalone=false and style=scss,
	replacing the unsupported styleext setting. Dry runs do not create probe files.
- Feature modules are eager-loaded through AppModule. There are no loadChildren
	or loadComponent routes; validate their actual route/provider behavior with the
	existing desktop/mobile browser suite, not invented lazy-route requirements.
- Keep the application builder, browser output/Docker path, and bundle budgets.
	No standalone, signals, control-flow, zoneless, SSR, or visual redesign here.
- Node/npm pins already meet Angular 19 requirements; Jenkins reads those pins.
	Actual agent and Docker/Nginx execution remain deferred external checks.
- Angular ESLint 19's standalone preference conflicted with this phase's NgModule
  policy. Disabled only `@angular-eslint/prefer-standalone`. Updated the
  TypeScript-ESLint packages to 8.75.0 for TypeScript 5.8 compatibility.

## Validation Results

| Check | Result |
| --- | --- |
| `npm ci --no-audit` and `npm ls --depth=0` | Pass; aligned dependencies |
| `npm run build` | Pass; initial bundle 782.76 kB, estimated transfer 156.72 kB |
| `npm run lint` | Pass without unsupported TypeScript warning |
| `npm test` | Pass; 11 ChromeHeadless tests |
| `CI=true npm run e2e` | Pass; 8 desktop/mobile checks |
| Component generation dry run | SCSS component and AppModule registration; no files created |
| Locked Node engines and browser artifact | Pass |
| Actual Docker/Nginx and Jenkins execution | Deferred by user; not verified |

The initial bundle increased from phase_18's 772.24 kB to 782.76 kB; existing
budgets remain unchanged. `npm audit --json` reports 54 findings (3 low,
31 moderate, 17 high, 3 critical), versus 77 in phase_18. This remains an
unsupported migration baseline, not a security-cleared production release.

Browser tests use API fixtures; live API/media, Nginx routing, and actual Jenkins
execution remain unverified. No Git commit or phase_20 work was performed.