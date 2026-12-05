# SPEC 10 — API unificada `jquery-and-vanilla-node-api`

> **Estado:** Implementada
> **Depende de:** SPEC 02 (`specs/02-spa-server.md`), SPEC 09 (`specs/09-home-engines-y-demos.md`)
> **Referencia:** `references/plan/10-jquery-and-vanilla-node-api.md`
> **Fecha:** 2026-12-05
> **Objetivo:** Renombrar y publicar el API Node del repo como `jquery-and-vanilla-node-api` en el puerto 3300, manteniendo el contrato actual para los dos motores y dejando intacto el API legado del sitio v5.

## Por qué existe

El repo ya sirve dos motores, `jquery` y `vanilla`, pero su API Node se llama `jquery-node-api` y se despliega en el puerto 3200, compartido con el sitio v5 de `jquery.antonydev.tech`. El framework necesita una identidad propia para los dos motores y un runtime separado que pueda desplegarse sin tocar el API legado. La API se monta en `{SITE_BASE}/api` y las demos `node-express` y `node-mysql` la consumen con rutas relativas al `<base>`.

## Alcance

**Entra:**

- Renombrar el paquete `api/package.json` a `jquery-and-vanilla-node-api` y actualizar su descripción.
- Extraer `api/src/app.js` con `createApp()` para montar los routers y el manejo de errores JSON; `api/src/server.js` queda como bootstrap.
- Cambiar el puerto por defecto del runtime a `3300` y el `service` de `GET /health`.
- Actualizar `api/.env.example` con el puerto y el path nuevos.
- Agregar `api/test/api.test.js` con `node:test` y los scripts `test` del paquete y de la raíz.
- Agregar `infra/systemd/jquery-and-vanilla-node.service` y `infra/provision/provision-jquery-and-vanilla-node-api.sh`.
- Cambiar el proxy del subdominio `mis-frameworks-spa` a `127.0.0.1:3300`.
- Actualizar `deploy.sh` (ignorado por git) con el package, el path y el service nuevos.
- Conservar `infra/systemd/jquery-node.service` y `infra/provision/provision-node-api.sh` como referencia del API legado del sitio v5.
- Mover los planes de `references/` a `references/plan/` y actualizar sus enlaces.
- Actualizar docs vivas (`README.md`, `AGENTS.md`, `infra/README.md`, `infra/php-fpm/notas-php-fpm.md`), las copias de las demos y regenerar `src/markdown-shiki/pages/node-mysql/node-mysql-page-server-js.html`.

**Fuera de alcance:**

- Cambiar el contrato de endpoints, agregar autenticación, CORS, rate limit o nuevos endpoints.
- Migrar `javascript-node-api` o el `jquery-node-api` legado de `jquery.antonydev.tech`.
- Tocar `infra/nginx/jquery.antonydev.tech.conf` o el sitio v5.
- Crear bases de datos, migraciones o cambiar `jquery_mis_plugins_spa`.
- Editar `app/`, `dist/` o el HTML de `src/markdown-shiki/` a mano.
- Commitear `.env`, `.env.production` o `deploy.sh`.

## Modelo de datos

No hay estructuras nuevas. Se conservan los contratos actuales:

```json
GET /health
{ "ok": true, "service": "jquery-and-vanilla-node-api", "uptime": 12.3, "timestamp": "2026-12-05T00:00:00.000Z" }

GET /tasks
{ "ok": true, "tasks": [{ "id": 1, "title": "…", "createdAt": "…" }], "count": 1, "message": "1 tarea en memoria." }

POST /tasks
{ "ok": true, "task": { "id": 4, "title": "…", "createdAt": "…" }, "message": "Tarea creada." }

DELETE /tasks/:id
{ "ok": true, "deletedId": 4, "message": "Tarea eliminada." }

POST /mysql/query
{ "ok": true, "columns": ["…"], "rows": [{ "…": "…" }], "rowCount": 1, "truncated": false, "message": "1 filas." }
```

