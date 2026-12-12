# phase_18: Angular 17 -> 18

Status: Complete

## Goal

Reach Angular 18, then modernize the build system in a separately validated checkpoint.

## Prerequisites

- [x] Complete [phase_17](phase_17.md) and record its verified checkpoint.
- [x] Review the 17 -> 18 update guide and application builder migration guide.
- [x] Record compatible Node/npm, TypeScript, RxJS, Zone.js, and tooling versions.
- [x] Record baseline bundle size/output path and Nginx history-fallback configuration.

## Required Work

- [x] Run Angular core/CLI migrations to the latest Angular 18 patch.
- [x] Update Material/CDK and compatible Angular ESLint packages using their migrations.
- [x] Resolve compiler, template, dependency, and CLI configuration incompatibilities.
- [x] Validate the framework upgrade before accepting the application builder migration.
- [x] Run the application builder migration in a separate checkpoint.
- [x] Adapt build flags, Sass import resolution, polyfills, and configuration as required.
- [x] Align Docker COPY paths with the actual browser output directory.
- [x] Verify browser artifacts and unchanged Nginx fallback configuration statically.
- [ ] Verify actual Nginx-served index/assets and route reloads; deferred external gate.
- [x] Update the lockfile and local/CI toolchain together.

## Optional Modernization

- [x] Review measured bundle sizes; retain current budgets without raising them.

## Exit Gates

- [x] Pass local [shared exit gates](README.md#shared-exit-gates) after both checkpoints.
- [ ] Confirm container serving and direct route reloads where Docker is available; deferred.
- [x] Record before/after bundle sizes and explain meaningful changes.
- [x] Record the validated Angular 18 working tree and update the index status.
- [x] Record the user's Angular 18 commit as the final checkpoint.

## User Commit Handoff

- [x] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [x] After the user confirms the commit, record it and mark this phase Complete.
- [x] Wait for explicit user authorization before starting the next phase.

User commit: e9208ba882a3a26ef777eea8b80866799d553f40 (`phase 18`).

## Execution Log

- Toolchain and exact package versions: Node 20.20.2 / npm 10.8.2;
	Angular/compiler/Material/CDK 18.2.14, CLI/build 18.2.21, Angular ESLint 18.4.3,
	TypeScript 5.4.5, Zone.js 0.14.10, RxJS 7.8.2, Playwright 1.58.2.
- Starting commit / framework checkpoint / builder checkpoint:
	99f2b6e7bf3b610980490a214fbddfe52fb07941 / validated working tree with browser
	builder (build hash d13e358e0c0a9703) / application-builder working tree,
	final clean-install verification passed. No intermediate Git commits created.
- Commands and results: Framework checkpoint passed build, lint, 11 unit tests,
  and 8 CI-mode browser tests. Named application-builder migration completed;
  production build passes. Docker source directory, index, all 5 local index
  resources, and Nginx fallback configuration pass static artifact checks.
	Final normal clean install, aligned top-level dependencies, production build,
	lint, 11 unit tests, and 8 CI-mode browser tests pass on the application builder.
- Blockers and decisions: User amended phase_17 and authorized phase_18.
	Actual Jenkins and Docker/Nginx execution remain deferred, not passed.
	Validate framework changes before the separate application-builder migration.
- Optional work completed or deferred: Bundle budgets retained; no unrelated
	redesign, standalone, control-flow, signals, SSR, or deployment changes.

## Confirmed Migration Changes

- Removed redundant `--build-optimizer --aot` CLI flags before upgrading; baseline
	production output stayed unchanged because settings were already in angular.json.
- Official core/CLI/ESLint upgrade left the application-builder migration optional.
	Ran and verified the framework upgrade first, then migrated Material/CDK.
- Replaced removed `async` test wrappers with `waitForAsync` in existing specs.
- Core HTTP migration added `provideHttpClient(withInterceptorsFromDi())` but
	left a stale HttpClientModule export; removed that invalid export.
- Explicitly added TypeScript-ESLint 7.18.0 types/utils peers required by Angular
	ESLint 18, preserving the peer-omission install policy without hiding conflicts.
- Material migrated the existing palettes/theme to its M2 Sass APIs; no M3 redesign.
- Builder migration command: `NG_DISABLE_VERSION_CHECK=1 ng update @angular/cli
	--name use-application-builder --migrate-only --allow-dirty` through the local CLI.
	A versioned migrate-only specifier was rejected; the unversioned command tried
	the latest CLI. The scoped version-check environment setting ensured that the
	installed Angular 18 CLI ran the named migration, without skipping majors.
- New builder: `@angular-devkit/build-angular:application`. Entry point renamed
	from main to browser, polyfills made an array, obsolete optimization/chunk
	options removed, and tsconfig updated by the schematic.
- Browser output now lives under `dist/celebrityskateboards-spa-angular/browser`.
	Updated Docker COPY accordingly. Nginx history fallback remains unchanged.
- Verified `npm start` on the application builder and removed its ignored,
	unsupported `--disable-host-check` flag. Preserved existing host binding/API proxy.

## Bundle Measurements

| Checkpoint | Initial Raw | Estimated Transfer |
| --- | --- | --- |
| Angular 17 baseline | 769.76 kB | 149.95 kB |
| Angular 18 with browser builder | 771.21 kB | 154.42 kB |
| Angular 18 application builder | 772.24 kB | 154.51 kB |

The builder change removes the separate runtime chunk and uses ESM/esbuild
output. The small size increase stays below existing budgets; no budget was raised.
Do not compare build times as a benchmark: cache/toolchain conditions differ.

Actual Docker image execution, Nginx-served assets/route reloads, and Jenkins
execution remain deferred external checks, not passed. Static artifact checks and
development-server browser tests do not prove container behavior.

## Final Local Results

| Check | Result |
| --- | --- |
| `npm ci --no-audit` | Pass without force or legacy-peer bypass |
| `npm ls --depth=0` | Pass; aligned installed packages |
| `npm run build` | Pass; application builder, 772.24 kB initial bundle |
| `npm run lint` | Pass |
| `npm test` | Pass; 11 ChromeHeadless tests with coverage |
| `CI=true npm run e2e` | Pass; 8 desktop/mobile checks after clean install |
| Browser artifact/Docker path contract | Pass; index and 5 local index resources exist |
| Node pins and all locked Node engine ranges | Pass |
| Installed Protractor | Absent |
| Actual Docker/Nginx and Jenkins execution | Deferred; Docker executable unavailable locally |

Final `npm audit --json`: 77 findings (7 low, 46 moderate, 21 high, 3 critical),
versus 80 in phase_17. This is an unsupported Angular/Node intermediate version,
not a security-cleared release. No forced audit fixes were applied.

The browser suite passed on both builders before and after the separate migration,
including navigation, nested-route reloads, pending/empty/failed API responses,
keyboard sidenav behavior, layout sizing, and homepage typography. Tests still
use API fixtures and installed Chrome, not live backend/media integration.

The new development server reports that prebundling is unused when CI caching is
disabled; this is not a failed build or test. The existing missing-map fixture's
literal `null` remains outside this upgrade's scope. One editor spec file showed
Jasmine-global diagnostics, but the actual Angular test compiler and suite pass.

No SSR, standalone, signals, control-flow, app redesign, Git commit, or phase_19
implementation was performed. User review/commit and explicit continuation are
required before the next phase.