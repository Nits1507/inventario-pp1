# Inventario de equipos tecnológicos · PP1

Aplicación de Gestión de la Configuración del Software, Universidad de Guayaquil, 2026 CII. El equipo de trabajo tiene cuatro integrantes. La interfaz y la API se sirven desde el mismo proceso Node.js.

## Inicio desde una carpeta limpia

Se requiere Node.js 24.x y npm. Desde la raíz del proyecto:

```sh
npm ci
npm test
npm start
```

Abra [la interfaz local](http://127.0.0.1:3000/). `HOST`, `PORT` y `REVISION` son variables de entorno. Puede iniciar con `node --env-file=.env src/server.js` tras copiar `.env.example` a `.env` si necesita personalizarlas. El valor local por defecto de `REVISION` es `desconocida`.

## Operaciones

| Requisito | Interfaz/API | Respuesta |
| --- | --- | --- |
| RF-01 | Registrar equipo / `POST /productos` | 201 con id, nombre y stock. 400 ante datos inválidos. |
| RF-02 | Listar / `GET /productos` | 200 con arreglo, vacío al iniciar. |
| RF-03 | Solo stock bajo / `GET /productos/stock-bajo?umbral=N` | 200 con stock ≤ N. 400 para umbral inválido. API por defecto 5, UI inicia en 3. |
| Operación | `GET /health` | 200 con `status: "ok"` y revisión. |

En la guía de uso están las peticiones válidas e inválidas. Reiniciar el proceso borra los productos de prueba. El alcance es PP1 y comprende API, interfaz, Git/GitHub y Actions. La aplicación se destina al laboratorio y trabaja sin autenticación ni persistencia. Jenkins y Java/Maven corresponden a PP2.

## Documentación

- [ERS](docs/ers.md), [diseño y contrato](docs/diseno-contrato.md), [matriz de pruebas](docs/matriz-rf-prueba.md) y [guía de uso](docs/guia-uso.md).
- [Plan GCS](docs/plan-gcs.md), [catálogo EC](docs/catalogo-ec.md), [CHG-001](docs/chg/CHG-001.md) y [CHG-002](docs/chg/CHG-002.md).
- [Manual de laboratorio](docs/laboratorio.md), [ficha de promoción](docs/promocion/ficha.md) y [acta y manifiesto LB-PP1](docs/acta-LB-PP1.md).
