# Catálogo de elementos de configuración

La referencia de cada ruta se resuelve con el SHA del candidato y el [manifiesto](acta-LB-PP1.md). **Candidato** identifica un elemento versionado sujeto a revisión. Los responsables se indican por rol.

| EC | Elemento | Ubicación | Responsable | Estado |
| --- | --- | --- | --- | --- |
| EC-01 | ERS | `docs/ers.md` | Análisis | Candidato |
| EC-02 | Diseño y contrato | `docs/diseno-contrato.md` | Análisis | Candidato |
| EC-03 | App y reglas | `src/app.js`, `src/dominio.js` | Implementación | Candidato |
| EC-04 | Arranque y puerto | `src/server.js` | Implementación | Candidato |
| EC-05 | Estructura de interfaz | `public/index.html` | Implementación | Candidato |
| EC-06 | Comportamiento de UI | `public/app.js` | Implementación | Candidato |
| EC-07 | Estilos | `public/styles.css` | Implementación | Candidato |
| EC-08 | Dependencias declaradas | `package.json` | Configuración | Candidato |
| EC-09 | Bloqueo de dependencias | `package-lock.json` | Configuración | Candidato |
| EC-10 | Versión Node | `.nvmrc` | Configuración | Candidato |
| EC-11 | Configuración de ejemplo | `.env.example` | Operación | Candidato |
| EC-12 | Pruebas de dominio y API | `test/dominio.test.js`, `test/productos.api.test.js` | Verificación | Candidato |
| EC-13 | Pruebas de integración | `test/integracion.test.js` | Verificación | Candidato |
| EC-14 | Prueba de interfaz | `test/ui.test.js` | Verificación | Candidato |
| EC-15 | Prueba de salud | `test/health.test.js` | Verificación | Candidato |
| EC-16 | CI Node | `.github/workflows/ci.yml` | Verificación | Candidato |
| EC-17 | Contenedor | `Dockerfile`, `.dockerignore` | Operación | Candidato |
| EC-18 | Construcción y ensayo Docker | `.github/workflows/verificar-imagen-pp1.yml` | Verificación | Candidato |
| EC-19 | Empaquetado y comprobación | `scripts/empaquetar.sh`, `scripts/verificar-imagen.sh` | Operación | Candidato |
| EC-20 | Despliegue y aceptación | `scripts/desplegar.sh`, `scripts/verificar-entorno.sh` | Operación | Candidato |
| EC-21 | Manual de instalación y operación | `README.md`, `docs/laboratorio.md` | Operación | Candidato |
| EC-22 | Manual de uso | `docs/guia-uso.md` | Documentación | Candidato |
| EC-23 | Plan de configuración | `docs/plan-gcs.md` | Configuración | Candidato |
| EC-24 | Cambios y decisiones | `docs/chg/` | Configuración | Revisión pendiente |
| EC-25 | Matriz de verificación | `docs/matriz-rf-prueba.md` | Verificación | Candidato |
| EC-26 | Manifiesto y decisión | `scripts/manifiesto.sh`, `docs/acta-LB-PP1.md` | Configuración | Candidato |
| EC-27 | Ficha y recibos de promoción | `docs/promocion/ficha.md`, artefactos de Actions | Operación | VM pendiente |
| EC-28 | Historial, revisiones y CI | PR #1, PR #2 y ejecuciones referenciadas en el acta | Verificación | Activo |
