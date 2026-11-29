# Publicar `@antonydev/spa-loading-effect`

> Estado: guía de la primera publicación. El paquete sigue en `0.0.0` y `"private": true`.
> Fecha: 2026-11-29
> Alcance: solo este paquete. El demo local sigue resolviendo `workspace:*`.

Primera publicación del monorepo. Este paquete no depende de otros `@antonydev/*`: un solo export ESM de navegador, `effectLoadingPage()`.

El paquete se desarrolla en este repo, en `packages/spa-loading-effect/`. npm no pide un proyecto aparte. `repository.url` es este monorepo y `repository.directory` marca la carpeta del paquete.

La URL canónica en GitHub, a 2026-11-29 10:59, es `https://github.com/AntoniCut/mis-frameworks-spa--framework-spa-with-jquery-and-vanilla`. El remoto local sigue en `jquery-spa-with-method-load-from-jquery-v5`. GitHub también redirige `framework-spa-with-jquery-and-vanilla`. En el `package.json` va la URL canónica. git no reescribe `.git/config` cuando el repo cambia de nombre.

## Camino corto

1. Confirmar que el usuario o una organización de npmjs.com posee el scope `@antonydev`.
2. Quitar `"private": true`, subir la versión a `0.1.0` y añadir `files`, `publishConfig` y `repository`.
3. Añadir `packages/spa-loading-effect/README.md` (es la página que ve npmjs.com).
4. `pnpm pack` y revisar el `.tgz`.
5. `pnpm publish --dry-run` y, si el listado es el esperado, `pnpm publish --access public`.

## Estado actual

| Campo | Hoy | Para publicar |
| --- | --- | --- |
| `name` | `@antonydev/spa-loading-effect` | se queda |
| `version` | `0.0.0` | `0.1.0` |
| `private` | `true` | quitar la clave |
| `exports` | `"."` y `"./effect-loading-page.js"` → `src/effect-loading-page.js` | se queda |
| `files` | ausente | `["src", "types"]` |
| `publishConfig.access` | ausente | `"public"` |
| `repository` | ausente | el repo de GitHub, directorio del paquete |
| `README` | no existe | crearlo en el paquete |
| dependencias | ninguna | se queda |

`engines.node` queda `>=24.0.0`, igual que la raíz. El efecto corre en el navegador; ese campo no lo ejecuta en Node.

## 1. Cuenta y scope

El nombre publicado es `@antonydev/spa-loading-effect`. npm solo deja publicar ese scope si el login es el usuario `antonydev` o un miembro de la organización `antonydev`.

La organización gratuita se crea en npmjs.com → Add Organization. El nombre de la organización es el scope, sin `@`.

Activar 2FA en la cuenta. npm lo pide al publicar.

```bash
npm login
npm whoami
```

`npm whoami` tiene que imprimir el usuario con el que vas a publicar. Tiene que ser `antonydev` o una cuenta con permiso de publish en la organización `antonydev`.

No hace falta `.npmrc` en el repo. El login vive en `~/.npmrc` de la máquina.

## 2. Ajustes en `packages/spa-loading-effect/package.json`

Una versión publicada no se puede volver a subir. `0.1.0` deja margen para romper el API antes de un `1.0.0`. Si el primer tarball sale mal, la corrección es `0.1.1`. `npm deprecate` retira una versión del registro; no libera el número.

Quitar `"private": true`. Con esa clave, `pnpm publish` se niega.

Añadir:

```json
"version": "0.1.0",
"author": "Antonio Francisco Cutillas García",
"files": ["src", "types"],
"repository": {
    "type": "git",
    "url": "git+https://github.com/AntoniCut/mis-frameworks-spa--framework-spa-with-jquery-and-vanilla.git",
    "directory": "packages/spa-loading-effect"
},
"publishConfig": {
    "access": "public"
}
```

`files` limita el tarball a `src/` y `types/`. Sin ese campo, npm empaqueta todo lo que no ignore. Hoy el directorio solo tiene eso y `package.json`, pero el límite evita colar un `.env` o un `desktop.ini` el día que aparezcan.

`publishConfig.access` deja el paquete público. Un scope sin `access: public` se publica como restringido y exige plan de pago.

`exports` ya apunta al fuente. No hace falta un build para este paquete.

