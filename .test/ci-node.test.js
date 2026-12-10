const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const helper = path.join(root, 'scripts', 'ci-node.sh');
const chromeHelper = path.join(root, 'scripts', 'ci-chrome.sh');
const version = fs.readFileSync(path.join(root, '.nvmrc'), 'utf8').trim();
const engines = require('../package.json').engines;
const checksum = '87245483164e626bcc267117435d5642609c53df37a26cc51d9545cc9956b49a';

function executable(filename, content) {
  fs.writeFileSync(filename, `#!/bin/bash\n${content}\n`, { mode: 0o755 });
}

function fixture(testContext) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'ci-node-test-'));
  testContext.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const bin = path.join(directory, 'bin');
  const runtime = path.join(directory, 'runtime');
  fs.mkdirSync(bin);
  fs.mkdirSync(runtime);
  fs.writeFileSync(path.join(directory, '.nvmrc'), `${version}\n`);
  fs.writeFileSync(path.join(directory, 'package.json'), JSON.stringify({ engines }));
  executable(path.join(bin, 'node'), '[[ "${BAD_SYSTEM_NODE:-0}" != 1 ]] || exit 1\nexec "$REAL_NODE" "$@"');
  executable(path.join(bin, 'npm'), `printf '%s\\n' "\${BAD_SYSTEM_NPM:-${engines.npm}}"`);
  executable(path.join(runtime, 'node'), 'exec "$REAL_NODE" "$@"');
  executable(path.join(runtime, 'npm'), `printf '%s\\n' "${engines.npm}"`);
  executable(path.join(bin, 'uname'), 'if [[ "$1" == -s ]]; then echo Linux; else echo x86_64; fi');
  executable(path.join(bin, 'curl'), 'printf x > "$5"\nprintf "curl\\n" >> "$CI_TEST_LOG"');
  executable(path.join(bin, 'sha256sum'), `read -r digest filename\n[[ "$digest" == "${checksum}" && -f "$filename" && "\${BAD_CHECKSUM:-0}" != 1 ]]`);
  executable(path.join(bin, 'tar'), '[[ "$1" == -xzf && "$2" == *.tar.gz ]] || exit 1\nprintf "tar\\n" >> "$CI_TEST_LOG"\ndestination="${@: -1}"\nmkdir -p "$destination/bin"\ncp "$CI_TEST_RUNTIME/node" "$CI_TEST_RUNTIME/npm" "$destination/bin/"');
  const env = {
    ...process.env,
    PATH: `${bin}:/usr/bin:/bin`,
    WORKSPACE: directory,
    REAL_NODE: process.execPath,
    CI_TEST_RUNTIME: runtime,
    CI_TEST_LOG: path.join(directory, 'calls')
  };
  return { directory, bin, env };
}

function runHelper(fixtureData, extraEnv = {}) {
  return spawnSync('/bin/bash', ['-c', 'set -euo pipefail; source "$1"; node --version', 'test', helper], {
    cwd: fixtureData.directory,
    env: { ...fixtureData.env, ...extraEnv },
    encoding: 'utf8'
  });
}

test('reuses an exact installed Node and npm without downloading', context => {
  const data = fixture(context);
  const result = runHelper(data);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Using installed Node/);
  assert.equal(fs.existsSync(data.env.CI_TEST_LOG), false);
});

test('installs a verified gzip runtime once and reuses the cache', context => {
  const data = fixture(context);
  const first = runHelper(data, { BAD_SYSTEM_NODE: '1' });
  assert.equal(first.status, 0, first.stderr);
  assert.match(first.stdout, /Installed Node/);
  const second = runHelper(data, { BAD_SYSTEM_NODE: '1' });
  assert.equal(second.status, 0, second.stderr);
  assert.match(second.stdout, /Using cached Node/);
  assert.equal(fs.readFileSync(data.env.CI_TEST_LOG, 'utf8'), 'curl\ntar\n');
});

test('installs a pinned runtime when the installed npm does not match', context => {
  const data = fixture(context);
  const result = runHelper(data, { BAD_SYSTEM_NPM: '0.0.0' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Installed Node/);
});

test('rejects a checksum mismatch before extraction', context => {
  const data = fixture(context);
  const result = runHelper(data, { BAD_SYSTEM_NODE: '1', BAD_CHECKSUM: '1' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /download or verify/);
  assert.equal(fs.readFileSync(data.env.CI_TEST_LOG, 'utf8'), 'curl\n');
});

test('rejects a Node pin without a reviewed checksum', context => {
  const data = fixture(context);
  fs.writeFileSync(path.join(data.directory, '.nvmrc'), '99.0.0\n');
  const result = runHelper(data);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /No verified Node checksum/);
  assert.equal(fs.existsSync(data.env.CI_TEST_LOG), false);
});

test('rejects a cached runtime without its own npm', context => {
  const data = fixture(context);
  const cache = path.join(data.directory, '.ci-node', `node-v${version}-linux-x64`, 'bin');
  fs.mkdirSync(cache, { recursive: true });
  fs.copyFileSync(path.join(data.env.CI_TEST_RUNTIME, 'node'), path.join(cache, 'node'));
  const result = runHelper(data, { BAD_SYSTEM_NODE: '1' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Cached Node\/npm does not match/);
});

test('rejects incompatible npm engines after downloading', context => {
  const data = fixture(context);
  fs.writeFileSync(path.join(data.directory, 'package.json'), JSON.stringify({ engines: { ...engines, npm: '0.0.0' } }));
  const result = runHelper(data, { BAD_SYSTEM_NODE: '1' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /does not match .nvmrc and package.json engines/);
});

test('selects headless Chrome when no Chrome executable is configured', context => {
  const data = fixture(context);
  executable(path.join(data.bin, 'chrome-headless-shell'), 'exit 0');
  const result = spawnSync('/bin/bash', ['-c', 'set -euo pipefail; unset CHROME_BIN; source "$1"; printf "%s" "$CHROME_BIN"', 'test', chromeHelper], {
    cwd: data.directory, env: data.env, encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /chrome-headless-shell/);
});

test('rejects an invalid explicit browser override', context => {
  const data = fixture(context);
  const result = spawnSync('/bin/bash', ['-c', 'set -euo pipefail; source "$1"', 'test', chromeHelper], {
    cwd: data.directory, env: { ...data.env, CHROME_BIN: '/missing/chrome' }, encoding: 'utf8'
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /CHROME_BIN is not an executable/);
});