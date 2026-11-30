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
| Starter | `4c67d0573baf1290c1e487082548cf08ec16ad84` | [CI verde](https://github.com/Nits1507/inventario-pp1/actions/runs/45567037163) y [comprobación histórica del runner](https://github.com/Nits1507/inventario-pp1/actions/runs/45568150974/attempts/1). Falta evidencia de staging y producción en esa fase. |
| Avance 1 | `15d207f` · [CI rojo esperado](https://github.com/Nits1507/inventario-pp1/actions/runs/45575642451) | Dos fallos esperados. POST obtuvo 404 frente a 201 y GET obtuvo 404 frente a 200. |
| Avance 2 | `7087788` · [CI de API](https://github.com/Nits1507/inventario-pp1/actions/runs/45676402464) | 63 pruebas aprobadas. |
| Avance 3 | `81445af` · [CI de interfaz](https://github.com/Nits1507/inventario-pp1/actions/runs/45712566732) | 65 pruebas aprobadas. |
| Integración feature a develop | [PR #1](https://github.com/Nits1507/inventario-pp1/pull/1) | Historial conservado. Aprobación independiente sin constancia. |
| Candidato de documentación, CI y operación | [PR #2](https://github.com/Nits1507/inventario-pp1/pull/2) | Revisión del último SHA y decisión del equipo pendientes. |
| Primer candidato de documentación | `1f89e7e` · [66 pruebas](https://github.com/Nits1507/inventario-pp1/actions/runs/46234163335) y [ensayo de promoción y recuperación](https://github.com/Nits1507/inventario-pp1/actions/runs/46234163315) | Ejecuciones verificadas en Ubuntu alojado. |
| Evidencia histórica alojada | [65 pruebas](https://github.com/Nits1507/inventario-pp1/actions/runs/46220373251) y [Docker aislado](https://github.com/Nits1507/inventario-pp1/actions/runs/46220373318) para `94ab326` | Ejecuciones históricas, con alcance limitado a GitHub Actions. |
| PR develop a main | Enlazar PR, SHA revisado y commit de fusión | Pendiente de integración a develop y validación de staging. |
| Promoción, rollback y restauración | [Ficha de promoción](promocion/ficha.md) | Comprobaciones en VM pendientes. |
| Sincronización | Enlazar commit o PR main a develop | Pendiente de la promoción final. |
| Demostración y aportes | Adjuntar evidencia real de las cuatro participaciones | Pendiente de validación del equipo. |

## Registro de decisión

Registrar SHA revisado, ejecución, participantes reales, EC verificados, decisión, discrepancias y condición de cierre. Si el docente autoriza una demostración sin revisor externo, registrar esa decisión y su alcance.
