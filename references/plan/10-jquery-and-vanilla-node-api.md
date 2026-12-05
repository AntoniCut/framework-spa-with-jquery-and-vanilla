# Plan — API `jquery-and-vanilla-node-api`

## Contexto

- `api/` es hoy el paquete `jquery-node-api`: `GET /health`, `POST /mysql/query`, `GET/POST /tasks` y `DELETE /tasks/:id`.
- En el VPS conviven `javascript-node-api` (3100) y `jquery-node-api` (3200). El primero pertenece a otro proyecto; el 3200 también sirve el sitio v5 de `jquery.antonydev.tech`.
- Este framework sirve los motores `jquery` y `vanilla`, y sus demos consumen `{SITE_BASE}/api` con rutas relativas al `<base>`.

## Decisiones

- Evolucionar `api/` en este monorepo, sin duplicar paquete ni runtime.
- Mantener el contrato actual. Una sola instancia sirve a los dos motores.
- Publicar en `127.0.0.1:3300`, service `jquery-and-vanilla-node` y path `/opt/jquery-and-vanilla-node-api`.
- Dejar intacto el `jquery-node` legado del 3200 y el `javascript-node-api` del 3100.
- Usar la base `jquery_mis_plugins_spa` y las mismas claves `MYSQL_*`.
- Cubrir los routers con `node:test`, sin dependencias nuevas.
- Mover todos los planes a `references/plan/`.

## Archivos

| Archivo | Cambio |
|---|---|
| `api/package.json` | Nombre `jquery-and-vanilla-node-api`, descripción y script `test` |
| `api/src/app.js` | Nuevo. `createApp()` con routers y manejo de errores JSON |
| `api/src/server.js` | Bootstrap sobre `createApp()`; puerto por defecto 3300 |
| `api/src/mysql-query.js` | Health responde `service: 'jquery-and-vanilla-node-api'` |
| `api/.env.example` | `API_PORT=3300` y path nuevo |
| `api/test/api.test.js` | Nuevo. Health, tasks, validación MySQL, 405 y JSON inválido |
| `package.json` | `test` delega en el API |
| `infra/systemd/jquery-and-vanilla-node.service` | Nuevo. Unit del 3300 |
| `infra/provision/provision-jquery-and-vanilla-node-api.sh` | Nuevo. Provision del 3300 |
| `infra/nginx/mis-frameworks-spa.antonydev.tech-api.conf` | `proxy_pass` a `127.0.0.1:3300` |
| `deploy.sh` | Package, path y service nuevos; archivo ignorado, no viaja en la PR |
| `README.md`, `AGENTS.md`, `infra/README.md`, `infra/php-fpm/notas-php-fpm.md` | Nombres, puerto y convivencia con el legado |
| `src/pages-components/stack/node-*` | Copia visible: `jquery-and-vanilla-node` |
| `src/markdown-shiki/pages/node-mysql/node-mysql-page-server-js.html` | Regenerado con `pnpm code-highlight` |

## Pasos

1. Crear la rama `feat/jquery-and-vanilla-node-api`, la spec, el ODD y este plan. Mover los cuatro planes existentes a `references/plan/` y actualizar enlaces.
2. Renombrar el paquete, extraer `api/src/app.js`, ajustar `api/src/server.js`, el health y `api/.env.example`.
3. Agregar `api/test/api.test.js` y los scripts `test`; ejecutar `pnpm --filter jquery-and-vanilla-node-api test`.
4. Agregar unit y provision nuevos, cambiar nginx a 3300 y actualizar `deploy.sh` local.
5. Actualizar docs, copias de las demos y regenerar Shiki; correr `pnpm code-highlight`, `pnpm build` y las demos con los dos motores.
6. Cerrar la spec con la verificación observada y los commits del usuario.

## Verificación

- `pnpm install`
- `pnpm --filter jquery-and-vanilla-node-api test`
- `node api/src/server.js` y `curl -s http://127.0.0.1:3300/health`
- `curl -s http://127.0.0.1:3300/tasks`
- `POST /mysql/query` con SQL de escritura para validar el rechazo sin tocar la base
- `pnpm dev` y navegar `demos/backend/node-express` y `demos/backend/node-mysql` con `SPA_ENGINE=jquery` y `SPA_ENGINE=vanilla`
- `pnpm code-highlight`, `pnpm build`, `node --check` de los JS tocados
- En el VPS: `curl 127.0.0.1:3300/health`, `nginx -t`, reload y verificación pública

## Cutover y rollback

1. Ejecutar el provision nuevo en el VPS.
2. Desplegar y verificar `curl 127.0.0.1:3300/health`.
3. Copiar el snippet de nginx con `proxy_pass` a 3300, `nginx -t` y reload.
4. Verificar `{SITE_BASE}/api/health`.
5. Rollback: volver el snippet a 3200 y recargar; el `jquery-node` legado sigue corriendo.

## Commits propuestos

| # | Mensaje | Contenido |
|---|---|---|
| 1 | `chore(references): move project plans into references/plan` | Spec 10, ODD 10, plan 10 y los cuatro planes movidos |
| 2 | `feat(api): rename the runtime to jquery-and-vanilla-node-api` | Paquete, `createApp()`, health, puerto, env y tests |
| 3 | `feat(infra): serve the API on port 3300` | Unit, provision, nginx y `deploy.sh` local |
| 4 | `docs(api): update live docs and regenerate Shiki` | README, AGENTS, infra, copias de páginas y Shiki |

El agente no commitea: deja el diff y el mensaje, y el usuario revisa y commitea cada unidad.

## PR propuesta

**Título:** `feat(api): unify jQuery and vanilla runtime as jquery-and-vanilla-node-api`

**Descripción:**

```md
## Qué
Renombra el API Node del repo a `jquery-and-vanilla-node-api` y lo publica en el puerto 3300, manteniendo el contrato actual.

## Por qué
Este framework sirve los motores jQuery y vanilla y sus demos no deben depender de `javascript-node-api` ni de `jquery-node-api`.

## Cambios
- Paquete, health, puerto por defecto y `createApp()`.
- Tests de integración con `node:test`.
- Unit systemd, provision y proxy nginx al 3300; el servicio legado queda intacto.
- Docs, planes en `references/plan/` y Shiki regenerado.

## Verificación
- `pnpm --filter jquery-and-vanilla-node-api test`
- `curl 127.0.0.1:3300/health`
- `pnpm dev` + demos node-express/node-mysql
- `pnpm build`

## Riesgos
- Cutover de nginx: desplegar el 3300 antes del reload; rollback a 3200.
- `deploy.sh` es local/ignorado: el cambio de path no viaja en la PR.
```

## Riesgos y secretos

- Nginx apuntando al 3300 antes de que el servicio esté desplegado: verificar el health local antes del reload.
- Puerto 3300 ocupado: comprobar con `ss -ltnp`.
- Tests con estado compartido de tasks: un solo archivo secuencial.
- Shiki desfasado: regenerar y revisar el diff.
- Sin credenciales reales en docs ni tests; `.env*` sigue ignorado; el `.env` de producción va `640 root:www-data` y no se imprime.
