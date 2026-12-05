# Workspace fábrica + apps

> Estado: propuesta de estructura objetivo. No implementado.
> Fecha: 2026-11-28
> Contexto: SPEC 06 (vanilla-spa-core), SPEC 07 (selector de motor) y la decisión de no duplicar el repo completo.

## Objetivo

Separar el **producto** del **motor** sin volver a la duplicación entre JQ-SPA-V5 y JS-SPA-V5:

- `packages/`: una sola copia del motor, el build, el servidor y el loader.
- `apps/`: un producto por motor, con su contenido, su configuración y su deploy.
- `apps/` consume `packages/`; nunca al revés.

La regla mental: **duplicar producto, no motor**.

## Estructura objetivo

```text
framework-spa-with-jquery-and-vanilla/            # raíz del workspace (fábrica)
├── package.json                                 # privado: scripts orquestadores y devDeps comunes
├── pnpm-workspace.yaml                          # packages/* + apps/* + api (si es compartida)
├── pnpm-lock.yaml
├── jsconfig.base.json                           # opcional: base para los jsconfig de cada app
├── .gitignore                                   # apps/*/app, apps/*/dist, apps/*/src/markdown-shiki
├── AGENTS.md
├── README.md                                    # qué es la fábrica y cómo se usan las apps
├── references/plan/                             # notas y propuestas de arquitectura
│   └── workspace-fabrica-y-apps.md
├── types/                                       # tipos de dominio compartidos (Route, RouteManifest...)
│
├── packages/                                    # COMPARTIDO: una sola copia
│   ├── spa-build/
│   │   ├── src/                                 # build-paths, create-gulp-tasks, shiki...
│   │   ├── types/
│   │   └── package.json
│   ├── spa-server/
│   │   ├── src/                                 # dev-server, preview, site-base, engine-shell, stop-*
│   │   └── package.json
│   ├── jquery-spa-core/
│   │   ├── src/                                 # start, plugin v5, libs jQuery/UI
│   │   ├── types/
│   │   └── package.json
│   ├── vanilla-spa-core/
│   │   ├── src/                                 # start, spa-loader-content-html
│   │   ├── types/
│   │   └── package.json
│   └── spa-loading-effect/
│       ├── src/
│       ├── types/
│       └── package.json
│
├── apps/
│   ├── demo-jquery/
│   │   ├── package.json                         # private; devDeps: spa-build, spa-server, jquery-spa-core...
│   │   ├── gulpfile.js                          # registerGulp({ projectRoot: cwd, config })
│   │   ├── spa.config.js                        # engine: 'jquery'
│   │   ├── jsconfig.json                        # extends ../../jsconfig.base.json; include ../../types
│   │   ├── index.html                           # shell con su bloque jquery
│   │   ├── .env / .env.example                  # SITE_BASE=/demo-jquery; DEV_SERVER_PORT=9876
│   │   ├── .htaccess
│   │   ├── README.md
│   │   ├── src/
│   │   │   ├── engines/jquery/{main.js,spa.js}
│   │   │   ├── routes/
│   │   │   ├── pages/
│   │   │   ├── pages-components/
│   │   │   ├── components/
│   │   │   ├── scss/
│   │   │   ├── scripts/
│   │   │   ├── assets/
│   │   │   ├── services/
│   │   │   └── config/
│   │   ├── app/                                 # generado por Gulp
│   │   └── dist/                                # build de producción
│   │
│   └── demo-vanilla/
│       ├── package.json                         # devDeps: spa-build, spa-server, vanilla-spa-core...
│       ├── gulpfile.js
│       ├── spa.config.js                        # engine: 'vanilla'
│       ├── jsconfig.json
│       ├── index.html                           # shell con su bloque vanilla
│       ├── .env / .env.example                  # SITE_BASE=/demo-vanilla; DEV_SERVER_PORT=9877
│       ├── .htaccess
│       ├── README.md
│       ├── src/
│       │   ├── engines/vanilla/{main.js,spa.js}
│       │   ├── routes/
│       │   ├── pages/
│       │   ├── pages-components/
│       │   ├── components/
│       │   ├── scss/
│       │   ├── scripts/
│       │   ├── assets/
│       │   ├── services/
│       │   └── config/
│       ├── app/
│       └── dist/
│
├── api/                                         # COMPARTIDO (opcional): API Node del demo
│   ├── src/{server.js,mysql-query.js,tasks-router.js}
│   └── package.json
│
├── infra/
│   ├── nginx/
│   │   ├── demo-jquery.antonydev.tech.conf
│   │   ├── demo-vanilla.antonydev.tech.conf
│   │   └── api.conf
│   ├── systemd/
│   └── provision/
│
├── docker/
├── docker-compose.yml                           # MySQL local compartido
├── specs/
├── odd/
└── workflow/
```

