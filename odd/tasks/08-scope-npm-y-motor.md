# ODD — SPEC 08 Scope npm, jquery-spa-core y SPA_ENGINE

Objetivo, alcance y criterios: `specs/08-scope-npm-y-motor.md` (fuente de verdad, no se copia aquí).
Rama: `chore/antonydevtech-scope-and-spa-engine` (desde `main`). Entrega: una PR, dos commits del usuario. Verificación: `pnpm install`, `pnpm refresh` con cada motor, búsqueda de `@antonydev/` y `jq-spa-core`.

## Specs

- S1 — Scope `@antonydevtech` en los cinco paquetes y en cada import, import map y dependencia `workspace:*`.
- S2 — `jq-spa-core` pasa a `jquery-spa-core` (carpeta, runtime `app/framework/jquery-spa-core`, claves y tarea gulp). `vanilla-spa-core` conserva el nombre.
- S3 — Docs vivas (`AGENTS.md`, `README.md`, `specs/`, `references/plan/`, `odd/tasks/`) y `pnpm-lock.yaml` alineados. `app/` y `dist/` salen de `pnpm refresh`, no se editan a mano.
- S4 — `SPA_ENGINE` gana sobre `spa.config.js` → `engine` cuando tiene valor. Vacía o ausente: manda el config. Valor inválido: `engine inválido` nombrando `SPA_ENGINE` y `spa.config.js`.
- S5 — `resolveConfiguredEngine()` es el único sitio que aplica esa regla, desde `build-paths.js` y `dev-server.js`.
- S6 — `.env.example` documenta `SPA_ENGINE` comentada. El `.env` local no se toca.
- S7 — `pnpm refresh` con jquery y con vanilla publica un solo motor y el shell servido tiene un solo import map.

## Tasks

- [x] T1 — S1 S2 S3 — inline — renombre de scope y de `jquery-spa-core`, lockfile e import maps.
- [x] T2 — S4 S5 S6 — inline — `resolveConfiguredEngine` y docs de `SPA_ENGINE`.
- [x] T3 — S7 — inline — `pnpm refresh` con los dos motores. `SPA_ENGINE=jquery` publica `app/framework/jquery-spa-core` + `spa-loading-effect`. Sin la variable, `engine: 'vanilla'` publica `vanilla-spa-core` + `spa-loading-effect`. El HTML servido tiene un solo import map. `SPA_ENGINE=angular` falla al cargar gulp. El demo de cada motor abre en el navegador con 0 errores de la página.

## Log

- L1 (2026-11-29, pedido original, verbatim): "Necesito que los packages y todas sus referencias pasen de @antonydev a @antonydevtech que es el nombre de mi usuario en npm: https://www.npmjs.com/~antonydevtech. el paquete de jg-spa-core se llame jquery-spa-core. el de vanilla-spa-core se deja como esta. Utilizar variable de entorno para cambiar de motor. Admito sugerencias. Utiliza la metodologia ODD. crear las specs dentro de la carpeta specs. Siempre crear una rama, decir el nombre del commit y nombre y descripcion de la PR. cuando termines una funcionalidad me dices el nombre del commit, yo reviso y commiteo. el plan que generes lo metes en references/"
- L2 (2026-11-29, decisión): `jg-spa-core` es `jq-spa-core`. `SPA_ENGINE` en `.env` pisa `spa.config.js` → `engine`. El config sigue como default versionado. Rama `chore/antonydevtech-scope-and-spa-engine`. El usuario commitea. Commits previstos: `chore: rename packages to @antonydevtech and jquery-spa-core` y `feat: select the SPA engine with SPA_ENGINE`.
- L3 (2026-11-29, verificación): `pnpm install` reescribe el lockfile a `@antonydevtech/*`. `pnpm refresh` con `SPA_ENGINE=jquery` deja `app/framework/jquery-spa-core` y `app/engines/jquery`. Sin la variable, y con `engine: 'vanilla'`, deja `vanilla-spa-core` y `app/engines/vanilla`. El HTML de `http://localhost:9876/framework-spa-with-jquery-and-vanilla/` tiene un solo import map. `SPA_ENGINE=angular` lanza `engine inválido` nombrando `SPA_ENGINE` y `spa.config.js`. El navegador carga los dos motores con 0 errores de la página. `app/` queda en vanilla, igual que `spa.config.js`. Sin commit.
