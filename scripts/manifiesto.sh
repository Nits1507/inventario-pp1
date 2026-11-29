#!/usr/bin/env bash
set -euo pipefail
rev=${1:-HEAD}
git rev-parse --verify "$rev^{commit}"
git -c core.quotePath=false ls-tree -r --name-only -z "$rev" |
  while IFS= read -r -d '' archivo; do
    hash=$(git show "$rev:$archivo" | sha256sum | cut -d ' ' -f 1)
    printf '%s  %s\n' "$hash" "$archivo"
  done
