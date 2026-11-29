# Diseño y contrato

```mermaid
flowchart TD
  UI["Interfaz public/"] -->|HTTP| API["Rutas Express src/app.js"]
  ARR["Arranque src/server.js"] --> API
  API --> VAL["Validación de nombre, stock y umbral"]
  VAL -->|Alta válida| DAT["Arreglo por instancia"]
  API -->|Listado y filtro| DAT
  VAL -->|Rechazo| ERR["Respuesta JSON de error"]
```

`crearApp()` fabrica una instancia Express y crea su propio arreglo. `src/server.js` abre el puerto para la aplicación, y las pruebas abren puertos dinámicos con instancias aisladas. Se valida la entrada antes de construir el producto con UUID y agregarlo al arreglo. El filtro evalúa `stock <= umbral`. La interfaz usa las rutas de la misma aplicación, presenta mensajes y construye las celdas como texto.

| Operación | Solicitud | Éxito | Rechazo |
| --- | --- | --- | --- |
| POST /productos | JSON `{"nombre":" Router ","stock":2}` | 201 con un UUID, `"Router"` y 2 | 400 VALIDACION o JSON_INVALIDO. 413 CUERPO_EXCEDIDO para más de 10 KiB. |
| GET /productos | Sin cuerpo | 200 con `[{id,nombre,stock}]` o `[]` | — |
| GET /productos/stock-bajo | Query opcional `umbral` | 200 con arreglo filtrado. | 400 VALIDACION. |
| GET /health | Sin cuerpo | 200 con `{"status":"ok","revision":"<SHA>"}` en la imagen. | — |

Los errores usan `{"error":{"codigo":"...","mensaje":"..."}}`. Una ruta desconocida devuelve 404 RUTA_NO_ENCONTRADA y un fallo no previsto devuelve 500 ERROR_INTERNO. Un formato de cuerpo no soportado devuelve 415 FORMATO_NO_SOPORTADO. Salud comprueba el proceso y su revisión. La aceptación también ejercita alta, consulta, filtro y rechazo.

La memoria evita una dependencia de base de datos para este ejercicio. Cada proceso tiene inventario propio. El despliegue y la recuperación sustituyen procesos y se verifican con datos de prueba nuevos.
