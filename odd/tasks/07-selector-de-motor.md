# ODD — SPEC 07 Selector de motor y publicación

Objetivo, alcance y criterios: `specs/07-selector-de-motor.md` (fuente de verdad, no se copia aquí).
Rama: `spec-07-selector-de-motor` (desde `main`; PR1 ya mergeada). Entrega: una PR. Verificación: `pnpm dev`, `pnpm refresh`, `pnpm build`, `pnpm preview`, revisión de `app/framework/` y `dist/app/framework/` con cada motor.

## Specs

- S1 — `spa.config.js` y `.example` con `engine: 'jquery' | 'vanilla'` y `framework.vanillaSpaCore*`.
- S2 — `src/engines/jquery/` y `src/engines/vanilla/` con `main.js` y `spa.js`; sin `src/main.js` ni `src/spa/`.
- S3 — `spa-build` con tipos/paths `engine`, `copyEngine`, `copyFrameworkVanillaSpaCore` y copia condicional.
- S4 — `spa-server` con `engine-shell.js`; `dev-server` lee `spa.config.js` y filtra el shell.
- S5 — `index.html` con bloques de motor, import maps y entry; `minifyRootIndex` filtra.
- S6 — `jsconfig`, `AGENTS.md`, `README.md` y `specs/arquitectura/01...` actualizados.
- S7 — Verificación con ambos motores y sin mezcla en `app/`/`dist/`.

## Tasks

- [x] T1 — S1 — inline — `spa.config.js` y `.example` con `engine` y `framework.vanillaSpaCore*`; `normalizeEngine()` falla con `engine inválido: "angular"...`.
- [x] T2 — S2 — inline — `src/engines/jquery/` y `src/engines/vanilla/` con `main.js` y `spa.js`; retirados `src/main.js` y `src/spa/`.
- [x] T3 — S3 — inline — `SpaBuildEngine`, paths `engine`/`vanillaSpaCore`, `copyEngine`, `copyFrameworkVanillaSpaCore`, copias condicionales, `copySpa`/`copyMain` fuera y `minifyRootIndex` filtrado.
- [x] T4 — S4 — inline — `spa-server/src/engine-shell.js` (`normalizeEngine`, `resolveEngineShell`), export `./engine-shell.js` y `dev-server` leyendo `spa.config.js`.
- [x] T5 — S5 — inline — `index.html` con bloques `@engine:jquery|vanilla` (themes, import map y entry); el crudo no se sirve.
- [x] T6 — S6 — inline — `AGENTS.md`, `README.md` y `jsconfig` (ya incluía `src` y `packages/vanilla-spa-core`); arquitectura ya describía el selector desde L2.
- [x] T7 — S7 — inline — refresh/build/dev/preview con ambos motores, sin mezcla en `app/`/`dist/`; demo jQuery sin errores de consola y fixture vanilla OK.

## Log

- L1 (2026-11-28, pedido original, verbatim): "Crea vanilla-spa-core. Ahora al tener 2 motores el framework: jquery-spa-core y vanilla-spa-core. Cuando el desarrollador utilice el framework, elegirá un motor u otro para el desarrollo, no pueden vivir juntos los dos motores. Tendrá que haber una opción o configuración para elegir uno u otro para el desarrollo."
- L2 (2026-11-28, decisión del usuario): selector en `spa.config.js` → `engine: 'jquery' | 'vanilla'` con plantillas por motor en `src/engines/` y shell con marcadores. El demo actual queda jQuery por defecto.
- L3 (2026-11-28, aclaración del usuario): `src/routes/` es compartido; `libs` es jQuery-only y en vanilla debe quedar vacío o ausente. La spec queda fuera de alcance.
- L4 (2026-11-28, entrega): PR2 encadenada sobre `spec-06-vanilla-spa-core`; al mergear PR1 se retargetea a `main`.
- L5 (2026-11-28, T1-T2): `engine: 'jquery'` en `spa.config.js` y `.example`; `framework.vanillaSpaCore`/`vanillaSpaCoreApp`; plantillas `src/engines/{jquery,vanilla}/{main,spa}.js` con `start()` y `spaLoaderContentHtml()`; retirados `src/main.js` y `src/spa/`. `node --check` OK.
- L6 (2026-11-28, T3-T5): `spa-build` gana `engine`/`vanillaSpaCore` en tipos y `buildPaths`, `copyEngine`, `copyFrameworkVanillaSpaCore` y ramas condicionales en `buildSources`/`watchTask`/exports; `minifyRootIndex` usa `resolveEngineShell`. `spa-server` publica `engine-shell.js` y `dev-server` filtra el shell con el motor de `spa.config.js`. `index.html` declara un bloque por motor. `pnpm exec gulp --tasks-simple` lista las tareas nuevas.
- L7 (2026-11-28, T6-T7): docs actualizadas. Verificación observada: `engine: 'jquery'` → `pnpm refresh` deja `app/framework/jquery-spa-core` + `spa-loading-effect` y `app/engines/jquery`; `pnpm build` refleja lo mismo en `dist/`; `pnpm preview` carga el demo con 0 errores de consola. `engine: 'vanilla'` → `app/framework/vanilla-spa-core` + `spa-loading-effect` y `app/engines/vanilla`, sin rastro de jQuery; dev sirve `app/engines/vanilla/main.js` (HTTP 200) y build/preview dejan solo vanilla; el fixture `packages/vanilla-spa-core/test/` sigue cargando con 0 errores. `engine: 'angular'` falla con `engine inválido`. Estado final: `engine: 'jquery'`, `app/` y `dist/` de jQuery. Sin commit: lo hace el usuario.
- L8 (2026-11-28, nota): el `pnpm dev` abierto antes del cambio mantiene el código viejo en memoria; hay que reiniciarlo para que Gulp copie `app/engines/<engine>/` y el servidor filtre el shell.
- L9 (2026-11-28, verificación independiente): `gentle-ai-verify` revisó S1-S7 sin bloqueadores. Aplicados sus hallazgos no bloqueantes: banners exactos en los archivos nuevos, exports condicionales de tareas del motor y `/index.html` filtrado también con `SITE_BASE` vacío. Revalidado: `pnpm refresh`, `pnpm build`, dev con base normal y vacía, y shell sin marcadores.
