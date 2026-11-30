const express = require('express');
const { randomUUID } = require('node:crypto');
const path = require('node:path');

const { normalizarNombre, esStockValido, interpretarUmbral } = require('./dominio');

function responderError(res, estado, codigo, mensaje) {
  return res.status(estado).json({ error: { codigo, mensaje } });
}

function responderValidacion(res, mensaje) {
  return responderError(res, 400, 'VALIDACION', mensaje);
}

function crearApp() {

  const app = express();
  const productos = [];
  

  app.use(express.json({ limit: '10kb', strict: false }));
  app.use(express.static(path.join(__dirname, '..', 'public')));

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      revision: process.env.REVISION || 'desconocida',
    });
  });

  app.post('/productos', (req, res) => {
    const { nombre, stock } = req.body ?? {};
    const nombreLimpio = normalizarNombre(nombre);

    if (nombreLimpio === null) {
      return responderValidacion(res, 'El nombre debe tener entre 1 y 100 puntos de código Unicode.');
    }

    if (!esStockValido(stock)) {
      return responderValidacion(res, 'El stock debe ser un entero entre 0 y 2147483647.');
    }

    const producto = { id: randomUUID(), nombre: nombreLimpio, stock };
    productos.push(producto);
    return res.status(201).json(producto);
  });

  app.get('/productos', (_req, res) => {
    res.json(productos);
  });

  app.get('/productos/stock-bajo', (req, res) => {
    const consulta = req.query;
    const tieneSubclave = Object.keys(consulta).some((clave) => clave.startsWith('umbral['));
    const umbral = interpretarUmbral(consulta.umbral);

    if (tieneSubclave || umbral === null) {
      return responderValidacion(res, 'El umbral debe ser único y un entero decimal canónico entre 0 y 2147483647.');
    }

    return res.json(productos.filter((producto) => producto.stock <= umbral));
  });

  app.use((_req, res) => responderError(res, 404, 'RUTA_NO_ENCONTRADA', 'Ruta no encontrada.'));

  app.use((error, _req, res, next) => {
    if (res.headersSent) return next(error);
    if (error.type === 'entity.parse.failed') {
      return responderError(res, 400, 'JSON_INVALIDO', 'El cuerpo debe ser JSON válido.');
    }
    if (error.type === 'entity.too.large') {
      return responderError(res, 413, 'CUERPO_EXCEDIDO', 'El cuerpo supera 10 KiB.');
    }
    if (error.status === 415) {
      return responderError(res, 415, 'FORMATO_NO_SOPORTADO', 'El formato del cuerpo no es compatible.');
    }
    if (error.status === 400) {
      return responderError(res, 400, 'VALIDACION', 'La solicitud no se pudo leer.');
    }
    return responderError(res, 500, 'ERROR_INTERNO', 'No se pudo completar la solicitud.');
  });

  return app;
}

module.exports = crearApp();
module.exports.crearApp = crearApp;
