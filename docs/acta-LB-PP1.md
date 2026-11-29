# Acta y manifiesto de línea base · LB-PP1

**Estado** · Candidato por revisar. Cuatro integrantes. El acta se cierra con identidad de las personas que realmente revisaron, fecha, decisión y referencias.

## Identificar una revisión

```sh
git rev-parse HEAD
bash scripts/manifiesto.sh HEAD > fuente.sha256
```

La primera línea del manifiesto contiene el SHA y las siguientes registran SHA-256 de cada blob y ruta relativa. En un checkout limpio de ese SHA, se pueden comprobar las huellas con `tail -n +2 fuente.sha256 | sha256sum --check`. La etiqueta, si se crea después, referencia el commit revisado.

| Hito | Referencia o evidencia | Estado |
| --- | --- | --- |
| Starter | `4c67d0573baf1290c1e487082548cf08ec16ad84` | Fuente identificada. Evidencia de VM previa al desarrollo por localizar. |
| Avances y feature a develop | [PR #1 y su lista de commits](https://github.com/Nits1507/inventario-pp1/pull/1/commits) | Historial conservado. Aprobación independiente sin constancia. |
| Candidato de documentación, CI y operación | [PR #2](https://github.com/Nits1507/inventario-pp1/pull/2) | Revisión del último SHA y decisión del equipo pendientes. |
| Evidencia histórica alojada | [65 pruebas](https://github.com/Nits1507/inventario-pp1/actions/runs/46220373251) y [Docker aislado](https://github.com/Nits1507/inventario-pp1/actions/runs/46220373318) para `94ab326` | Ejecuciones históricas, con alcance limitado a GitHub Actions. |
| PR develop a main | Enlazar PR, SHA revisado y commit de fusión | Pendiente de integración a develop y validación de staging. |
| Promoción, rollback y restauración | [Ficha de promoción](promocion/ficha.md) | Comprobaciones en VM pendientes. |
| Sincronización | Enlazar commit o PR main a develop | Pendiente de la promoción final. |
| Demostración y aportes | Adjuntar evidencia real de las cuatro participaciones | Pendiente de validación del equipo. |

## Registro de decisión

Registrar SHA revisado, ejecución, participantes reales, EC verificados, decisión, discrepancias y condición de cierre. Si el docente autoriza una demostración sin revisor externo, registrar esa decisión y su alcance.
