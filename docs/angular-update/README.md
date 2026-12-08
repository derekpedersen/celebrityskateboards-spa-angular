# Angular Update Tracker

Upgrade one major at a time. A phase number identifies its destination Angular
major; `phase_15` upgrades Angular 14 to Angular 15. `phase_13` establishes the
baseline. The planned destination is Angular 22; confirm support before execution.

## Progress

| Phase | Transition | Status | Tracking |
| --- | --- | --- | --- |
| phase_13 | Angular 13 baseline | Complete | [Checklist](phase_13.md) |
| phase_14 | 13 -> 14 | Complete | [Checklist](phase_14.md) |
| phase_15 | 14 -> 15 | Complete | [Checklist](phase_15.md) |
| phase_16 | 15 -> 16 | Complete | [Checklist](phase_16.md) |
| phase_17 | 16 -> 17 | Complete | [Checklist](phase_17.md) |
| phase_18 | 17 -> 18 | Awaiting User Commit | [Checklist](phase_18.md) |
| phase_19 | 18 -> 19 | Not Started | [Checklist](phase_19.md) |
| phase_20 | 19 -> 20 | Not Started | [Checklist](phase_20.md) |
| phase_21 | 20 -> 21 | Not Started | [Checklist](phase_21.md) |
| phase_22 | 21 -> 22 | Not Started | [Checklist](phase_22.md) |

## Working Rules

- Use statuses: Not Started, In Progress, Blocked, Awaiting User Commit, Complete.
- Update this table and the phase's status together.
- Complete the previous phase's required work and exit gates before proceeding.
- On 2026-12-07 the user authorized continuing local upgrade phases after the
	phase_13 commit. Docker/Nginx and actual Jenkins checks are deferred until a
	suitable environment is available; they remain required before deployment and
	must never be reported as passed based on local development-server checks.
- At the end of every phase, set its status to Awaiting User Commit, summarize
	changes and validation results, and stop so the user can review and commit.
- The user performs all Git commits; the assistant must not commit on their behalf.
- Do not begin the next phase until the user confirms the commit and explicitly
	authorizes continuing. Record that commit as the next phase's starting checkpoint.
- Mark the phase Complete only after the user confirms their commit.
- Record an exact known-good commit before each upgrade. Do not discard unrelated work.
- Target the latest patch within each destination major, not the initial `.0` release.
- Verify Node, npm, TypeScript, RxJS, Zone.js, and package peer compatibility per phase.
- Use the matching Angular CLI and official migration schematics, not only version edits.
- Keep Angular core/CLI and Material/CDK on matching majors; verify Angular ESLint peers.
- Do not use `--force` or `--legacy-peer-deps` to conceal unresolved conflicts.
- Preserve and update the existing lockfile; validate reproducibility with `npm ci`.
- Keep required upgrades and optional modernization in separate checkpoints.
- Optional items may be deferred with a reason; they do not block phase completion.
- Older Angular/Node environments are temporary migration tools, not deployment targets.
- Do not deploy unsupported intermediate versions to production.

## Shared Exit Gates

Apply these gates in every phase and record actual results in its execution log.

- Clean install: `npm ci` under the phase's recorded Node/npm versions.
- Production build: `npm run build`.
- Lint: `npm run lint`.
- Unit tests: `npm test` with ChromeHeadless available.
- Browser smoke tests: homepage, states, cities, skatepark details, and sidenav.
- API states: loading, successful responses, empty results, and failures.
- Responsive checks: desktop and mobile, including Material theme and layout.
- Deployment checks: direct route reloads and Nginx history fallback.
- Container check: `npm run docker:build`, then serve and inspect the built image.
- CI checks: install, build, lint, tests, and appropriate browser/container gates.

Record the exact replacement commands when test runners or builders change.
As of phase_18, the Dockerfile expects
`dist/celebrityskateboards-spa-angular/browser`. Changing builders can change
that artifact location. A successful Docker build alone does not prove that the
application is being served correctly.

## References

- [Angular Update Guide](https://angular.dev/update-guide)
- [Version Compatibility](https://angular.dev/reference/versions)
- [Release Support](https://angular.dev/reference/releases)
- [Application Build Migration](https://angular.dev/tools/cli/build-system-migration)

Later-phase tasks are provisional until checked against the destination release's
guide. This plan does not establish that the current app builds or passes tests.