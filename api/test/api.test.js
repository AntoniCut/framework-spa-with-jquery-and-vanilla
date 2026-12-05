/*
    *  ----------------------------------------------------  *
    *  -----  api.test.js  --  /api/test/api.test.js  -----  *
    *  ----------------------------------------------------  *
*/


import assert from 'node:assert/strict';
import test from 'node:test';

/** - `aplicación express con los routers del api` */
import { createApp } from '../src/app.js';


/**
 * -----  Tarea devuelta por el API  -----
 * @typedef {Object} ApiTask
 * @property {number} id
 * @property {string} title
 * @property {string} createdAt
 */


/**
 * -----  Respuesta del listado de tareas  -----
 * @typedef {Object} TasksListBody
 * @property {boolean} ok
 * @property {ApiTask[]} tasks
 * @property {number} count
 * @property {string} message
 */


/**
 * -----  Respuesta de una mutación de tareas  -----
 * @typedef {Object} TaskMutationBody
 * @property {boolean} ok
 * @property {ApiTask} [task]
 * @property {number} [deletedId]
 * @property {string} [message]
 * @property {{ title?: string }} [errors]
 */



/**
 * ---------------------------------
 * -----  `startTestServer()`  -----
 * ---------------------------------
 * - Levanta la aplicación en un puerto efímero.
 * @return {Promise<{ server: import('node:http').Server, baseUrl: string }>} - Servidor y url base.
 */
const startTestServer = async () => {

    /** - `aplicación express de prueba` */
    const app = createApp();

    /** - `servidor escuchando en un puerto libre` */
    const server = app.listen(0, '127.0.0.1');

    //  -----  esperar a que el servidor esté escuchando  -----
    await new Promise((resolve) => {

        //  -----  resolver la espera cuando el servidor escucha  -----
        server.once('listening', () => resolve(undefined));

    });

    /** - `dirección asignada por el sistema` */
    const address = server.address();

    /** - `puerto numérico del servidor` */
    const port = typeof address === 'object' && address !== null ? address.port : 0;

    //  -----  devolver el servidor y su url base  -----
    return { server, baseUrl: `http://127.0.0.1:${port}` };

};



/**
 * -------------------------------------------------
 * -----  `fetchJson(baseUrl, path, options)`  -----
 * -------------------------------------------------
 * - Hace una petición y devuelve la respuesta y el cuerpo JSON.
 * @param {string} baseUrl - Url base del servidor.
 * @param {string} path - Ruta relativa.
 * @param {RequestInit} [options] - Opciones de fetch.
 * @return {Promise<{ response: Response, body: any }>} - Respuesta y cuerpo.
 */
const fetchJson = async (baseUrl, path, options = {}) => {

    /** - `respuesta http del servidor` */
    const response = await fetch(`${baseUrl}${path}`, options);

    /** - `cuerpo json de la respuesta` */
    const body = await response.json();

    //  -----  devolver la respuesta y el cuerpo  -----
    return { response, body };

};



