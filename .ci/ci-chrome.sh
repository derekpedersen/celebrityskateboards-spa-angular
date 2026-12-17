#!/usr/bin/env bash

if [[ -n "${CHROME_BIN:-}" ]]; then
    if ! command -v "$CHROME_BIN" >/dev/null 2>&1; then
        printf 'CHROME_BIN is not an executable: %s\n' "$CHROME_BIN" >&2
        return 1
    fi
else
    for ci_chrome in google-chrome google-chrome-stable chrome-headless-shell; do
        if command -v "$ci_chrome" >/dev/null 2>&1; then
            export CHROME_BIN="$(command -v "$ci_chrome")"
            break
        fi
    done
    if [[ -z "${CHROME_BIN:-}" ]]; then
        printf 'Install Chrome or chrome-headless-shell, or set CHROME_BIN.\n' >&2
        return 1
    fi
fi
printf 'Using browser %s\n' "$CHROME_BIN"