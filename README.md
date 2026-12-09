# CelebritySkateboards.com

[![Build Status](https://jenkins.derekpedersen.com/buildStatus/icon?job=derekpedersen/celebrityskateboards-spa-angular/main&style=plastic&.png)](https://jenkins.derekpedersen.com/job/derekpedersen/job/celebrityskateboards-spa-angular/job/main/)
[![Coverage Status](https://coveralls.io/repos/github/derekpedersen/celebrityskateboards-spa-angular/badge.png?branch=main)](https://coveralls.io/github/derekpedersen/celebrityskateboards-spa-angular)

[CelebritySkateboards.com](https://celebrityskateboards.com) is a Single Page Application (SPA) written in [Angular](https://angular.io).

## Phase 21 Setup

The migration baseline uses Angular 21.2.27, Node 20.20.2, and npm 10.8.2.
Angular 21 is an intermediate target; Node 20 is unsupported. Do not deploy this
intermediate runtime. See the [Angular Update Tracker](docs/angular-update/README.md).

The project uses TypeScript 5.9.3. In VS Code, select the workspace TypeScript
version when editing this legacy phase; newer editor compilers may report
deprecations that do not apply to the project's supported compiler.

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
Angular 21's published browser support uses the widely available Baseline of
2025-10-20. The existing Browserslist query can include older or additional
browsers; it does not guarantee Angular support for them. The automated
desktop/mobile suite currently tests Chrome only, not Safari or Firefox.
The repository's `.npmrc` sets `omit=peer` so the Angular builder's unused
optional Protractor peer is not installed. npm still resolves and checks peer
compatibility; required tooling is explicitly declared. Revisit this setting
when upgrading the builder. Optional peer metadata can remain in the lockfile.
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

Jenkins agents require Bash, nvm at `$HOME/.nvm`, Node/npm download access,
installed Chrome, and Docker. Verify the pipeline on the actual agent.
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