## 3. README del paquete

npmjs.com muestra `packages/spa-loading-effect/README.md`. Sin ese archivo la ficha sale vacía.

El README tiene que decir, en este orden:

1. Qué exporta: `effectLoadingPage()` desde `@antonydev/spa-loading-effect`.
2. Qué tiene que existir en la página: `#loader`, `#layout`, y `window.__spaFirstRouteLoaded` cuando la primera ruta termina.
3. Qué no viaja en el paquete: el CSS. Las clases `fade-out` (loader) y `fade-in` (layout) las pone el JS; las reglas están en el demo (`src/scss/components/layout/_loader.scss` y `_layout.scss`).

## 4. Qué entra en el tarball

| Entra | Se queda en el demo |
| --- | --- |
| `src/effect-loading-page.js` | HTML de `#loader` y `#layout` |
| `types/` | SCSS de `.fade-out` y `.fade-in` |
| `package.json` y el README | copia Gulp a `app/framework/spa-loading-effect/` |

El import del demo sigue siendo el del import map, `./app/framework/spa-loading-effect/effect-loading-page.js`. Publicar en npm no cambia `pnpm dev` ni `pnpm refresh`.

Quien instale el paquete desde npm importa el módulo ESM. El CSS y los dos nodos los pone el sitio que lo consume.

`types/spa-loading-effect-package.d.ts` es un `declare module` para el `checkJs` de este repo. No hay campo `"types"` en el `package.json`, así que TypeScript no lo carga solo al instalar. La primera publicación entrega el JS. Los tipos de consumidor quedan para una versión posterior.

## 5. Revisar el tarball

Desde la raíz del repo:

```bash
pnpm --filter @antonydev/spa-loading-effect pack
tar -tzf packages/spa-loading-effect/antonydev-spa-loading-effect-0.1.0.tgz
```

El listado esperado, bajo `package/`:

- `package.json`
- `README.md`
- `src/effect-loading-page.js`
- `types/spa-loading-effect.d.js`
- `types/spa-loading-effect-package.d.ts`
- `types/spa-route-loaded-options.d.js`

Si aparece `.env`, `desktop.ini`, `node_modules` o un test, ajustar `files` y repetir el pack. Borrar el `.tgz` después de revisarlo; no se versiona.

## 6. Ensayo y publicación

El árbol git tiene que estar limpio en los archivos de este paquete. Si no, `pnpm publish` se detiene. El commit de `0.1.0` va antes del publish.

```bash
pnpm --filter @antonydev/spa-loading-effect publish --dry-run --access public
```

El dry-run imprime la versión, el acceso `public` y la lista de archivos. No sube nada.

```bash
pnpm --filter @antonydev/spa-loading-effect publish --access public
```

npm pide el código 2FA. Al terminar, la ficha es:

`https://www.npmjs.com/package/@antonydev/spa-loading-effect`

Comprobar en otra carpeta, fuera de este repo:

```bash
npm view @antonydev/spa-loading-effect version
```

Tiene que imprimir `0.1.0`.

No uses `pnpm -r publish`. Publicaría el resto de paquetes, y todos siguen en `"private": true` a propósito.

## 7. Este repo después del publish

La raíz declara `"@antonydev/spa-loading-effect": "workspace:*"`. pnpm sigue usando `packages/spa-loading-effect`, no la copia del registro.

El demo no pasa a descargar el paquete de npm. Gulp sigue copiando `packages/spa-loading-effect/src` a `app/framework/spa-loading-effect/`.

## Checklist

- [ ] `npm whoami` es un usuario que puede publicar `@antonydev/*`
- [ ] 2FA activo
- [ ] `"private"` fuera del `package.json` del paquete
- [ ] versión `0.1.0`
- [ ] `files`, `publishConfig.access` y `repository` presentes
- [ ] README del paquete con el export, el DOM y la nota del CSS
- [ ] `tar -tzf` solo muestra `package.json`, README, `src/` y `types/`
- [ ] dry-run revisado
- [ ] `npm view` devuelve `0.1.0`

## Siguiente

El siguiente paquete a publicar es uno que tampoco dependa de otro `@antonydev/*`. `jq-spa-core` espera: jQuery como `peerDependency` y la ruta de themes de jQuery UI no sirve tal cual fuera de este demo.
