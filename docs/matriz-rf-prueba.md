# Matriz de trazabilidad y verificación

| Requisito | Fuente | Prueba reproducible | Resultado exigido |
| --- | --- | --- | --- |
| RF-01 | `src/app.js`, `src/dominio.js` | `test/dominio.test.js`, `test/productos.api.test.js` y `test/integracion.test.js` | Éxito 201, trim, puntos Unicode, stock 0 y máximo, 400 para nombre inválido, cadena numérica, negativo, decimal y excedente. |
| RF-01 / RF-02 | `src/app.js`, alta y lista | `test/productos.api.test.js`, `test/integracion.test.js` | 400 y mismo estado tras rechazo. JSON roto, exceso de tamaño y ruta inexistente se verifican en integración. |
| RF-02 | `src/app.js`, estado por instancia | `test/productos.api.test.js`, `test/integracion.test.js` | GET 200 y `[]` inicial, alta visible y estados independientes. |
| RF-03 API | `src/app.js`, `src/dominio.js` | `test/dominio.test.js`, `test/productos.api.test.js`, `scripts/verificar-entorno.sh` | Router 2 incluido en umbral 3 y excluido en 1. Límite inclusivo, predeterminado 5, umbrales inválidos y repetidos rechazados. |
| RF-03 interfaz | `public/index.html`, `public/app.js` | `test/ui.test.js` y [demostración](guia-uso.md) | Interacción del formulario y filtro en jsdom. Aceptación visible en navegador con la API real se registra por entorno. |
| Operación | `src/server.js`, `Dockerfile` | `test/health.test.js`, `scripts/verificar-entorno.sh` | 200 y revisión esperada. Recibo con alta, listado, filtro y rechazo comprobados. |

`npm test` ejecuta las pruebas. La salida de [Actions](https://github.com/Nits1507/inventario-pp1/actions) respalda los resultados de cada SHA. El ensayo alojado guarda recibos bajo el artefacto `evidencia-ubuntu-aislado`. Consulte el [acta](acta-LB-PP1.md) para distinguir los resultados históricos del candidato actual y las comprobaciones de la VM.
