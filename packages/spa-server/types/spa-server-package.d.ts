/*
    *  ---------------------------------------------------------------------------------------------  *
    *  -----  spa-server-package.d.ts  --  /packages/spa-server/types/spa-server-package.d.ts  -----  *
    *  ---------------------------------------------------------------------------------------------  *
*/


//  -----  resolución de tipos para imports @antonydevtech/spa-server/* en checkJs  -----


declare module '@antonydevtech/spa-server/site-base.js' {

    /** - `base pública del sitio: SITE_BASE en Node, <base href> en el navegador` */
    export const base: string;

}


declare module '@antonydevtech/spa-server/engine-shell.js' {

    /** - `valida jquery o vanilla y aplica jquery si el valor falta` */
    export function normalizeEngine(engine?: unknown): 'jquery' | 'vanilla';

    /** - `SPA_ENGINE gana sobre el engine de spa.config.js` */
    export function resolveConfiguredEngine(configEngine?: unknown): 'jquery' | 'vanilla';

    /** - `deja en el shell solo el bloque del motor elegido` */
    export function resolveEngineShell(html: string, engine?: unknown): string;

}
