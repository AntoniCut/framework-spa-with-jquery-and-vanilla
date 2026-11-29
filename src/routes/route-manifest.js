/*
    *  -------------------------------------------------------------------  *
    *  -----  /route-manifest.js  --  /src/routes/route-manifest.js  -----  *
    *  -------------------------------------------------------------------  *
*/


/**
 * -------------------------------
 * -----  `RouteManifest[]`  -----
 * -------------------------------
 * - Manifiesto ligero de rutas: solo id, path y nombre de archivo (sin imports).
 * - Se usa para lazy loading: el módulo de cada ruta se importa dinámicamente bajo demanda.
 * - IMPORTANTE: `path` aquí DEBE coincidir exactamente con `route.path` de cada módulo,
 *   de lo contrario el pushState del plugin escribiría una URL distinta a la del manifest.
 * @type {RouteManifest[]} - `Manifiesto ligero de rutas: solo id, path y nombre de archivo (sin imports)`
 */
export const routeManifest = [

    //  ----------  00 - Home  ----------
    {
        id: 'home',
        path: '',
        file: 'route-home'
    },

    //  ----------  Engines (jquery-spa-core / vanilla-spa-core)  ----------
    {
        id: 'jquerySpaCorePage',
        path: 'engine/jquery-spa-core',
        file: 'route-jquery-spa-core-page'
    },
    {
        id: 'vanillaSpaCorePage',
        path: 'engine/vanilla-spa-core',
        file: 'route-vanilla-spa-core-page'
    },

    //  ----------  Demos Frontend (HTML5 / CSS3 / JavaScript / jQuery / jQuery UI / React / Astro)  ----------
    {
        id: 'htmlPage',
        path: 'demos/frontend/html5',
        file: 'route-html-page'
    },
    {
        id: 'cssPage',
        path: 'demos/frontend/css3',
        file: 'route-css-page'
    },
    {
        id: 'javascriptPage',
        path: 'demos/frontend/javascript',
        file: 'route-javascript-page'
    },
    {
        id: 'jqueryPage',
        path: 'demos/frontend/jquery',
        file: 'route-jquery-page'
    },
    {
        id: 'jqueryUiPage',
        path: 'demos/frontend/jquery-ui',
        file: 'route-jquery-ui-page'
    },
    {
        id: 'reactPage',
        path: 'demos/frontend/react',
        file: 'route-react-page'
    },
    {
        id: 'astroPage',
        path: 'demos/frontend/astro',
        file: 'route-astro-page'
    },

    //  ----------  Demos Backend (PHP / PHP con MySQL / Node con Express / Node con MySQL)  ----------
    {
        id: 'phpPage',
        path: 'demos/backend/php',
        file: 'route-php-page'
    },
    {
        id: 'phpMysqlPage',
        path: 'demos/backend/php-con-mysql',
        file: 'route-php-mysql-page'
    },
    {
        id: 'nodeExpressPage',
        path: 'demos/backend/node-express',
        file: 'route-node-express-page'
    },
    {
        id: 'nodeMysqlPage',
        path: 'demos/backend/node-mysql',
        file: 'route-node-mysql-page'
    },

    //  ----------  404 - Not Found  ----------
    {
        id: '404NotFoundPage',
        path: '404',
        file: 'route-404-not-found-page'
    },

];