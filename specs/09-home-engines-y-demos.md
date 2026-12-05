# SPEC 09 — Home, engines y demos

> **Estado:** Implementada (pendiente de commits del usuario)
> **Depende de:** SPEC 08 (`specs/08-scope-npm-y-motor.md`)
> **Referencia:** `references/plan/plan-home-engines-y-demos.md`, `workflow/2026-11-29-prompts.txt` (Tareas de Maquetación)
> **Fecha:** 2026-11-29
> **Objetivo:** Convertir la home en una introducción al proyecto, añadir las páginas de los dos motores y agrupar las demos bajo `demos/frontend/*` y `demos/backend/*`, con navbar y footer organizados por grupos.

## Por qué existe

La home actual describe solo el plugin jQuery v5, y las 11 demos cuelgan de `stack/*`. El proyecto ya es un framework con dos motores (`jquery-spa-core` y `vanilla-spa-core`), así que la home tiene que presentar el conjunto y cada motor necesita su propia página. Navbar y footer listan todo en una sola columna larga.

## Alcance

**Entra:**

- Cambiar solo el `path` (URL) de las 11 demos, en `src/routes/route-manifest.js` y en cada `src/routes/route-*.js`. Ids, nombres de archivo y carpetas de `src/` no cambian.
- Dos rutas nuevas: `engine/jquery-spa-core` (id `jquerySpaCorePage`) y `engine/vanilla-spa-core` (id `vanillaSpaCorePage`), con su página, su descripción y su SCSS.
- Home como introducción: paquetes, elección de motor con `SPA_ENGINE`, accesos a los motores y a las demos agrupadas, y se conservan pipeline y scripts pnpm.
- El contenido del plugin jQuery que hoy vive en la home pasa a `engine/jquery-spa-core`.
- Navbar y footer en cuatro grupos: Inicio, Engines, Demos frontend, Demos backend, con rejilla responsive.
- Docs vivas con las rutas nuevas: `README.md`, `AGENTS.md`, `specs/02-spa-server.md`, `specs/04-jquery-spa-core.md`.

**Fuera de alcance:**

- Mover carpetas, renombrar ids o archivos de las demos.
- Alias o redirecciones desde `stack/*`.
- `docker/mysql/init/01-stacks.sql` y la base del VPS.
- Soporte de `libs` en vanilla, themes de jQuery UI en las páginas `engine/*`.
- Editar `app/`, `dist/` o el HTML generado de `src/markdown-shiki/` a mano.

## Mapa de rutas

| Antes | Ahora |
|---|---|
| `stack/html-page` | `demos/frontend/html5` |
| `stack/css-page` | `demos/frontend/css3` |
| `stack/javascript-page` | `demos/frontend/javascript` |
| `stack/jquery-page` | `demos/frontend/jquery` |
| `stack/jquery-ui-page` | `demos/frontend/jquery-ui` |
| `stack/react-page` | `demos/frontend/react` |
| `stack/astro-page` | `demos/frontend/astro` |
| `stack/php-page` | `demos/backend/php` |
| `stack/php-mysql-page` | `demos/backend/php-con-mysql` |
| `stack/node-express-page` | `demos/backend/node-express` |
| `stack/node-mysql-page` | `demos/backend/node-mysql` |
| (nueva) | `engine/jquery-spa-core` |
| (nueva) | `engine/vanilla-spa-core` |

## Plan de implementación

1. Rama `feat/home-engines-and-demos-routes`, esta spec, `odd/tasks/09-home-engines-y-demos.md` y `references/plan/plan-home-engines-y-demos.md`.
2. Rutas: `path` de las 11 demos y comprobación de coincidencia manifiesto/módulo.
3. Páginas `engine/*` y regeneración de `src/markdown-shiki/` con `pnpm code-highlight`.
4. Home como introducción, sin el bloque Markdown del plugin.
5. Navbar y footer agrupados.
6. Docs vivas, `pnpm refresh`, `pnpm build` y comprobación en navegador con los dos motores.

El commit lo hace el usuario, un corte por funcionalidad.

## Criterios de aceptación

- [x] Las 13 rutas del mapa existen y `path` del manifiesto coincide con `route.path` de su módulo.
- [x] Las URLs `stack/*` ya no existen y caen en la ruta 404.
- [x] `engine/jquery-spa-core` muestra el contenido del plugin v5 y su bloque Markdown. `engine/vanilla-spa-core` muestra el motor vanilla y su bloque Markdown.
- [x] La home presenta el proyecto, enlaza a los dos motores y a las 11 demos, y ya no incluye el bloque Markdown del plugin.
- [x] Navbar y footer muestran los cuatro grupos y enlazan las 13 rutas.
- [x] `pnpm code-highlight`, `pnpm refresh` y `pnpm build` terminan sin errores.
- [x] Con `SPA_ENGINE=jquery` y con `SPA_ENGINE=vanilla` se navega a las 13 rutas por menú y por recarga directa, con back/forward correcto.
- [x] `php`, `php-con-mysql`, `node-express` y `node-mysql` siguen resolviendo sus `fetch` relativos al `<base>`.
- [x] `README.md`, `AGENTS.md` y las specs citadas usan las rutas nuevas.
