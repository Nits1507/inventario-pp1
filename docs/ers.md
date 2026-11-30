# Especificación de requisitos · PP1

## Alcance

Gestionar en laboratorio el alta, listado y consulta de stock bajo de equipos tecnológicos desde una API y una interfaz de una página. Los registros se almacenan en memoria por instancia. Quedan fuera del alcance precios, SKU, ventas, autenticación, persistencia, Jenkins y Maven.

## Requisitos y aceptación

| ID | Regla verificable | Aceptación |
| --- | --- | --- |
| RF-01 | `POST /productos` recibe un nombre string tras quitar espacios externos y un stock JSON de tipo número. El nombre limpio tiene 1 a 100 puntos de código Unicode. El stock es entero de 0 a 2147483647. | 201 y `{id,nombre,stock}`. Acepta los dos límites. Rechaza con 400 nombre inválido o stock negativo, decimal, de tipo string o fuera de rango. El rechazo conserva el estado. |
| RF-02 | `GET /productos` lista los productos de la instancia que atiende la solicitud. | 200 con arreglo. Una instancia nueva devuelve `[]`. Un alta válida figura en el listado y un rechazo conserva exactamente el listado anterior. |
| RF-03 | `GET /productos/stock-bajo` acepta un único `umbral` escrito en decimal canónico, entre 0 y 2147483647. Por defecto usa 5. La interfaz inicia en 3 y ofrece alta, listado y filtro. | Devuelve 200 con stock ≤ umbral. Rechaza con 400 parámetros repetidos, vacíos, no canónicos, decimales o fuera de rango. Con Router/2, la interfaz lista el equipo y al consultar stock bajo lo conserva en 3 y lo excluye en 1. |

La referencia de rendimiento queda pendiente de negociación. Para convertirla en condición de aceptación, el equipo debe acordar tamaño del inventario, concurrencia, recursos del entorno y percentil objetivo antes de medir.
