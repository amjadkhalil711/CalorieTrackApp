#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SITE_DIR="$ROOT_DIR/yemen-tourism"
OUT_ZIP="$ROOT_DIR/yemen-tourism.zip"

if [[ ! -d "$SITE_DIR" ]]; then
  echo "Error: expected site directory to exist: $SITE_DIR" >&2
  echo "Nothing to package." >&2
  exit 1
fi

if ! command -v zip >/dev/null 2>&1; then
  echo "Error: 'zip' is not installed or not on PATH." >&2
  exit 1
fi

rm -f "$OUT_ZIP"

(
  cd "$SITE_DIR"
  zip -r "$OUT_ZIP" . \
    -x "*.DS_Store" \
    -x "__MACOSX/*"
)

if [[ ! -f "$OUT_ZIP" ]]; then
  echo "Error: failed to create $OUT_ZIP" >&2
  exit 1
fi

if command -v unzip >/dev/null 2>&1; then
  unzip -t "$OUT_ZIP" >/dev/null

  if ! unzip -l "$OUT_ZIP" | awk '{print $4}' | grep -Eq '^(\./)?index\.html$'; then
    echo "Warning: index.html not found at the root of the archive." >&2
    echo "Check that yemen-tourism/index.html exists and re-run packaging." >&2
  fi
fi

echo "Created: $OUT_ZIP"
