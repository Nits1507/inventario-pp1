# Guía de uso

1. Inicie la aplicación según el [README](../README.md) y abra la portada.
2. Ingrese nombre **Router** y stock **2**. Pulse **Registrar** y verifique la fila Router con stock 2.
3. Active **Solo stock bajo**, deje umbral **3** y pulse **Consultar**. Router permanece en la tabla.
4. Cambie el umbral a **1** y pulse **Consultar**. Router queda fuera del resultado. Quite el filtro para volver al listado completo.

## Ejercicio de API

Desde Bash o Git Bash, con la aplicación activa:

```sh
base=http://127.0.0.1:3000
curl -i "$base/health"
curl -i -H 'Content-Type: application/json' -d '{"nombre":" Router ","stock":2}' "$base/productos"
curl -i "$base/productos"
curl -i "$base/productos/stock-bajo?umbral=3"
curl -i "$base/productos/stock-bajo?umbral=1"
curl -i -H 'Content-Type: application/json' -d '{"nombre":"Rechazado","stock":"2"}' "$base/productos"
curl -i "$base/productos"
```

El alta devuelve 201 con nombre limpio y UUID. Se obtiene 200 para los arreglos, 400 VALIDACION para el stock enviado como cadena y el mismo listado antes y después del rechazo.

## Demostración de 3–5 minutos con cuatro integrantes

Distribución propuesta para acordar con el equipo. Una persona presenta RF y alta válida, otra muestra rechazo y estado, otra explica el umbral en la interfaz, y otra presenta revisión de la fuente, promoción y recuperación. Cada integrante registra su aporte verificable con la referencia que corresponde a su actividad.
