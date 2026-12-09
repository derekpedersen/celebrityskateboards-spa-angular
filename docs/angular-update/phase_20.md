# phase_20: Angular 19 -> 20

Status: Complete

## Goal

Reach Angular 20 and align browser support and deprecated API usage with its requirements.

## Prerequisites

- [x] Complete [phase_19](phase_19.md) and record its verified checkpoint.
- [x] Review Angular 20 compatibility and migration requirements.
- [x] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.

## Required Work

- [x] Run Angular core/CLI migrations to the latest Angular 20 patch.
- [x] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [x] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [x] Review Browserslist against Angular's published baseline; retain pending audience requirements.
- [x] Audit polyfills and remove unused direct dependency; retain Zone.js.
- [x] Inventory deprecated APIs and fix encountered removals; track future migration work.
- [x] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [ ] Complete deferred built-in control flow work if the migration is suitable.
- [ ] Adopt stable signals APIs where they simplify existing local state.

## Exit Gates

- [x] Pass local [shared exit gates](README.md#shared-exit-gates); external checks remain deferred.
- [x] Record Angular's browser baseline and Chrome desktop/mobile test coverage.
- [ ] Verify Safari and Firefox on representative devices; not available in this local run.
- [x] Record the validated working tree and update the index status.
- [x] Record the user's Angular 20 commit as the final checkpoint.

## User Commit Handoff

- [x] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [x] After the user confirms the commit, record it and mark this phase Complete.
- [x] Wait for explicit user authorization before starting the next phase.

User commit: b43e2bf0a5c59de5bf5b55f15447f683163b7079 (`phase20`).

## Execution Log

- Toolchain and exact package versions: Node 20.20.2 / npm 10.8.2;
	Angular/compiler 20.3.36, CLI/build 20.3.43, Material/CDK 20.2.14,
	Angular ESLint 20.7.0, TypeScript 5.8.3, Zone.js 0.15.1,
	RxJS 7.8.2, TypeScript-ESLint 8.75.0, ESLint 9.39.5, Playwright 1.58.2.
- Starting commit / verified checkpoint: e26c8e1509c0780501cbebe9081f3508465b57f3 / b43e2bf0a5c59de5bf5b55f15447f683163b7079
- Commands and results: Official core/CLI/ESLint and Material/CDK migrations
	completed. Normal clean install, dependency check, build, lint, 11 unit tests,
	8 Chrome desktop/mobile browser tests, and an NgModule/SCSS generation dry run pass.
- Blockers and decisions: User committed phase_19 and authorized phase_20.
	Docker/Nginx and actual Jenkins checks remain deferred, not passed.
- Optional work completed or deferred: Built-in control flow, signals, inject(),
	standalone conversion, and zoneless operation remain separate modernization.

## Migration Notes

- Ran `ng update @angular/core@20.3.36 @angular/cli@20.3.43
	@angular-eslint/schematics@20.7.0 --allow-dirty`, then `ng update
	@angular/material@20.2.14 @angular/cdk@20.2.14 --allow-dirty` via the local CLI.
- CLI migrated TypeScript module resolution to `bundler` and generation defaults.
	NgModule/SCSS generation was verified by a dry run on Angular 20.
- Angular ESLint 20 introduced `prefer-inject`; disabled that preference while
	retaining supported constructor injection. A later focused migration can revisit it.
- Intermediate unit tests failed because Material/CDK 19 imported the removed
	Angular `afterRender` API. Aligning Material/CDK to 20 resolved the failure.
- Removed the direct `core-js` dependency after auditing app imports. There are
	no active core-js, classlist or web-animations polyfill imports in app source;
	transitive packages may still depend on core-js. Kept `zone.js` and
	`zone.js/testing` because current app bootstrap and tests depend on them.
- Angular 20's [browser support](https://angular.dev/reference/versions#browser-support)
	uses the widely available Baseline of 2025-04-30. The existing `src/browserslist`
	query was preserved; `BROWSERSLIST_CONFIG=src/browserslist npx browserslist`
	resolves a broader list including older versions. That list is not a guarantee
	of Angular support or an agreed audience policy. Confirm product/browser needs
	before narrowing or promising support.
- Browser automation used installed Chrome on desktop and a mobile viewport;
	this does not verify Firefox, Safari, physical mobile devices, or all baseline browsers.
- Deprecated APIs retained: `platformBrowserDynamic`/dynamic test bootstrap,
	`BrowserAnimationsModule` and `@angular/animations`, plus
	`withInterceptorsFromDi`. Inventory and migrate before their removal, with
	targeted bootstrap, Material animation, interceptor and browser tests. No
	deadline is assumed here. The app does not use `Router.getCurrentNavigation`.
- TypeScript 6 editor diagnostics for the root config do not reflect the pinned
	TypeScript 5.8 compiler; select the workspace version. Build and tests pass.

## Validation Results

| Check | Result |
| --- | --- |
| `npm ci --no-audit`, `npm ls --depth=0` | Pass; aligned dependencies |
| `npm run build` | Pass; 795.27 kB initial, 159.13 kB estimated transfer |
| `npm run lint` | Pass |
| `npm test` | Pass; 11 ChromeHeadless tests |
| `CI=true npm run e2e` | Pass; 8 Chrome desktop/mobile cases |
| Component generation dry run | SCSS and AppModule registration; no files created |
| Locked Node engines / browser artifact | Pass |
| Actual Docker/Nginx and Jenkins execution | Deferred by user; not verified |

Initial bundle increased from phase_19's 782.76 kB to 795.27 kB; existing
budgets remain unchanged. `npm audit --json` reports 25 findings (20 moderate,
4 high, 1 critical), versus 54 in phase_19. Angular 20 and Node 20 are unsupported
intermediate versions; this is not a security-cleared production release.

Live API/media, Safari/Firefox, physical devices, Nginx routing, and actual Jenkins
execution remain unverified. No Git commit or phase_21 work was performed.