# CelebritySkateboards.com

[![Build Status](https://jenkins.derekpedersen.com/buildStatus/icon?job=derekpedersen/celebrityskateboards-spa-angular/main&style=plastic&.png)](https://jenkins.derekpedersen.com/job/derekpedersen/job/celebrityskateboards-spa-angular/job/main/)
[![Coverage Status](https://coveralls.io/repos/github/derekpedersen/celebrityskateboards-spa-angular/badge.png?branch=main)](https://coveralls.io/github/derekpedersen/celebrityskateboards-spa-angular)

[CelebritySkateboards.com](https://celebrityskateboards.com) is a Single Page Application (SPA) written in [Angular](https://angular.io).

## Phase 16 Setup

The temporary migration baseline uses Angular 16.2.12, Node 16.20.2, and npm
8.19.4. Angular 16 and Node 16 are unsupported; do not deploy this intermediate
baseline. See the [Angular Update Tracker](docs/angular-update/README.md).

The project uses TypeScript 4.9.5. In VS Code, select the workspace TypeScript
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
The repository's `.npmrc` sets `omit=peer` so the Angular 16 builder's unused
optional Protractor peer is not installed. npm still resolves and checks peer
compatibility; required tooling is explicitly declared. Revisit this setting
when upgrading the builder. Optional peer metadata can remain in the lockfile.
Run `npm start` for http://localhost:4200/ with the configured API proxy.
The backend must be running for real data. The existing start command disables
host checks and binds all interfaces; use it only on a trusted local network.

Validate with `npm run build`, `npm run lint`, `npm test`, and `npm run smoke`.
Build output is `dist/celebrityskateboards-spa-angular`; coverage is `coverage/`.
Tests require installed Google Chrome, with `CHROME_BIN` set if needed.
Smoke tests start a server on port 4201 and mock APIs for desktop/mobile checks;
that port must be free. No Playwright browser download or backend is needed.
Screenshots and failure traces go to ignored `test-results/`.

Jenkins agents require Bash, nvm at `$HOME/.nvm`, Node/npm download access,
installed Chrome, and Docker. Verify the pipeline on the actual agent.
Run `npm run docker:build` and serve the image on port 8080 to verify Nginx
nested-route reloads; development-server smoke tests do not prove container serving.

Playwright 1.40.1 and the Node 16 compatibility overrides are temporary. Revisit
them when later phases update Node. Protractor's harness, direct dependencies,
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

Run `npm run build`. Output is written to `dist/celebrityskateboards-spa-angular`.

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
