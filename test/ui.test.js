const assert = require('node:assert/strict');
const { once } = require('node:events');
const { setTimeout: esperar } = require('node:timers/promises');
const test = require('node:test');
const { JSDOM } = require('jsdom');
const { crearApp } = require('../src/app');

async function esperarHasta(comprobar, mensaje) {
  const limite = Date.now() + 3000;

  while (!comprobar()) {
    assert.ok(Date.now() < limite, mensaje);
    await esperar(20);
  }
}

async function abrirInterfaz(t) {
  const servidor = crearApp().listen(0, '127.0.0.1');
  let dom;

  t.after(async () => {
    dom?.window.close();
    await new Promise((resolve) => servidor.close(resolve));
  });

  await once(servidor, 'listening');
  const url = `http://127.0.0.1:${servidor.address().port}`;

  dom = await JSDOM.fromURL(url, {
    resources: 'usable',
    runScripts: 'dangerously',
    beforeParse(ventana) {
      ventana.fetch = (ruta, opciones) =>
        fetch(new URL(ruta, url), opciones);
    },
  });

  const buscar = (selector) => dom.window.document.querySelector(selector);
  const mensaje = buscar('#mensaje');

  await esperarHasta(
    () => mensaje.textContent === 'No hay equipos para esta consulta.',
    'La interfaz no mostró el listado inicial vacío.',
  );

  return buscar;
}

async function registrarRouter(buscar) {
  buscar('#nombre').value = 'Router';
  buscar('#stock').value = '2';
  buscar('#registro button').click();

  await esperarHasta(
    () => buscar('#equipos tr') && !buscar('#registro button').disabled,
    'Router no apareció después del registro.',
  );
}

function comprobarFilaRouter(buscar) {
  const tabla = buscar('#equipos');
  assert.equal(tabla.rows.length, 1);
  assert.deepEqual(
    Array.from(tabla.rows[0].cells, (celda) => celda.textContent),
    ['Router', '2'],
  );
}

test('Interfaz: registra Router con stock 2 y lo muestra en la tabla', async (t) => {
  const buscar = await abrirInterfaz(t);
  await registrarRouter(buscar);
  comprobarFilaRouter(buscar);
});

test('Interfaz: incluye Router con umbral 3 y lo excluye con umbral 1', async (t) => {
  const buscar = await abrirInterfaz(t);
  await registrarRouter(buscar);

  buscar('#solo-stock-bajo').checked = true;
  assert.equal(buscar('#umbral').value, '3');

  const tabla = buscar('#equipos');
  const filaAnterior = tabla.rows[0];
  buscar('#consulta button').click();

  await esperarHasta(
    () => tabla.rows[0] !== filaAnterior,
    'La tabla no se actualizó al consultar con umbral 3.',
  );
  comprobarFilaRouter(buscar);

  buscar('#umbral').value = '1';
  buscar('#consulta button').click();

  await esperarHasta(
    () => tabla.rows.length === 0,
    'Router siguió visible con umbral 1.',
  );
  assert.equal(buscar('#mensaje').textContent, 'No hay equipos para esta consulta.');
});