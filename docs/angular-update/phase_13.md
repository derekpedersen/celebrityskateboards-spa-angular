# phase_13: Angular 13 Baseline

Status: Blocked

Local implementation and checks are ready for user review/commit. Docker/Nginx
and actual Jenkins execution remain unverified; do not mark Complete or start
phase_14 until these gates pass or the user explicitly changes the requirements.

## Goal

Establish a reproducible, tested Angular 13 baseline before changing majors.

## Prerequisites

- [x] Record the starting commit and preserve unrelated work.
- [x] Inspect actual installed/locked versions against package declarations.
- [x] Capture current install, build, lint, and test failures before fixing them.

## Required Work

- [x] Select and record a Node/npm environment supported by the chosen Angular 13 release.
- [x] Align Angular core, CLI, Material/CDK, and build tooling on Angular 13.
- [x] Align TypeScript, RxJS, Zone.js, Angular ESLint, and test dependencies with their peers.
- [x] Replace Node Sass with Dart Sass; verify existing Material theme compilation.
- [x] Audit RxJS imports; remove `rxjs-compat` only after migrating any consumers.
- [x] Audit and remove unused Codelyzer/TSLint and obsolete direct tooling dependencies.
- [x] Verify the existing ESLint configuration and repair meaningful baseline test failures.
- [x] Verify and update the existing lockfile; establish a passing `npm ci`.
- [x] Pin the local and Jenkins toolchain; replace CI `npm install` with `npm ci`.
- [x] Restore CI unit tests and add lint checks with headless browser support.
- [x] Establish browser smoke coverage for the app's real navigation and API states.
- [x] Document baseline commands and known issues without treating failures as passes.

## Optional Modernization

- [x] Consider introducing Playwright now rather than waiting until phase_16.

## Exit Gates

- [ ] Pass and record every [shared exit gate](README.md#shared-exit-gates).
- [x] Confirm baseline issues affecting local upgrade validation are resolved.
- [ ] Record the verified Angular 13 checkpoint and update the index status.

## User Commit Handoff

- [ ] Set status to Awaiting User Commit and summarize changes, checks, and blockers.
- [x] Stop for the user to review and make the Git commit; do not commit for them.
- [ ] After the user confirms the commit, record it and mark this phase Complete.
- [ ] Wait for explicit user authorization before starting the next phase.

User commit: Pending

## Execution Log

- Toolchain and exact package versions: Target Node 16.20.2 / npm 8.19.4;
	Angular/compiler 13.4.0, CLI/build 13.3.11, Material/CDK 13.3.9,
	TypeScript 4.6.4, Zone.js 0.11.8, Angular ESLint 13.5.0, Sass 1.49.9,
	Playwright 1.40.1 using installed Google Chrome.
- Starting commit / verified checkpoint: 54f14ab4a32c5f4937788b1441a04a20cd897e63 / Pending
- Commands and results: Initial `npm ls` fails because installed Angular 16 and
	TypeScript 5 do not match the manifest. Build fails at Material Sass import.
	Lint passes with unsupported TypeScript warnings. Tests fail at Sass compilation
	and missing Karma coverage reporter registration before executing assertions.
- Blockers and decisions: Initial shell used Node 26.13.1 / npm 11.20.0.
	Explicitly source nvm with `--no-use` and select Node 16 for every new terminal.
	npm's stale locked peers required a lockfile graph update; no force or legacy
	peer flags were used. Existing version-2 lockfile retained and updated.
- Optional work completed or deferred: Playwright added now for deterministic
	browser gates; Protractor remains until phase_16. Upgrade Playwright when Node
	compatibility permits. No app redesign or architecture migration performed.

## Final Local Results

Verified on 2026-12-07 under Node 16.20.2 / npm 8.19.4:

| Check | Result |
| --- | --- |
| `npm ci --no-audit` | Pass; no incompatible locked Node engine ranges |
| `npm run build` | Pass; initial bundle 802.71 kB, estimated transfer 154.09 kB |
| `npm run lint` | Pass |
| `npm test` | Pass; 11 tests in ChromeHeadless with coverage |
| `npm run smoke` | Pass; 6 desktop/mobile checks with mocked API responses |
| Docker image and Nginx route reload | Blocked; Docker executable is not installed |
| Actual Jenkins pipeline execution | Unverified; requires access to configured agent |

## Remaining Gates And Known Issues

- [ ] Provision/verify Jenkins agent Bash, nvm, Node/npm downloads, and Chrome.
- [ ] Run the updated Jenkins install/build/lint/unit/smoke stages on that agent.
- [ ] Run `npm run docker:build` where Docker is available and serve the image.
- [ ] Verify index/assets and nested route reloads against Nginx, not only ng serve.
- [ ] Record the user's commit and final verified checkpoint after external gates pass.

Final `npm audit --json`: 97 findings (6 low, 55 moderate, 31 high, 5 critical).
This is an unsupported temporary baseline, not a security-cleared release.
Review fixes as later phases update the legacy toolchain; no forced audit fix used.

Temporary Node compatibility overrides: `@yarnpkg/parsers@3.0.0-rc.18`,
`encoding@0.1.13`, and `node-releases@2.0.27`. Revisit these when Node is upgraded.
The node-releases override intentionally holds browser metadata to a Node
16-compatible version instead of its parent's newer range; re-evaluate browser
targets in later phases. Final build/tests pass with this graph.

Development-server compilation still warns that environment.prod.ts is included
but unused. The smoke suite does not validate live backend data, external image/map
providers, or user-visible error messaging. Missing map data in the park fixture
currently renders literal `null`; recorded as existing behavior, not redesigned.