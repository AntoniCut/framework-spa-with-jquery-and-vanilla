# Home, engines y demos

Plan aprobado el 2026-11-29. Rama `feat/home-engines-and-demos-routes`. El usuario commitea; el agente no hace el commit ni el push.

Spec: `specs/09-home-engines-y-demos.md`. Seguimiento: `odd/tasks/09-home-engines-y-demos.md`.

## Decisiones ya tomadas

- Las páginas `stack/*` cambian **solo la URL** (`path` en `src/routes/route-manifest.js` y en cada `src/routes/route-*.js`). Carpetas, ids (`htmlPage`, ...) y nombres de archivo no se tocan.
- Rama, spec y commits siguen el flujo del usuario: rama nueva, spec en `specs/`, plan en `references/plan/`, el agente da nombre de commit y de PR, el usuario commitea.

## Supuestos

- Clasificación: frontend = html5, css3, javascript, jquery, jquery-ui, react, astro. Backend = php, php-con-mysql, node-express, node-mysql.
- El slug de `php-con-mySql` va en minúsculas: `php-con-mysql`.
- "No sea todo una línea" = navbar y footer agrupados en bloques (Inicio, Engines, Demos frontend, Demos backend) en rejilla de varias columnas, no una sola columna larga. El HTML nuevo va multilínea con las convenciones del repo.
- Las URLs viejas `stack/*` pasan a la ruta 404 (sin alias). Un alias exigiría módulos de ruta duplicados porque `path` del manifiesto y `route.path` deben coincidir.
- Las páginas `engine/*` siempre aparecen en el menú, sea cual sea `SPA_ENGINE`; son documentación y no usan jQuery.
- `docker/mysql/init/01-stacks.sql` no se toca (es dato de demo de la tabla `stacks`; la BD del VPS no se resiembra).
- `home-demo.html` y `home.cjs.js` / `home.esm.js` (demo de scripts) se mantienen en la home.

## Mapa de rutas

- `engine/jquery-spa-core` (id `jquerySpaCorePage`, módulo `route-jquery-spa-core-page.js`)
- `engine/vanilla-spa-core` (id `vanillaSpaCorePage`, módulo `route-vanilla-spa-core-page.js`)
- `demos/frontend/html5`, `css3`, `javascript`, `jquery`, `jquery-ui`, `react`, `astro`
- `demos/backend/php`, `php-con-mysql`, `node-express`, `node-mysql`

## Cambios por área

1. **Rutas** (`src/routes/`): reescribir `path` de las 11 demos en el manifiesto y en cada módulo; añadir las 2 entradas `engine/*`. `generate-markdown-shiki.js` descubre los `route-*.js` solo.
2. **Páginas engine** (nuevas, mismo patrón que `stack/html`):
    - `src/pages/engine/<engine>/<engine>-page.html`, `src/pages-components/engine/<engine>/<engine>-description.html`, `src/scss/pages/engine/<engine>-page.scss`.
    - jQuery: se mueve aquí el contenido del plugin hoy en `src/pages-components/home-description.html` (clases `home-page__*` pasan a `jquery-spa-core-page__*`) y el bloque Markdown de `jquery.spa-with-method-load-from-jquery.js`.
    - Vanilla: contenido nuevo basado en `packages/vanilla-spa-core/src/spa-loader-content-html.js` y `specs/06-vanilla-spa-core.md` (carga con `fetch` + `DOMParser`, sin `innerHTML`, View Transitions, `AbortController`, `libs` ignorado) y bloque Markdown de ese archivo.
    - Favicons: `jquery-icon.svg` y `javascript-icon.svg`. Sin themes de jQuery UI en el layout, como la home.
3. **Home** (`src/pages/home.html`, `src/pages-components/home-description.html`, `src/routes/route-home.js`, `src/scss/pages/home.scss`): introducción al monorepo y sus paquetes `@antonydevtech/*`, tarjetas hacia los 2 engines (con explicación de `SPA_ENGINE`), tarjetas hacia las demos agrupadas en frontend y backend, y se conserva la sección de pipeline y scripts pnpm. Se quita el bloque Markdown del plugin de la home.
4. **Navbar** (`src/components/layout/layout-navbar.html`, `src/scss/components/layout/_layout-navbar.scss`): 4 secciones; `.navbar__nav` pasa de columna única a rejilla responsive reutilizando los mixins existentes; acentos `navbar__item--jquery-spa-core` y `--vanilla-spa-core`.
5. **Footer** (`src/components/layout/layout-footer.html`, `src/scss/components/layout/_layout-footer.scss`): listas separadas Proyectos, Engines, Demos frontend, Demos backend; `.footer__main` sube a 4 columnas en desktop.
6. **Docs vivas**: tabla de rutas y párrafos de `README.md`, rutas citadas en `AGENTS.md`, y menciones en `specs/02-spa-server.md` y `specs/04-jquery-spa-core.md`.

## Cómo se trabaja

- Rama: `feat/home-engines-and-demos-routes`.
- Commits (uno por funcionalidad, los hace el usuario):
    1. `refactor(routes): move stack demos under demos/frontend and demos/backend`
    2. `feat(pages): add jquery-spa-core and vanilla-spa-core engine pages`
    3. `feat(home): turn the home into a project introduction`
    4. `feat(layout): group navbar and footer by engine and demos`
- PR: título `feat: project intro home, engine pages and grouped demo routes`. Descripción: qué cambia en URLs (tabla viejo a nuevo), páginas nuevas, home, navbar/footer, y nota de que `stack/*` ya no responde.
- El orden importa: el commit 3 depende del 2 (el contenido del plugin se mueve, no se pierde).

## Verificación

- Script puntual (no versionado) que compruebe que `path` del manifiesto y de cada módulo coinciden en las 13 rutas.
- `pnpm code-highlight`, `pnpm refresh`, `pnpm build` sin errores.
- En navegador, con `SPA_ENGINE=jquery` y luego `vanilla`: las 13 rutas por menú y por recarga directa, back/forward, y las 4 demos con API resolviendo sus `fetch` relativos al `<base>`.
- Navbar y footer en móvil, tablet y desktop.

Risk: item 3 (las URLs públicas `stack/*` dejan de existir; es el cambio pedido, sin alias).
