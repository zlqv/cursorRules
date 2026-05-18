#!/usr/bin/env bash
set -euo pipefail

# Symlink each .mdc rule into ~/.cursor/rules for use across all projects.

REPO="$(cd "$(dirname "$0")/.." && pwd)"
SRC="$REPO/.cursor/rules"
DEST="$HOME/.cursor/rules"

mkdir -p "$DEST"

for rule in "$SRC"/*.mdc; do
  [ -f "$rule" ] || continue
  name="$(basename "$rule")"
  target="$DEST/$name"

  if [ -e "$target" ] && [ ! -L "$target" ]; then
    rm -f "$target"
  fi

  ln -sfn "$rule" "$target"
  echo "linked $name -> $rule"
done

echo "Done. Rules are available in Cursor (user rules: ~/.cursor/rules)."
