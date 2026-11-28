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
 * @param {unknown} [engine] - Valor leído de spa.config.js.
 * @return {SpaEngine} - `Motor validado`.
 */
export const normalizeEngine = (engine) => {

    /** - `motor con default jquery` */
    const value = engine ?? 'jquery';

    //  -----  fallar con un mensaje claro si el motor no existe  -----
    if (typeof value !== 'string' || !ENGINES.includes(value))
        //  -----  lanzar el error de configuración  -----
        throw new Error(`engine inválido: ${JSON.stringify(engine)}. Usa "jquery" o "vanilla" en spa.config.js.`);

    //  -----  devolver el motor validado  -----
    return /** @type {SpaEngine} */ (value);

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
