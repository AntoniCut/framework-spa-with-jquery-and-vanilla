/*
    *  -------------------------------------------------------------------------------  *
    *  -----  jquery-spa-core-start.d.js  --  /types/jquery-spa-core-start.d.js  -----  *
    *  -------------------------------------------------------------------------------  *
*/



/**
 * -----------------------------------------
 * -----  `JquerySpaCoreStartOptions`  -----
 * -----------------------------------------
 * @typedef {Object} JquerySpaCoreStartOptions - Opciones que el sitio pasa a start() del core.
 * @property {boolean} [isJQueryModule=true] - true: carga ESM; false: fallback CDN clásico.
 * @property {() => void} initSpa - Registra el plugin y arranca la SPA del proyecto (spa.js).
 */