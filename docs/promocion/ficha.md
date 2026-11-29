# Ficha de promoción de la imagen · PP1

Use esta ficha para la VM asignada. La evidencia del runner efímero queda en Actions. Complete la fila correspondiente con enlaces a recibos y capturas obtenidos del entorno real.

| Paso | Entorno | run_id / SHA / artefacto | Digest image-id.txt / runtime_image_id | Salud y operación | Estado |
| --- | --- | --- | --- | --- | --- |
| Aceptación de develop | Staging :3001 | Pendiente | Pendiente | Salud, alta, consulta, rechazo | Pendiente |
| Candidato final | Staging :3001 | Pendiente | Pendiente | Router 2, umbrales 3 y 1, rechazo 400 sin cambios | Pendiente |
| Promoción del mismo paquete | Producción :3002 | Pendiente | Pendiente | Salud y aceptación funcional | Pendiente |
| Recuperar versión anterior | Producción :3002 | Pendiente | Pendiente | Revisión anterior y pruebas con inventario nuevo | Pendiente |
| Restaurar revisión aceptada | Producción :3002 | Pendiente | Pendiente | Revisión aceptada y operaciones | Pendiente |

Cada recibo registra `run_id`, `sha`, `artefacto`, `image_id`, `runtime_image_id` y verificación de API. Compare staging y producción del candidato final. `image_id` es el SHA-256 del archivo de imagen. `runtime_image_id` es el identificador de la imagen cargada. Conserve la evidencia visual del navegador con Router/2 y ambos umbrales.
