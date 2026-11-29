#!/usr/bin/env bash
set -euo pipefail
dir=$1 sha=$2
[[ $sha =~ ^[0-9a-f]{40}$ ]]
tag="inventario-equipos:$sha"
docker build --build-arg "REVISION=$sha" --tag "$tag" .
mkdir -p "$dir"
docker save --output "$dir/imagen.tar" "$tag"
printf '%s\n' "$sha" > "$dir/sha.txt"
docker image inspect --format '{{.Id}}' "$tag" > "$dir/runtime-esperado.txt"
(cd "$dir" && sha256sum imagen.tar | cut -d ' ' -f 1 > image-id.txt)
