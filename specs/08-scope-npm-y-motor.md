# SPEC 08 — Scope npm, jquery-spa-core y SPA_ENGINE

> **Estado:** Implementada, pendiente de commit del usuario
> **Depende de:** SPEC 07 (`specs/07-selector-de-motor.md`)
> **Referencia:** `references/plan/plan-scope-npm-y-motor.md`, `spa.config.js`, `packages/spa-server/src/engine-shell.js`
> **Fecha:** 2026-11-29
> **Objetivo:** Publicar el workspace bajo el scope `@antonydevtech`, llamar al motor jQuery `jquery-spa-core`, y elegir el motor con `SPA_ENGINE` por encima de `spa.config.js`.

## Por qué existe

Los cinco paquetes siguen en `"private": true` y el `name` local es `@antonydev/*`. La cuenta de npm es `antonydevtech`. El paquete jQuery se llama `jq-spa-core` y el runtime copia a `app/framework/jq-spa-core/`. El motor se elige solo en `spa.config.js` (decisión de SPEC 07). Esta spec fija el nombre de npm antes de la primera publicación y deja el cambio de motor en `.env`.

## Alcance

**Entra:**

- Scope `@antonydevtech` en `@antonydevtech/spa-server`, `@antonydevtech/spa-build`, `@antonydevtech/spa-loading-effect`, `@antonydevtech/jquery-spa-core` y `@antonydevtech/vanilla-spa-core`.
- Carpeta `packages/jquery-spa-core`, runtime `app/framework/jquery-spa-core`, claves `jquerySpaCore` / `jquerySpaCoreApp` y tarea `copyFrameworkJquerySpaCore`.
- `vanilla-spa-core` conserva el nombre; solo cambia el scope.
- Tipos `JquerySpaCoreStartOptions` y `SpaBuildPathsJquerySpaCore`. Archivos `jquery-spa-core-start.d.js` y `jquery-spa-core-package.d.ts`.
- `SPA_ENGINE` en `.env`. Si el valor, ya recortado, no está vacío, gana. Si falta o está vacío, manda `spa.config.js` → `engine`. Otro valor falla al cargar gulp o el dev server.
- Un solo helper, `resolveConfiguredEngine()`, en `packages/spa-server/src/engine-shell.js`, usado por `build-paths.js` y `dev-server.js`.
- Docs vivas: `AGENTS.md`, `README.md`, `spa.config.js.example`, `.env.example`, `specs/`, `references/plan/`, `odd/tasks/`.

**Fuera de alcance:**

- Quitar `"private": true`, subir versión o publicar en npm.
- Cambiar `src/routes/` más allá del path del paquete renombrado.
- Elegir el motor en caliente, sin reiniciar `pnpm dev`.
- `api/`, deploy, Nginx y MySQL.
- Editar `app/`, `dist/` o el HTML generado de `src/markdown-shiki/` a mano.

## Modelo de datos

```js
// .env — comentada en .env.example para no pisar el config al copiar la plantilla
// SPA_ENGINE=vanilla

// spa.config.js — default versionado cuando SPA_ENGINE no tiene valor
engine: 'jquery', // 'jquery' | 'vanilla'

// resolución
resolveConfiguredEngine(configEngine)
// SPA_ENGINE con texto → ese valor; si no → configEngine; luego normalizeEngine()
```

## Plan de implementación

1. Rama `chore/antonydevtech-scope-and-spa-engine`, esta spec, `odd/tasks/08-scope-npm-y-motor.md` y `references/plan/plan-scope-npm-y-motor.md`.
2. Renombrar carpeta, scope, import maps, claves y docs. `pnpm install` reescribe el lockfile.
3. `resolveConfiguredEngine` y documentación de `SPA_ENGINE`.

El commit lo hace el usuario, un corte por funcionalidad.

## Criterios de aceptación

- [x] Los `package.json` del workspace y la raíz usan `@antonydevtech/*`. `jq-spa-core` no queda como nombre de paquete, carpeta, import map ni destino `app/framework/`.
- [x] `vanilla-spa-core` sigue llamándose así, con scope `@antonydevtech`.
- [x] `pnpm install` deja el lockfile resolviendo los nombres nuevos.
- [x] Con `SPA_ENGINE` vacío o ausente, el motor es `spa.config.js` → `engine`.
- [x] `SPA_ENGINE=jquery` y `SPA_ENGINE=vanilla` ganan sobre el config. Otro valor lanza `engine inválido` y el mensaje nombra `SPA_ENGINE` y `spa.config.js`.
- [x] `pnpm refresh` con cada motor publica solo ese framework. El `index.html` servido tiene un solo import map.
- [x] Cambiar el motor exige reiniciar `pnpm dev` y volver a generar `app/` o `dist/`. Queda escrito en `AGENTS.md` y `README.md`.

## Decisiones

- **Sí:** scope `@antonydevtech`, el de la cuenta https://www.npmjs.com/~antonydevtech.
- **Sí:** el paquete jQuery se llama `jquery-spa-core`. `vanilla-spa-core` no se renombra.
- **Sí:** `SPA_ENGINE` override. `spa.config.js` sigue siendo el default versionado. Revisa la decisión de SPEC 07 que dejaba el motor solo en el config.
- **Sí:** la variable va comentada en `.env.example`. El `.env` local no se reescribe.
- **No:** publicar en este corte.
- **No:** borrar `engine` de `spa.config.js`.
- **No:** dos shells ni cambio de motor en caliente.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| Un import se queda en `@antonydev/` | Búsqueda al cerrar el corte y `pnpm install`. |
| El banner de un archivo tocado pierde la longitud | Se reescribe el banner de esos archivos. |
| `SPA_ENGINE` se lee antes de `dotenv` | Gulp y el dev server ya importan `dotenv/config` antes. |
| Preview sirve un `dist/` del motor anterior | Hay que volver a correr `pnpm build` tras cambiar el motor. |

## Qué **no** entra en esta spec

- La publicación npm de `spa-loading-effect` (sigue en `references/plan/publicar-spa-loading-effect-en-npm.md`).
- Modularizar `actionNavbar()` o `changeThemesJQueryUI()`.
- Un wizard `npx` de creación de proyecto.
