/*
    *  ---------------------------------------------------------------------------  *
    *  -----  engine-shell.js  --  /packages/spa-server/src/engine-shell.js  -----  *
    *  ---------------------------------------------------------------------------  *
*/


/** @typedef {'jquery' | 'vanilla'} SpaEngine */

/** - `motores válidos del framework` */
const ENGINES = ['jquery', 'vanilla'];



/**
 * --------------------------------
 * -----  `normalizeEngine()`  -----
 * --------------------------------
 * - Valida el motor elegido y aplica 'jquery' por defecto.
 * @param {unknown} [engine] - Valor ya elegido, de SPA_ENGINE o de spa.config.js.
 * @return {SpaEngine} - `Motor validado`.
 */
export const normalizeEngine = (engine) => {

    /** - `motor con default jquery` */
    const value = engine ?? 'jquery';

    //  -----  fallar con un mensaje claro si el motor no existe  -----
    if (typeof value !== 'string' || !ENGINES.includes(value))
        //  -----  lanzar el error de configuración  -----
        throw new Error(`engine inválido: ${JSON.stringify(engine)}. Usa "jquery" o "vanilla" en SPA_ENGINE o en spa.config.js.`);

    //  -----  devolver el motor validado  -----
    return /** @type {SpaEngine} */ (value);

};



/**
 * ------------------------------------------
 * -----  `resolveConfiguredEngine()`  -----
 * ------------------------------------------
 * - SPA_ENGINE gana cuando trae texto. Si falta o está vacía, manda spa.config.js.
 * @param {unknown} [configEngine] - Valor de spa.config.js → engine.
 * @return {SpaEngine} - `Motor validado`.
 */
export const resolveConfiguredEngine = (configEngine) => {

    /** - `valor crudo de SPA_ENGINE` */
    const fromEnv = process.env.SPA_ENGINE;

    /** - `true cuando la variable trae texto` */
    const envWins = typeof fromEnv === 'string' && fromEnv.trim() !== '';

    /** - `motor pedido: el entorno gana y el config es el respaldo` */
    const raw = envWins ? fromEnv.trim() : configEngine;

    //  -----  validar y devolver el motor  -----
    return normalizeEngine(raw);

};



/**
 * -----------------------------------
 * -----  `resolveEngineShell()`  -----
 * -----------------------------------
 * - Conserva el bloque del motor elegido y elimina el otro y los marcadores.
 * @param {string} html - Shell crudo con bloques `@engine:*`.
 * @param {unknown} [engine] - Motor elegido.
 * @return {string} - `Shell con un solo motor`.
 */
export const resolveEngineShell = (html, engine) => {

    /** - `motor elegido y validado` */
    const selected = normalizeEngine(engine);

    /** - `html que se va filtrando` */
    let resolved = html;

    //  -----  recorrer los motores conocidos  -----
    for (const name of ENGINES) {

        /** - `bloque completo con sus marcadores` */
        const block = new RegExp(`<!--\\s*@engine:${name}:start\\s*-->([\\s\\S]*?)<!--\\s*@engine:${name}:end\\s*-->`, 'g');

        //  -----  conservar el bloque elegido y eliminar el resto  -----
        resolved = resolved.replace(block, name === selected ? '$1' : '');

    }

    //  -----  devolver el shell de un solo motor  -----
    return resolved;

};
