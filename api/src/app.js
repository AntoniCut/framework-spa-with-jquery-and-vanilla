/*
    *  -----------------------------------------  *
    *  -----  app.js  --  /api/src/app.js  -----  *
    *  -----------------------------------------  *
*/


//  -----  framework express de la aplicación  -----
import express from 'express';

/** - `router compartido con el servidor de desarrollo` */
import { createApiRouter } from './mysql-query.js';

/** - `router del crud de tareas en memoria` */
import { createTasksRouter } from './tasks-router.js';


/**
 * ---------------------------------------
 * -----  `handleRequestError(...)`  -----
 * ---------------------------------------
 * - Responde en JSON los errores de parseo del cuerpo.
 * @param {unknown} error - Error lanzado por express o body-parser.
 * @param {import('express').Request} req - Petición recibida.
 * @param {import('express').Response} res - Respuesta JSON.
 * @param {import('express').NextFunction} next - Siguiente middleware.
 * @return {void}
 */
const handleRequestError = (error, req, res, next) => {

    /** - `código http del error, 500 si no viene` */
    const status = typeof error === 'object' && error !== null && 'status' in error
        ? Number(error.status)
        : 500;

    /** - `mensaje estable para el cliente` */
    const message = status === 413
        ? 'El cuerpo supera los 16 KB.'
        : status === 400
            ? 'La petición no es un JSON válido.'
            : 'Error interno del API.';

    //  -----  responder el error en json  -----
    res.status(status).json({
        ok: false,
        message,
    });

};



/**
 * ---------------------------
 * -----  `createApp()`  -----
 * ---------------------------
 * - Crea la aplicación express del runtime Node con sus routers y errores.
 * @return {import('express').Express} - Aplicación lista para escuchar.
 */
export const createApp = () => {

    /** - `aplicación express del runtime node de producción` */
    const app = express();

    //  -----  desactivar el encabezado x-powered-by  -----
    app.disable('x-powered-by');

    //  -----  montar health y la consulta mysql  -----
    app.use(createApiRouter());

    //  -----  montar el crud de tareas en memoria  -----
    app.use(createTasksRouter());

    //  -----  responder en json los errores de parseo  -----
    app.use(handleRequestError);

    //  -----  devolver la aplicación montada  -----
    return app;

};
