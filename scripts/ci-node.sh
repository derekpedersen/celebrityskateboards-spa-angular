#!/usr/bin/env bash

ci_node_matches() {
    command -v node >/dev/null 2>&1 && command -v npm >/dev/null 2>&1 &&
        node -e 'const p = require("./package.json"); process.exit(process.versions.node === process.argv[1] && p.engines.node === process.argv[1] ? 0 : 1)' "$ci_node_version" &&
        [[ "$(npm --version)" == "$(node -p 'require("./package.json").engines.npm')" ]]
}

ci_setup_node() {
    local ci_node_version ci_node_arch ci_node_checksum ci_node_cache ci_node_tmp ci_node_archive
    ci_node_version="$(< .nvmrc)"

    if ci_node_matches; then
        printf 'Using installed Node %s and npm %s\n' "$(node --version)" "$(npm --version)"
        return 0
    fi

    if [[ "$(uname -s)" != Linux ]]; then
        printf 'A matching Node/npm pair is required on non-Linux hosts.\n' >&2
        return 1
    fi
    case "$(uname -m)" in
        x86_64) ci_node_arch=x64 ;;
        aarch64|arm64) ci_node_arch=arm64 ;;
        *) printf 'Unsupported Node installation architecture: %s\n' "$(uname -m)" >&2; return 1 ;;
    esac
    case "$ci_node_version:$ci_node_arch" in
        24.23.0:x64) ci_node_checksum=87245483164e626bcc267117435d5642609c53df37a26cc51d9545cc9956b49a ;;
        24.23.0:arm64) ci_node_checksum=bf65da170e4379961830989f2ae8e56cc537797ff836568da955ea66a267a7fd ;;
        *) printf 'No verified Node checksum for %s (%s).\n' "$ci_node_version" "$ci_node_arch" >&2; return 1 ;;
    esac
    if [[ -z "${WORKSPACE:-}" ]]; then
        printf 'WORKSPACE is required to install the pinned Node runtime.\n' >&2
        return 1
    fi

    ci_node_cache="$WORKSPACE/.ci-node/node-v${ci_node_version}-linux-${ci_node_arch}"
    if [[ -d "$ci_node_cache" ]]; then
        export PATH="$ci_node_cache/bin:$PATH"
        if [[ -x "$ci_node_cache/bin/node" && -x "$ci_node_cache/bin/npm" ]] && ci_node_matches; then
            printf 'Using cached Node %s and npm %s\n' "$(node --version)" "$(npm --version)"
            return 0
        fi
        printf 'Cached Node/npm does not match the project engines: %s\n' "$ci_node_cache" >&2
        return 1
    fi

    mkdir -p "$WORKSPACE/.ci-node"
    ci_node_tmp="$(mktemp -d "$WORKSPACE/.ci-node/download.XXXXXXXX")"
    ci_node_archive="node-v${ci_node_version}-linux-${ci_node_arch}.tar.gz"
    if ! curl -fsSL --retry 2 -o "$ci_node_tmp/$ci_node_archive" "https://nodejs.org/dist/v${ci_node_version}/${ci_node_archive}" ||
        ! (cd "$ci_node_tmp" && printf '%s  %s\n' "$ci_node_checksum" "$ci_node_archive" | sha256sum -c -) ||
        ! mkdir "$ci_node_tmp/runtime" ||
        ! tar -xzf "$ci_node_tmp/$ci_node_archive" --strip-components=1 -C "$ci_node_tmp/runtime"; then
        rm -rf "$ci_node_tmp"
        printf 'Could not download or verify the pinned Node runtime.\n' >&2
        return 1
    fi

    export PATH="$ci_node_tmp/runtime/bin:$PATH"
    if [[ ! -x "$ci_node_tmp/runtime/bin/node" || ! -x "$ci_node_tmp/runtime/bin/npm" ]] || ! ci_node_matches; then
        rm -rf "$ci_node_tmp"
        printf 'Downloaded Node/npm does not match .nvmrc and package.json engines.\n' >&2
        return 1
    fi
    mv "$ci_node_tmp/runtime" "$ci_node_cache"
    rm -rf "$ci_node_tmp"
    export PATH="$ci_node_cache/bin:${PATH#*:}"
    printf 'Installed Node %s and npm %s\n' "$(node --version)" "$(npm --version)"
}

ci_setup_node