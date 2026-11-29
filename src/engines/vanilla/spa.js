/*
    *  -----------------------------------------------------  *
    *  -----  spa.js  --  /src/engines/vanilla/spa.js  -----  *
    *  -----------------------------------------------------  *
*/


import { base } from '../../routes/paths.js';
import { routeManifest } from '../../routes/route-manifest.js';
import { spaLoaderContentHtml } from '@antonydevtech/vanilla-spa-core';



/**
 *  -------------------
 *  ----- `spa()` -----
 *  -------------------
 *
 * - Inicializa la lógica SPA con el motor vanilla, sin jQuery.
 * - Configura las rutas del proyecto y las pasa a `spaLoaderContentHtml`.
 * - Se encarga únicamente de:
 *   -   ✔ cargar las rutas
 *   -   ✔ pasar la configuración al motor
 *   -   ✔ inicializar la SPA
 */
export const spa = () => {

    //  -----  avisar que se ha cargado el archivo spa.js  -----
    console.log('\n');
    console.warn('-----  spa.js cargado (vanilla)  -----');
    console.log('\n');

    //  -----  inicializar el motor con el manifiesto y la base del proyecto  -----
    spaLoaderContentHtml({
        routeManifest,
        routeModulesBase: `${base}/app/routes`,
        base,
    });

};