## Qué se comparte y qué no

| Capa | Se comparte | Se duplica por app |
|---|---|---|
| Motores (`jquery-spa-core`, `vanilla-spa-core`) | Sí | No |
| Build y servidor (`spa-build`, `spa-server`) | Sí | No |
| Loader (`spa-loading-effect`) | Sí | No |
| Tipos de dominio (`types/`) | Sí | No (cada app los incluye) |
| API Node | Sí, si ambos demos usan las mismas páginas | Solo si cada demo tiene API propia |
| `infra/`, `docker/`, `specs/`, `odd/` | Sí | No |
| `src/` (rutas, páginas, componentes, scss, scripts, assets) | No | Sí |
| `index.html`, `spa.config.js`, `gulpfile.js`, `.env`, `.htaccess` | No | Sí |
| `app/`, `dist/` | No | Sí (generados) |

## Reglas del esquema

- `packages/` nunca importa de `apps/`. Si un paquete necesita algo del proyecto, lo recibe por parámetro o por `spa.config.js`.
- `apps/` no se importan entre sí. Cada una es un producto independiente.
- Cada app tiene **un solo motor** en `src/engines/`; desaparece la carpeta del motor que no usa. El `engine` de `spa.config.js` sigue eligiendo qué core copia el build y qué bloque del shell queda.
- Cada app tiene su **`.env`**, sus **puertos** y su **`SITE_BASE`**. Así se pueden correr `demo-jquery` en 9876 y `demo-vanilla` en 9877 al mismo tiempo.
- Cada app tiene su **`package.json`** con sus dependencias y sus scripts. La raíz solo orquesta.
- Los defaults de `spa.config.js` pueden seguir apuntando a `packages/...` **dentro del monorepo**. Al extraer una app a su repo plantilla, hay que apuntar a `node_modules/@antonydevtech/...` o resolver el paquete automáticamente.
- El `index.html` de cada app puede tener **solo su bloque**; los marcadores `@engine:*` son opcionales porque `resolveEngineShell` es idempotente. Si se mantiene el shell común, se dejan los dos bloques y el build filtra.
- La API compartida obliga a un cambio en `spa-server`: hoy busca `api/src/...` en `process.cwd()`. Si se mueve a la raíz, hace falta un `apiDir`/`API_ROOT`. Si no se quiere tocar eso, cada app lleva su propio `api/`.

## Scripts raíz

```json
{
    "scripts": {
        "dev:jquery": "pnpm --filter demo-jquery dev",
        "dev:vanilla": "pnpm --filter demo-vanilla dev",
        "build:jquery": "pnpm --filter demo-jquery build",
        "build:vanilla": "pnpm --filter demo-vanilla build",
        "refresh:all": "pnpm -r --filter './apps/*' refresh"
    }
}
```

## Movimiento concreto desde el repo actual

1. Crear `apps/demo-jquery` y mover ahí `src/`, `index.html`, `spa.config.js`, `gulpfile.js`, `jsconfig.json`, `.env`, `.htaccess` y el `package.json` de la app.
2. Crear `apps/demo-vanilla` copiando solo el contenido, poniendo `engine: 'vanilla'` y borrando lo jQuery-only (`libs`, `tooltips.js`, componentes de themes).
3. Dejar la raíz como workspace privado: `packages/*`, `apps/*`, `api/`, `infra/`, `docker/`, `specs/`, `odd/`.
4. Actualizar `pnpm-workspace.yaml`, `.gitignore` (`apps/*/app`, `apps/*/dist`, `apps/*/src/markdown-shiki`) y los scripts raíz.
5. Recién cuando las dos apps estén verdes, extraer cada una a su repo plantilla si se quiere el modelo JQ-V5/SPA-V5. La fábrica sigue siendo este monorepo.

## Decisiones abiertas

- **API compartida o por app:** compartirla simplifica el deploy, pero exige `apiDir`/`API_ROOT` en `spa-server`; duplicarla evita tocar el servidor pero duplica el proceso y el deploy.
- **Tipos compartidos o por app:** `types/` compartido evita divergencia del contrato de rutas; cada app lo incluye desde su `jsconfig.json`.
- **Extracción a repos plantilla:** hacerlo cuando el contrato de los paquetes esté estable y las apps verdes; antes no.
- **Publicación npm:** no es requisito para esta estructura. Las apps pueden consumir `workspace:*` dentro de la fábrica.

## Commits sugeridos

Para este documento:

```text
docs(references): add factory and apps workspace layout
```

Para PR2 (código del selector de motor), en un commit aparte:

```text
feat(framework): add jquery/vanilla engine selector
```

No mezclar este documento con PR2: la referencia es arquitectura objetivo y PR2 es la implementación del selector.
