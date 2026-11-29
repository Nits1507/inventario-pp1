# Instalación y operación del laboratorio

## Separación de entornos

| Entorno | Dirección desde la VM | Origen |
| --- | --- | --- |
| Staging | `127.0.0.1:3001` | Aceptar primero un artefacto de develop. Después del merge, probar aquí el artefacto final de main. |
| Producción de laboratorio | `127.0.0.1:3002` | Promover el mismo archivo probado en staging. |
| GitHub Actions | Ubuntu alojado | Ejecuta pruebas y ensayo de los dos puertos y la recuperación. |

En la VM Ubuntu 24.04 se necesitan Bash, Docker, curl, Python 3, Git y flock. Verifique los prerrequisitos antes de desplegar:

```sh
cat /etc/os-release
docker version
python3 --version
curl --version
git --version
command -v flock
```

Para operar desde el anfitrión, use la conexión SSH de la VM con la cuenta asignada. Si se configuró NAT local 2222 → 22, puede abrir túneles con `ssh -p 2222 -L 3001:127.0.0.1:3001 -L 3002:127.0.0.1:3002 usuario@127.0.0.1`. Abra ambos puertos en el navegador del anfitrión mediante localhost. Los contenedores se publican solo en el loopback del invitado.

## Despliegue en orden

1. En Actions seleccione una ejecución exitosa del evento **push** al SHA esperado. Descargue el artefacto de esa ejecución y extraiga sus cuatro archivos en un directorio propio en la VM.
2. Desde un checkout limpio del SHA que contiene los scripts, complete las variables locales `RUN_ID`, `SHA` y la ubicación del artefacto. Verifique y ejecute staging. Para el avance de develop use `imagen-develop` en lugar de `imagen-main` y deténgase después de aceptar staging.

   ```sh
   DIR=artifacts/candidato
   bash scripts/verificar-imagen.sh "$DIR" "$SHA"
   bash scripts/desplegar.sh staging "$DIR" "$RUN_ID" imagen-main "$SHA"
   ```

3. Compare el SHA de salud con el checkout y el archivo `sha.txt`. Consulte el recibo de staging. Haga la [aceptación en navegador](guia-uso.md) sobre una sesión de datos de prueba.
4. Para el candidato de main aceptado en staging, conserve el SHA, digest y mismo archivo. Promueva y compruebe producción.

   ```sh
   DIGEST=$(cat "$DIR/image-id.txt")
   bash scripts/desplegar.sh produccion "$DIR" "$RUN_ID" imagen-main "$SHA" "$DIGEST"
   ```

5. Archive ambos recibos de `receipts/` y complete la [ficha](promocion/ficha.md). Compare run_id, SHA, artefacto, digest canónico y runtime_image_id entre recibos. Cada tipo de identificador se verifica por separado.

## Recuperación y restauración

Archive antes el recibo de producción y el paquete aceptado. Separe los recibos por fase con `RECIBOS_DIR`. Ejecute el script en producción con el paquete, número de ejecución, SHA y digest de la referencia anterior conservada. Verifique la revisión y las operaciones con datos nuevos. Repita con el paquete aceptado y vuelva a verificar. El script intenta recuperar el contenedor anterior si falla un despliegue. La sesión anterior termina y el inventario en memoria se reinicia. Si queda un contenedor con sufijo `-anterior`, inspeccione `docker ps -a` y los logs antes de quitarlo o recuperar su nombre.

La prueba alojada de Actions ensaya estos pasos en un entorno efímero. Los resultados de ese ensayo se conservan aparte de los recibos y capturas de esta VM.
