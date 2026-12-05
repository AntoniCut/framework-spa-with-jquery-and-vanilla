/*
    *  -----------------------------------------------  *
    *  -----  server.js  --  /api/src/server.js  -----  *
    *  -----------------------------------------------  *
*/


//  -----  cargar el .env antes de leer host y puerto  -----
import './load-env.js';

/** - `aplicación express con los routers del api` */
import { createApp } from './app.js';


/** - `host de escucha: API_HOST del .env` */
const API_HOST = process.env.API_HOST || '127.0.0.1';

/** - `puerto de escucha: API_PORT del .env; 3300 es el API de este framework` */
const API_PORT = Number(process.env.API_PORT || 3300);


/** - `aplicación express del runtime node de producción` */
const app = createApp();


//  -----  arrancar el servidor en API_HOST:API_PORT  -----
const server = app.listen(API_PORT, API_HOST, () => {

    //  -----  avisar la dirección efectiva  -----
    console.log(`API Node escuchando en http://${API_HOST}:${API_PORT}`);

});

//  -----  informar un puerto ocupado o un host inválido  -----
server.on('error', (error) => {

    //  -----  mostrar el mensaje del error  -----
    console.error(error instanceof Error ? error.message : error);

    //  -----  terminar con código de error  -----
    process.exit(1);

});
