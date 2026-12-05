# Scope npm, jquery-spa-core y SPA_ENGINE

Plan aprobado el 2026-11-29. Rama `chore/antonydevtech-scope-and-spa-engine`. El usuario commitea; el agente no hace el commit ni el push.

Los cinco paquetes están en `"private": true` y aún no están publicados. `jg-spa-core` en el pedido es el paquete `packages/jq-spa-core`.

## Decisiones

- Scope único: `@antonydev` pasa a `@antonydevtech` en los cinco paquetes y en cada import, import map, dependencia `workspace:*`, comentario y doc que nombre el paquete.
- El paquete jQuery queda `@antonydevtech/jquery-spa-core`. La carpeta pasa a `packages/jquery-spa-core` y el runtime a `app/framework/jquery-spa-core`. Las claves `jqSpaCore` / `copyFrameworkJqSpaCore` pasan a `jquerySpaCore` / `copyFrameworkJquerySpaCore`.
- `@antonydevtech/vanilla-spa-core` no cambia de nombre, solo de scope.
- Motor: variable `SPA_ENGINE` en `.env`. Si tiene valor, gana. Si falta o está vacía, sigue `spa.config.js` → `engine`. Un valor distinto de `jquery` o `vanilla` falla al arrancar gulp o el dev server. Cambiarla exige reiniciar `pnpm dev` y volver a correr `pnpm refresh` o `pnpm build`, porque el preview sirve el `dist/` ya filtrado.
- Esto revisa la decisión de `specs/07-selector-de-motor.md` que dejaba el motor solo en `spa.config.js`. El archivo de config sigue existiendo como default versionado. La resolución vive en `resolveConfiguredEngine()` de `packages/spa-server/src/engine-shell.js`, usado por `packages/spa-build/src/build-paths.js` y `packages/spa-server/src/dev-server.js`. `dotenv/config` ya carga antes en el gulpfile y en el dev server.

## Cómo se trabaja

- Una PR, dos commits.
- Spec: `specs/08-scope-npm-y-motor.md`. Seguimiento: `odd/tasks/08-scope-npm-y-motor.md`.
- Al cerrar cada corte se informa el mensaje de commit. El usuario revisa y commitea.

## Corte 1 — nombres

Commit: `chore: rename packages to @antonydevtech and jquery-spa-core`

- `git mv packages/jq-spa-core packages/jquery-spa-core`.
- `name` y dependencias en los cinco `packages/*/package.json`, `package.json` y `pnpm-workspace.yaml`. Después `pnpm install` para reescribir `pnpm-lock.yaml`.
- Rutas e import maps: `spa.config.js`, `spa.config.js.example`, `index.html`, `jsconfig.json`, `gulpfile.js`, tipos y tareas de `spa-build`, imports de `src/engines/jquery/`.
- Docs que citan el nombre viejo: `AGENTS.md`, `README.md`, `specs/`, `references/plan/`, `odd/tasks/`. `app/`, `dist/` y el HTML de `src/markdown-shiki/` no se editan a mano.

## Corte 2 — motor

Commit: `feat: select the SPA engine with SPA_ENGINE`

- `resolveConfiguredEngine(configEngine)` junto a `normalizeEngine`. El mensaje de error nombra `SPA_ENGINE` y `spa.config.js`.
- `build-paths.js` y `dev-server.js` dejan de leer el config en crudo.
- `.env.example` documenta la variable comentada. El `.env` local no se toca.
- `AGENTS.md`, `README.md` y el comentario de `spa.config.js.example`.

## PR

Título: `chore: npm scope @antonydevtech, jquery-spa-core and SPA_ENGINE`

Descripción:

- Los paquetes del workspace pasan de `@antonydev` a `@antonydevtech`.
- `jq-spa-core` pasa a llamarse `jquery-spa-core` en carpeta, import map y runtime.
- `SPA_ENGINE` elige `jquery` o `vanilla` y, si está definida, gana sobre `spa.config.js`.

## Verificación

No hay runner de tests (`pnpm test` es un marcador). En cada corte: `pnpm install` si cambió el lockfile, `pnpm refresh` con el motor jquery y con vanilla, y una búsqueda de `@antonydev/` y `jq-spa-core` fuera del pedido original, de esta spec y de este plan. El dev server se abre en el motor efectivo y el `index.html` servido muestra un solo import map.

Risk: none. Los paquetes son privados y el único consumidor es este repo; el cambio de contrato pedido va en el mismo corte que todas sus referencias.
