#!/usr/bin/env bash
set -euo pipefail
puerto=$1 sha=$2
[[ $puerto == 3001 || $puerto == 3002 ]]
base="http://127.0.0.1:$puerto"
tmp=$(mktemp -d)
trap 'rm -rf -- "$tmp"' EXIT

pedir() {
  local archivo=$1 esperado=$2 codigo
  shift 2
  codigo=$(curl --max-time 6 --silent --show-error --output "$tmp/$archivo.json" --write-out '%{http_code}' "$@")
  [[ $codigo == "$esperado" ]] || { printf 'HTTP %s, se esperaba %s\n' "$codigo" "$esperado" >&2; return 1; }
}

for intento in {1..20}; do
  if curl --max-time 2 --fail --silent "$base/health" >/dev/null; then break; fi
  sleep 1
done
pedir salud 200 "$base/health"
pedir alta 201 -H 'Content-Type: application/json' -d '{"nombre":"Router","stock":2}' "$base/productos"
pedir listado 200 "$base/productos"
pedir incluido 200 "$base/productos/stock-bajo?umbral=3"
pedir excluido 200 "$base/productos/stock-bajo?umbral=1"
pedir rechazo 400 -H 'Content-Type: application/json' -d '{"nombre":"Invalido","stock":-1}' "$base/productos"
pedir final 200 "$base/productos"
python3 - "$tmp" "$sha" <<'PY'
import json, sys
from pathlib import Path
root, sha = Path(sys.argv[1]), sys.argv[2]

def dato(nombre):
    return json.loads((root / (nombre + '.json')).read_text())

router = dato('alta')
assert isinstance(router['id'], str) and router['id']
assert router['nombre'] == 'Router' and router['stock'] == 2
assert dato('salud') == {'status': 'ok', 'revision': sha}
assert router in dato('listado') and router in dato('incluido')
assert all(p['id'] != router['id'] for p in dato('excluido'))
assert dato('rechazo')['error']['codigo'] == 'VALIDACION'
assert dato('final') == dato('listado')
print(json.dumps({'revision': sha, 'salud': 200, 'alta': 201, 'listado': 200,
                  'umbral_3_incluye': True, 'umbral_1_excluye': True,
                  'rechazo': 400, 'estado_sin_cambios': True, 'producto_prueba': router}))
PY
