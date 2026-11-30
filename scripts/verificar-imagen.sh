#!/usr/bin/env bash
set -euo pipefail
dir=$1 esperado=$2
sha=$(cat "$dir/sha.txt")
digest=$(cat "$dir/image-id.txt")
runtime_esperado=$(cat "$dir/runtime-esperado.txt")
[[ $sha =~ ^[0-9a-f]{40}$ && $sha == "$esperado" ]]
[[ $digest =~ ^[0-9a-f]{64}$ && $runtime_esperado =~ ^sha256:[0-9a-f]{64}$ ]]
[[ $(sha256sum "$dir/imagen.tar" | cut -d ' ' -f 1) == "$digest" ]]
docker load -i "$dir/imagen.tar" >&2
tag="inventario-equipos:$sha"
runtime=$(docker image inspect --format '{{.Id}}' "$tag")
revision=$(docker image inspect --format '{{index .Config.Labels "org.opencontainers.image.revision"}}' "$tag")
[[ $runtime == "$runtime_esperado" && $revision == "$sha" ]]
printf '%s\n' "$runtime"