//  -----  agrupar las pruebas del contrato http  -----
test('API jquery-and-vanilla-node-api', async (t) => {

    /** - `servidor de prueba y su url base` */
    const { server, baseUrl } = await startTestServer();

    //  -----  cerrar el servidor al terminar  -----
    t.after(() => {

        //  -----  cerrar las conexiones abiertas  -----
        server.closeAllConnections();

        //  -----  cerrar el servidor  -----
        server.close();

    });



    //  -----  probar el health  -----
    await t.test('GET /health responde el servicio nuevo', async () => {

        /** - `respuesta y cuerpo del health` */
        const { response, body } = await fetchJson(baseUrl, '/health');

        //  -----  exigir el estado 200  -----
        assert.equal(response.status, 200);

        //  -----  exigir que no se exponga x-powered-by  -----
        assert.equal(response.headers.get('x-powered-by'), null);

        //  -----  exigir el ok  -----
        assert.equal(body.ok, true);

        //  -----  exigir el nombre del servicio  -----
        assert.equal(body.service, 'jquery-and-vanilla-node-api');

        //  -----  exigir el uptime numérico  -----
        assert.equal(typeof body.uptime, 'number');

        //  -----  exigir el timestamp  -----
        assert.equal(typeof body.timestamp, 'string');

    });



    //  -----  probar el listado inicial  -----
    await t.test('GET /tasks lista las tareas semilla', async () => {

        /** @type {{ response: Response, body: TasksListBody }} - `respuesta y cuerpo del listado` */
        const { response, body } = await fetchJson(baseUrl, '/tasks');

        //  -----  exigir el estado 200  -----
        assert.equal(response.status, 200);

        //  -----  exigir el ok  -----
        assert.equal(body.ok, true);

        //  -----  exigir un array de tareas  -----
        assert.ok(Array.isArray(body.tasks));

        //  -----  exigir tres tareas semilla  -----
        assert.equal(body.tasks.length, 3);

        //  -----  exigir el recuento concordante  -----
        assert.equal(body.count, body.tasks.length);

        //  -----  exigir el mensaje del recuento  -----
        assert.match(body.message, /tareas? en memoria\./);

    });



    /** - `identificador de la tarea creada por el test` */
    let createdTaskId = 0;



    //  -----  probar la creación de una tarea  -----
    await t.test('POST /tasks crea una tarea normalizada', async () => {

        /** @type {{ response: Response, body: TaskMutationBody }} - `respuesta y cuerpo de la creación` */
        const { response, body } = await fetchJson(baseUrl, '/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title: '  Tarea   de prueba  ' }),
        });

        //  -----  exigir el estado 201  -----
        assert.equal(response.status, 201);

        //  -----  exigir el ok  -----
        assert.equal(body.ok, true);

        //  -----  exigir el título normalizado  -----
        assert.equal(body.task?.title, 'Tarea de prueba');

        //  -----  exigir el identificador numérico  -----
        assert.equal(typeof body.task?.id, 'number');

        //  -----  exigir la fecha de creación  -----
        assert.equal(typeof body.task?.createdAt, 'string');

        //  -----  guardar el identificador para eliminarlo después  -----
        createdTaskId = body.task?.id ?? 0;

    });



    //  -----  probar el listado después de crear  -----
    await t.test('GET /tasks refleja la tarea creada', async () => {

        /** @type {{ response: Response, body: TasksListBody }} - `respuesta y cuerpo del listado` */
        const { response, body } = await fetchJson(baseUrl, '/tasks');

        //  -----  exigir el estado 200  -----
        assert.equal(response.status, 200);

        //  -----  exigir cuatro tareas  -----
        assert.equal(body.tasks.length, 4);

        //  -----  exigir que la tarea creada esté en el listado  -----
        assert.ok(body.tasks.some((task) => task.id === createdTaskId));

    });



    //  -----  probar los títulos inválidos  -----
    await t.test('POST /tasks rechaza títulos inválidos', async () => {

        /** - `casos de título inválido` */
        const cases = [
            { title: '  ', expected: /obligatorio/ },
            { title: 'ab', expected: /entre 3 y 80/ },
            { title: 123, expected: /no es válido/ },
        ];

        //  -----  recorrer cada caso  -----
        for (const item of cases) {

            /** @type {{ response: Response, body: TaskMutationBody }} - `respuesta y cuerpo del rechazo` */
            const { response, body } = await fetchJson(baseUrl, '/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ title: item.title }),
            });

            //  -----  exigir el estado 422  -----
            assert.equal(response.status, 422);

            //  -----  exigir el ok falso  -----
            assert.equal(body.ok, false);

            //  -----  exigir el error del título  -----
            assert.match(body.errors?.title ?? '', item.expected);

        }

    });



    //  -----  probar la eliminación de la tarea creada  -----
    await t.test('DELETE /tasks/:id elimina la tarea creada', async () => {

        /** @type {{ response: Response, body: TaskMutationBody }} - `respuesta y cuerpo de la eliminación` */
        const { response, body } = await fetchJson(baseUrl, `/tasks/${createdTaskId}`, {
            method: 'DELETE',
        });

        //  -----  exigir el estado 200  -----
        assert.equal(response.status, 200);

        //  -----  exigir el ok  -----
        assert.equal(body.ok, true);

        //  -----  exigir el identificador eliminado  -----
        assert.equal(body.deletedId, createdTaskId);

    });



    //  -----  probar los identificadores inválidos  -----
    await t.test('DELETE /tasks/:id rechaza inexistente e inválido', async () => {

        /** @type {{ response: Response, body: TaskMutationBody }} - `respuesta y cuerpo del inexistente` */
        const missing = await fetchJson(baseUrl, `/tasks/${createdTaskId}`, {
            method: 'DELETE',
        });

        //  -----  exigir el estado 404  -----
        assert.equal(missing.response.status, 404);

        //  -----  exigir el ok falso  -----
        assert.equal(missing.body.ok, false);

        /** @type {{ response: Response, body: TaskMutationBody }} - `respuesta y cuerpo del inválido` */
        const invalid = await fetchJson(baseUrl, '/tasks/abc', {
            method: 'DELETE',
        });

        //  -----  exigir el estado 400  -----
        assert.equal(invalid.response.status, 400);

        //  -----  exigir el ok falso  -----
        assert.equal(invalid.body.ok, false);

    });



    //  -----  probar los métodos no permitidos  -----
    await t.test('Los métodos no permitidos responden 405', async () => {

        /** - `casos de método no permitido` */
        const cases = [
            { path: '/health', method: 'POST', allow: 'GET' },
            { path: '/mysql/query', method: 'GET', allow: 'POST' },
            { path: '/tasks', method: 'PUT', allow: 'GET, POST' },
            { path: `/tasks/${createdTaskId}`, method: 'POST', allow: 'DELETE' },
        ];

        //  -----  recorrer cada caso  -----
        for (const item of cases) {

            /** - `respuesta del rechazo` */
            const response = await fetch(`${baseUrl}${item.path}`, {
                method: item.method,
            });

            //  -----  exigir el estado 405  -----
            assert.equal(response.status, 405);

            //  -----  exigir la cabecera allow  -----
            assert.equal(response.headers.get('allow'), item.allow);

        }

    });



    //  -----  probar la validación de mysql  -----
    await t.test('POST /mysql/query rechaza escrituras y varias sentencias', async () => {

        /** - `casos de sql rechazado` */
        const cases = [
            { sql: '', expected: /Escribe una consulta SQL/ },
            { sql: 'DELETE FROM stacks', expected: /Solo se admiten consultas de lectura/ },
            { sql: 'SELECT 1; SELECT 2', expected: /Solo se admite una sentencia/ },
            { sql: 'SELECT * FROM stacks INTO OUTFILE "/tmp/x"', expected: /no está permitida/ },
        ];

        //  -----  recorrer cada caso  -----
        for (const item of cases) {

            /** @type {{ response: Response, body: { ok: boolean, message: string } }} - `respuesta y cuerpo del rechazo` */
            const { response, body } = await fetchJson(baseUrl, '/mysql/query', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ sql: item.sql }),
            });

            //  -----  exigir el estado 400  -----
            assert.equal(response.status, 400);

            //  -----  exigir el ok falso  -----
            assert.equal(body.ok, false);

            //  -----  exigir el motivo del rechazo  -----
            assert.match(body.message, item.expected);

        }

    });



    //  -----  probar los cuerpos json inválidos  -----
    await t.test('Los cuerpos JSON inválidos responden 400', async () => {

        /** - `rutas que parsean json` */
        const paths = ['/tasks', '/mysql/query'];

        //  -----  recorrer cada ruta  -----
        for (const path of paths) {

            /** @type {{ response: Response, body: { ok: boolean, message: string } }} - `respuesta y cuerpo del error` */
            const { response, body } = await fetchJson(baseUrl, path, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: '{',
            });

            //  -----  exigir el estado 400  -----
            assert.equal(response.status, 400);

            //  -----  exigir el ok falso  -----
            assert.equal(body.ok, false);

            //  -----  exigir el mensaje del json inválido  -----
            assert.match(body.message, /JSON válido/);

        }

    });

});
