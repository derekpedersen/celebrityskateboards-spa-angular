# CelebritySkateboards.com

[![Build Status](https://jenkins.derekpedersen.com/buildStatus/icon?job=derekpedersen/celebrityskateboards-spa-angular/main&style=plastic&.png)](https://jenkins.derekpedersen.com/job/derekpedersen/job/celebrityskateboards-spa-angular/job/main/)
[![Coverage Status](https://coveralls.io/repos/github/derekpedersen/celebrityskateboards-spa-angular/badge.png?branch=main)](https://coveralls.io/github/derekpedersen/celebrityskateboards-spa-angular)

[CelebritySkateboards.com](https://celebrityskateboards.com) is a Single Page Application (SPA) written in [Angular](https://angular.io).

## Phase 22 Setup

The project uses Angular 22.3.2, Node 24.23.0, npm 11.21.3, and TypeScript
6.0.3. See the [Angular Update Tracker](docs/angular-update/README.md) for
the remaining deployment checks.

In VS Code, select the workspace TypeScript version when editing the project.

Install nvm, then run:

```bash
source "$HOME/.nvm/nvm.sh" --no-use
nvm install
nvm use
npm ci
```

Use the local CLI with `npm run ng -- <command>`, not a global latest CLI.
The app retains NgModule bootstrap and explicitly provides Zone-based change
detection. Generated components default to non-standalone SCSS components;
standalone and zoneless conversion are separate work.
Angular 22's published browser support uses the widely available Baseline of
2026-05-07. The existing Browserslist query can include older or additional
browsers; it does not guarantee Angular support for them. The automated
desktop/mobile suite currently tests Chrome only, not Safari or Firefox.
npm 11 warns about dependency install scripts not covered by an `allowScripts`
policy. Review them with `npm install-scripts ls`; unapproved scripts may be
skipped. Validate the install and build on each CI platform before approving
specific scripts. The former Protractor peer-omission workaround is no longer
needed with the Angular 22 builder.
Run `npm start` for http://localhost:4200/ with the configured API proxy.
The backend must be running for real data. The start command binds all interfaces;
use it only on a trusted local network. The application builder uses its normal
host checks; the unsupported `--disable-host-check` flag has been removed.

Validate with `npm run build`, `npm run lint`, `npm test`, and `npm run smoke`.
The application builder writes browser output to
`dist/celebrityskateboards-spa-angular/browser`; coverage is `coverage/`.
The Dockerfile copies that browser directory into Nginx's document root.
Tests require installed Google Chrome, with `CHROME_BIN` set if needed.
Smoke tests start a server on port 4201 and mock APIs for desktop/mobile checks;
that port must be free. No Playwright browser download or backend is needed.
Screenshots and failure traces go to ignored `test-results/`.

Jenkins agents require Bash, curl, `sha256sum`, tar/gzip, an installed Chrome or
`chrome-headless-shell`, and Docker. CI reuses Node/npm only when both match
the pinned versions; otherwise it downloads a verified Linux x64 or arm64 Node
archive into the job workspace. Update the reviewed checksums in
`.ci/ci-node.sh` and the setup test fixture when changing the Node pin.
CI honors `CHROME_BIN` or
detects Chrome and then `chrome-headless-shell`. Verify browser compatibility,
install-script policy, and the pipeline on the actual agent.
Jenkins limits Angular builds to one worker with `NG_BUILD_MAX_WORKERS=1` and
esbuild's Go execution parallelism with `GOMAXPROCS=1` to reduce concurrency.
The current agent's 768 MiB container limit caused an `OOMKilled` termination
even with one Angular worker. This limit covers Jenkins Java, Node, and their
child processes together; concurrency limits do not guarantee the build fits.
The Build stage also uses in-process AOT compilation (`NG_BUILD_PARALLEL_TS=0`)
and `NODE_OPTIONS='--max-old-space-size=224 --max-semi-space-size=2'` to reduce
V8 heap growth. Cold local production builds reported about 492 MiB peak RSS
with these settings versus 834 MiB with the previous concurrency-only settings,
with identical output bundle hashes. These macOS measurements do not include
the aggregate Linux container usage. Jenkins subsequently passed the production
build on the 768 MiB agent in about 95 seconds, followed by lint.
The V8 limits are not total-process memory caps and may need revisiting as the
application or toolchain grows. These heap settings apply only to Build.
Reducing old space to 192 MiB failed with a V8 heap-out-of-memory error locally;
do not lower the cap further without revalidating a cold production build.
The Test stage uses `npm test -- --builder-mode=application --source-map=false`
to avoid the default Webpack compilation path, with `NG_BUILD_PARALLEL_TS=0`
and `NODE_OPTIONS='--max-old-space-size=320 --max-semi-space-size=1'`.
Coverage stays enabled. A cold local run passed all 13 tests and generated fresh
LCOV/Cobertura reports for TypeScript sources at about 581 MiB maximum RSS after
removing unused Node ambient typings from the browser-test TypeScript program.
CI sets `KARMA_BUILD_MODE=application` so Karma does not load the unused Webpack
plugin; local Webpack tests retain that plugin. This plugin change alone did
not materially lower measured RSS. The Test stage prints its effective V8 heap
limit and available Linux cgroup memory counters before compilation; cgroup
peak counters cover the container lifetime, not just the Test stage.
The previous 384 MiB / 2 MiB settings passed locally but OOM-killed the Jenkins
agent during test compilation. The original 320 MiB / 1 MiB setup also
OOM-killed the agent before these configuration changes. A 288 MiB / 1 MiB
probe also passed locally, but
did not reduce measured RSS further and required a Chrome launch retry.
This does not measure combined Node, Chrome, and Jenkins container memory;
the Test stage still requires verification on the actual agent. The existing
builder package and local test defaults are unchanged; its deprecation warning
remains until the deferred builder-package migration.
If it still exceeds the limit, provision more memory
in the external Jenkins Kubernetes agent template and verify cluster capacity.
The `main` pipeline publishes and deploys; use an isolated environment and
operator approval for deployment verification.
Run `npm run docker:build` and serve the image on port 8080 to verify Nginx
nested-route reloads; development-server smoke tests do not prove container serving.

Playwright is pinned to 1.58.2; the old Node 16 compatibility overrides have been
removed. Protractor's harness, direct dependencies,
and builder target have been removed. Review audit findings without forced upgrades.

## Angular CLI

```bash
npm run ng -- version
```

### Development server

Run `npm start` and open http://localhost:4200/ for the local development server.

### Code scaffolding

Run `npm run ng -- generate component component-name` to generate a component.

### Build

Run `npm run build`. Browser output is written to `dist/celebrityskateboards-spa-angular/browser`.

#### Production

```bash
npm run build
```

### Running unit tests

Run `npm test` for [Karma](https://karma-runner.github.io) unit tests and coverage.

### Running end-to-end tests

Run `npm run e2e` for Playwright browser checks; `npm run smoke` runs the same suite.
The suite covers desktop/mobile navigation, keyboard sidenav behavior, pending
requests, empty results, API failures, and nested route reloads with API fixtures.
Jenkins uses `CI=true npm run e2e` and requires installed Google Chrome (or
`CHROME_BIN` pointing to its executable); no WebDriver or Protractor setup is needed.

### Further help

Run `npm run ng -- help` or consult the [Angular CLI README](https://github.com/angular/angular-cli/blob/main/README.md).
