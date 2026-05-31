#!/usr/bin/env bash
set -euo pipefail

EXT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/../extension"
PROFILE_DIR="$(mktemp -d -t chromium-hello-world-XXXXXX)"
trap 'rm -rf "$PROFILE_DIR"' EXIT

nix-shell --packages chromium --run "chromium \
  --user-data-dir='$PROFILE_DIR' \
  --load-extension='$EXT_DIR' \
  --no-first-run \
  --no-default-browser-check"
