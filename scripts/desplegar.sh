#!/usr/bin/env bash
set -Eeuo pipefail
entorno=$1 dir=$2 run_id=$3 artefacto=$4 sha=$5
case "$entorno" in staging) puerto=3001;; produccion) puerto=3002;; *) exit 2;; esac
[[ $run_id =~ ^[0-9]+$ && $artefacto =~ ^imagen-(main|develop)$ ]]
[[ $entorno != produccion || $artefacto == imagen-main ]]
dir_recibos=${RECIBOS_DIR:-receipts}
mkdir -p "$dir_recibos"
exec 9>"$dir_recibos/despliegue.lock"
flock -n 9 || { echo "Ya hay otro despliegue en curso." >&2; exit 1; }
runtime=$(bash scripts/verificar-imagen.sh "$dir" "$sha")
image_id=$(cat "$dir/image-id.txt")
if [[ $# -ge 6 ]]; then [[ $image_id == "$6" ]]; fi
nombre="inventario-$entorno"
respaldo="$nombre-anterior"
anterior=0
operando=0
app_verificada=$(mktemp)
trap 'rm -f -- "$app_verificada"' EXIT
if docker container inspect "$respaldo" >/dev/null 2>&1; then
  echo "Hay un contenedor $respaldo pendiente de recuperaci�n." >&2
  exit 1
fi

recuperar() {
  if (( operando )); then docker rm -f "$nombre" >/dev/null 2>&1 || true; fi
  if (( anterior )); then
    docker rename "$respaldo" "$nombre" && docker start "$nombre" >/dev/null ||
      echo "Recuperaci�n pendiente para $respaldo" >&2
  fi
}
trap 'recuperar' ERR
if docker container inspect "$nombre" >/dev/null 2>&1; then
  docker rename "$nombre" "$respaldo"
  anterior=1
  docker stop "$respaldo" >/dev/null
fi
operando=1
docker run -d --name "$nombre" -p "127.0.0.1:$puerto:3000" "inventario-equipos:$sha"
real=$(docker container inspect --format '{{.Image}}' "$nombre")
[[ $runtime == "$real" ]]
bash scripts/verificar-entorno.sh "$puerto" "$sha" > "$app_verificada"
python3 - "$entorno" "$run_id" "$sha" "$artefacto" "$image_id" "$real" "$app_verificada" "$dir_recibos" <<'PY'
import json, sys
from pathlib import Path
entorno, run_id, sha, artefacto, image_id, runtime_image_id, pruebas, directorio = sys.argv[1:]
recibo = dict(entorno=entorno, run_id=run_id, sha=sha, artefacto=artefacto,
              image_id=image_id, runtime_image_id=runtime_image_id,
              verificacion=json.loads(Path(pruebas).read_text()))
destino = Path(directorio) / f"recibo-{entorno}-{run_id}-{sha}.json"
temporal = destino.with_suffix(".tmp")
temporal.write_text(json.dumps(recibo, indent=2) + '\n')
temporal.replace(destino)
print(json.dumps(recibo))
PY
trap - ERR
if (( anterior )); then docker rm "$respaldo" >/dev/null; fi