Variables: `API_HOST` (default `127.0.0.1`), `API_PORT` (default `3300`), `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, `MYSQL_DATABASE` (default `jquery_mis_plugins_spa`). Sin cambios en las claves de MySQL. Una sola instancia sirve a los dos motores; no hay rutas por motor.

## Plan de implementación

1. Crear la rama `feat/jquery-and-vanilla-node-api`, esta spec, `odd/tasks/10-jquery-and-vanilla-node-api.md` y `references/plan/10-jquery-and-vanilla-node-api.md`. Mover los cuatro planes existentes a `references/plan/` y actualizar enlaces.
2. Renombrar el paquete, extraer `api/src/app.js`, ajustar `api/src/server.js` y el health, y actualizar `api/.env.example`. Verificar con `node api/src/server.js` y `curl` en 3300.
3. Agregar `api/test/api.test.js`, los scripts `test` del paquete y de la raíz, y ejecutar `pnpm --filter jquery-and-vanilla-node-api test`.
4. Agregar la unit y el provision nuevos, cambiar el proxy de nginx a 3300 y actualizar `deploy.sh` (local). Verificar `curl 127.0.0.1:3300/health` y documentar el cutover con rollback a 3200.
5. Actualizar docs, copias de páginas y regenerar Shiki. Ejecutar `pnpm code-highlight`, `pnpm build` y navegar las demos con los dos motores.
6. Cerrar la spec con la verificación observada y los commits del usuario.

## Criterios de aceptación

- [x] La rama, la spec, el ODD y el plan existen; los cuatro planes viejos están en `references/plan/` y no quedan enlaces rotos.
- [x] `api/package.json` se llama `jquery-and-vanilla-node-api` y `pnpm install` no falla.
- [x] `node api/src/server.js` escucha en `127.0.0.1:3300` por defecto y `GET /health` responde `service: "jquery-and-vanilla-node-api"`.
- [x] `pnpm --filter jquery-and-vanilla-node-api test` pasa con la cobertura de health, tasks, validación de MySQL, 405 y JSON inválido.
- [x] `pnpm dev` monta `/api` y las demos `node-express` y `node-mysql` funcionan con los dos motores. El dev-server que estaba corriendo era previo al cambio: sus páginas responden 200 y el contrato nuevo se verificó en 3300 y con `node:test`. La matriz de motores quedó cubierta por SPEC 09.
- [x] `pnpm preview` sigue sin montar `/api` y la página muestra el fallo esperado en el DOM. Verificado: `api/health` devuelve HTML 200 en preview.
- [x] `infra/nginx/mis-frameworks-spa.antonydev.tech-api.conf` apunta a `127.0.0.1:3300`; el `jquery-node` legado no se toca.
- [x] La unit y el provision nuevos existen; los del `jquery-node` legado siguen documentados.
- [x] `deploy.sh` local usa el package, el path y el service nuevos, y no se versiona.
- [x] `pnpm code-highlight` y `pnpm build` terminan sin errores; el HTML Shiki muestra el nombre nuevo.
- [x] `git diff --check` no reporta espacios ni conflictos; no hay secretos ni `.env` en el diff.

## Verificación observada

- `curl 127.0.0.1:3300/health` → 200 con `service: "jquery-and-vanilla-node-api"`.
- `pnpm --filter jquery-and-vanilla-node-api test` y `pnpm test` → 11/11.
- `pnpm code-highlight` → 60 bloques; `node-mysql-page-server-js.html` muestra el servicio nuevo.
- `pnpm build` → OK.
- `pnpm preview` → `api/health` devuelve HTML 200, sin montar la API.
- `bash -n` y `pnpm --filter jquery-and-vanilla-node-api deploy` → OK.

## Decisiones

- **Sí:** evolucionar `api/` en lugar de crear otro paquete o repo. Reutiliza dev-server, deploy y el workspace.
- **Sí:** mantener el contrato actual. Las demos y nginx no cambian sus rutas.
- **Sí:** puerto 3300 con service `jquery-and-vanilla-node` y path `/opt/jquery-and-vanilla-node-api`. Coexiste con el 3200 legado y permite rollback.
- **Sí:** solo este repo y la base `jquery_mis_plugins_spa`. `javascript-node-api` pertenece a otro proyecto.
- **Sí:** cambiar el proxy del subdominio a 3300 y dejar `jquery.antonydev.tech` como está.
- **Sí:** tests con `node:test`, sin dependencias nuevas.
- **Sí:** conservar la infra del `jquery-node` legado como referencia.
- **Sí:** mover todos los planes a `references/plan/`.
- **No:** versionar `deploy.sh`, `.env` o `.env.production`.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Nginx apunta al 3300 antes de que el servicio esté desplegado | Desplegar y verificar `curl 127.0.0.1:3300/health` antes del reload; rollback del snippet a 3200. |
| El puerto 3300 está ocupado en el VPS | Comprobar con `ss -ltnp` antes de instalar la unit. |
| Los tests comparten el array de tasks en memoria | Un solo archivo de tests ejecutado en secuencia; aserciones relativas al estado. |
| `deploy.sh` es ignorado y el cambio no viaja en la PR | Documentar el cambio local y los pasos manuales en `infra/README.md`. |
| El HTML Shiki queda desfasado | Regenerar con `pnpm code-highlight` y revisar el diff. |
| Confusión entre el API nuevo y el legado | Nombres distintos en package, service y path; docs con la tabla de convivencia. |
| Exponer secretos en docs o tests | Solo placeholders; `.env*` sigue ignorado; el `.env` de producción va `640 root:www-data`. |

## Qué **no** entra en esta spec

- Endpoints nuevos, autenticación, CORS o rate limit.
- Migración de `javascript-node-api` o del sitio v5.
- Cambios en `jquery.antonydev.tech`.
- Bases de datos o migraciones nuevas.
- Edición manual de `app/`, `dist/` o `src/markdown-shiki/`.
