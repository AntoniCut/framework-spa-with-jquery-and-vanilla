/*
    *  ------------------------------------------------------  *
    *  -----  main.js  --  /src/engines/jquery/main.js  -----  *
    *  ------------------------------------------------------  *
*/


//  -----  tipos del paquete jquery-spa-core  -----
/// <reference path="../../../packages/jquery-spa-core/types/jquery-spa-core-package.d.ts" />

//  -----  tipos del paquete spa-loading-effect  -----
/// <reference path="../../../packages/spa-loading-effect/types/spa-loading-effect-package.d.ts" />

//  -----  efecto de carga inicial (framework spa-loading-effect)  -----
import { effectLoadingPage } from '@antonydevtech/spa-loading-effect';

//  -----  arranque del motor en el framework  -----
import { start } from '@antonydevtech/jquery-spa-core';

//  -----  configuración SPA del sitio  -----
import { spa } from './spa.js';

//  -----  base pública para imports externos  -----
import { base } from '../../routes/paths.js';


//  -----  efecto de loading solo en navegador  -----
effectLoadingPage();


//  -----  reexport de base para compatibilidad  -----
export { base };


/** - `true: ESM; false: fallback CDN clásico` */
const isJQueryModule = true;


//  -----  delegar carga jQuery, plugin y SPA al core  -----
start({
    isJQueryModule,
    initSpa: spa,
});
