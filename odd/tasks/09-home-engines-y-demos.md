# ODD — SPEC 09 Home, engines y demos

Objetivo, alcance y criterios: `specs/09-home-engines-y-demos.md` (fuente de verdad, no se copia aquí).
Rama: `feat/home-engines-and-demos-routes` (desde `main`). Entrega: una PR, cuatro commits del usuario. Verificación: manifiesto vs módulos, `pnpm code-highlight`, `pnpm refresh`, `pnpm build` y navegador con los dos motores.

## Specs

- S1 — Las 11 demos cambian solo su `path` a `demos/frontend/*` y `demos/backend/*`. Ids, archivos y carpetas no cambian. `stack/*` deja de existir.
- S2 — Rutas nuevas `engine/jquery-spa-core` y `engine/vanilla-spa-core`, cada una con página, descripción y SCSS. El contenido del plugin jQuery de la home pasa a la primera.
- S3 — La home es una introducción al proyecto con accesos a los motores y a las demos. Conserva pipeline y scripts pnpm y pierde el bloque Markdown del plugin.
- S4 — Navbar y footer en cuatro grupos (Inicio, Engines, Demos frontend, Demos backend), en rejilla de varias columnas, HTML multilínea.
- S5 — Docs vivas con las rutas nuevas y verificación con `SPA_ENGINE=jquery` y `vanilla`.

## Tasks

- [x] T1 — S1 — inline — `path` de las 11 demos en manifiesto y módulos (commit 1). Comprobado con un script en `mktemp -d`: las 13 entradas del manifiesto coinciden en `id` y `path` con su módulo (`bad=0`). Sin commit.
- [x] T2 — S2 — inline — páginas `engine/*`, rutas, manifiesto y `pnpm code-highlight` (commit 2). Las 15 entradas del manifiesto coinciden con su módulo. `pnpm code-highlight` genera 61 bloques (nuevo: `src/markdown-shiki/plugins/vanilla/`). `pnpm refresh` compila `app/css/pages/engine/*.css`. En el navegador, con el motor jQuery, ambas URLs cargan por recarga directa con su título, favicon, estilos de página, 23 y 18 tarjetas y el bloque Markdown. Sin commit.
- [x] T3 — S3 — inline — home como introducción (commit 3). La home muestra hero, intro, paquetes, motores, demos frontend y backend, pipeline y scripts pnpm, sin el bloque Markdown. 13 enlaces `data-id`, las 16 imágenes cargan, y el clic al motor vanilla navega a `engine/vanilla-spa-core`. Sin commit.
- [x] T4 — S4 — inline — navbar y footer agrupados (commit 4). Con el motor jQuery, las 13 rutas navegan por el menú. Navbar en 3 columnas a 1440px, 2 a 820px y 1 a 390px, sin desbordar. Footer en 4 columnas a 1440px y 2 a 820px. Sin commit.
- [x] T5 — S5 — inline — README, AGENTS, specs 02 y 04, `pnpm refresh`, `pnpm build` y navegador con los dos motores. README (tabla de rutas, páginas de motor, párrafos de MySQL/PHP/Express) y AGENTS (4 menciones `stack/*` y dos pasos nuevos en "Añadir o cambiar una ruta") y specs 02 y 04 usan las rutas nuevas. `pnpm build` termina bien con `jquery` y con `vanilla`. Con ambos motores: las 13 rutas por recarga directa (iframes), `stack/html-page` cae en la 404, 13 rutas por menú, back/forward. Con jQuery, además, los 4 endpoints de las demos responden JSON desde la nueva profundidad de ruta. `app/` y `dist/` quedan en `jquery` al terminar. Sin commit.

## Log

- L1 (2026-11-29, pedido original, verbatim): "Necesito que modifiques la home del proyecto para que sea una introduccion al proyecto: Algo general que referencie a las 2 paginas que tienes que crear y al resto de demos de demostración. y Añade 2 paginas: jquery-spa-core => acerca del plugin, jquery.spa-with-method-load-from-jquery. vanilla-spa-core =>spa-loader-content-html. para estas 2 paginas el path en routes es: engine/jquery-spa-core, engine/vanilla-spa-core. para el resto de página los path seran: demos/frontend/html5, demos/frontend/css3, ..., demos/backend/php, demos/backend/php-con-mySql, ... En el layout navbar y footer implementa tambien y que no sea todo una linea."
- L2 (2026-11-29, decisión): el cambio de `stack/*` es solo de URL (opción `url_only`). Slug `php-con-mysql` en minúsculas. Sin alias para `stack/*`. Las páginas `engine/*` siempre salen en el menú. Rama `feat/home-engines-and-demos-routes`. El usuario commitea.
- L3 (2026-11-29, verificación): con `SPA_ENGINE=vanilla` las recargas directas parecían vacías porque la pestaña embebida del IDE no tenía foco y no pintaba frames (`document.hasFocus()` falso, `requestAnimationFrame` sin disparar), así que el callback de `startViewTransition` esperaba 34 s. Con `Emulation.setFocusEmulationEnabled` aparece al instante: no es un fallo de la app. Hallazgo previo, no causado por este cambio: en vanilla la ruta 404 lanza `jQuery is not defined` desde `tooltips.js` (la 404 declara ese script y las libs de jQuery UI). Los endpoints de MySQL (`api/mysql/query` y `app/services/mysql/query.php`) devuelven JSON 500 con `SELECT 1`: llegan al handler, la causa no se investigó.
