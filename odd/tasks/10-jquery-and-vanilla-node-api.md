# ODD — SPEC 10 API jquery-and-vanilla-node-api

Objetivo, alcance y criterios: `specs/10-jquery-and-vanilla-node-api.md` (fuente de verdad, no se copia aquí).
Rama: `feat/jquery-and-vanilla-node-api` (desde `main`). Entrega: una PR, commits del usuario. Verificación: tests `node:test`, `curl` en 3300, demos en `pnpm dev`, `pnpm code-highlight` y `pnpm build`.

## Specs

- S1 — Renombrar `api/` a `jquery-and-vanilla-node-api` y publicar el runtime en el puerto 3300 con service y path nuevos. El `jquery-node` legado del 3200 queda intacto.
- S2 — Mantener el contrato actual de `/health`, `/mysql/query` y `/tasks`, con una sola instancia para los dos motores.
- S3 — Extraer `createApp()` y cubrir health, tasks, validación de MySQL, 405 y JSON inválido con `node:test`.
- S4 — Actualizar la infraestructura de este repo al 3300 (unit, provision, nginx, `deploy.sh` local) y conservar la del `jquery-node` legado.
- S5 — Actualizar docs vivas, copias de las demos y Shiki; mover los planes a `references/plan/`.

## Tasks

- [x] T1 — S1, S2 — inline — rama, spec, ODD, plan y movimiento de planes. Rama `feat/jquery-and-vanilla-node-api` desde `main` limpio. `specs/10-jquery-and-vanilla-node-api.md`, `odd/tasks/10-jquery-and-vanilla-node-api.md` y `references/plan/10-jquery-and-vanilla-node-api.md` creados. Los cuatro planes movidos a `references/plan/`; enlaces de `AGENTS.md`, `README.md`, specs 08/09, `odd/tasks/08` y los planes actualizados. `git diff --check` limpio. Commits `167da20` (movimientos) y `6774175` (spec, ODD y plan).
- [x] T2 — S1, S2 — inline — paquete, `app.js`, `server.js`, health y `.env.example`. Paquete renombrado, `createApp()` extraído, puerto 3300 y health nuevo. `api/.env.example` con 3300 y el path nuevo. Verificado con `node --check` y `curl` en 3300 (health, tasks y rechazo de SQL de escritura). `pnpm install` sin cambios de lockfile. Commit `1d5ab3c`.
- [x] T3 — S3 — inline — tests y scripts. `api/test/api.test.js` con `node:test`: health, tareas (listar, crear, validar, eliminar, 404/400), 405, validación de MySQL y JSON inválido. `pnpm --filter jquery-and-vanilla-node-api test` y `pnpm test` pasan con 11 tests y 0 fallos. Scripts `test` en `api/package.json` y en la raíz. Sin commit.
- [ ] T4 — S4 — inline — unit, provision, nginx y `deploy.sh`.
- [ ] T5 — S5 — inline — docs, Shiki y verificación final.

## Log

- L1 (2026-12-05, pedido original, verbatim):

```text
-  Necesito crear una API que consuma mi proyecto para asi no utilizar las de:
   -  javascript-node-api
   -  jquery-node-api
-  la api se va a llamar jquery-and-vanilla-node-api.
-  Utiliza la metodologia ODD.
-  crear las specs dentro de la carpeta specs.
-  Siempre crear una rama.
-  decir el nombre del commit y nombre y descripcion de la PR, cuando termines la implementación.
-  cuando termines una funcionalidad me dices el nombre del commit, yo reviso el diff y commiteo.
-  crea una carpeta en references/ llamada plan/ donde se meten todos los planes de este proyecto.
-  ante cualquier duda,, o implementación de riesgo, PREGUNTAME !!!.
-  Cuidado de, exponer secretos, variables de entorno, etc.
```

- L2 (2026-12-05, decisiones): evolucionar `api/`; mismo contrato; puerto 3300; solo este repo con `jquery_mis_plugins_spa`; nginx del subdominio a 3300; tests con `node:test`; conservar infra legada; mover todos los planes a `references/plan/`.
- L3 (2026-12-05, artefactos): rama `feat/jquery-and-vanilla-node-api` creada desde `main` limpio. Spec, ODD y plan 10 escritos; los cuatro planes movidos con `git mv` a `references/plan/` y los enlaces actualizados. `git diff --check` sin errores. Sin commit; el usuario revisa y commitea.
- L4 (2026-12-05, T2 verificado): `api/package.json` es `jquery-and-vanilla-node-api`; `api/src/app.js` exporta `createApp()`; `server.js` arranca con `createApp()` y el puerto por defecto es 3300; el health responde `jquery-and-vanilla-node-api`. `node --check` OK; `curl` en 3300: health 200, tasks 200 y SQL de escritura 400. `pnpm install` sin cambios de lockfile. `api/.env.example` sigue con 3200 y el path legado: la regla de permisos bloquea la edición de `.env.*`; pendiente de autorización. Sin commit.
- L5 (2026-12-05, T2 cerrado): el usuario actualizó `api/.env.example` con `API_PORT=3300` y el path `/opt/jquery-and-vanilla-node-api/.env`; la clave sigue siendo un placeholder. T2 queda completo. Sin commit.
- L6 (2026-12-05, T3 verificado): `api/test/api.test.js` con 11 tests; `pnpm --filter jquery-and-vanilla-node-api test` y `pnpm test` pasan (11/11). Scripts `test` agregados en el paquete y en la raíz. `git diff --check` limpio. Sin commit.
- L7 (2026-12-05, commits del usuario): T1 en `167da20` y `6774175`; T2 en `1d5ab3c`.
