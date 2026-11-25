const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');
const app = require('../src/app');

async function iniciarServidor(t) {
  const server = app.listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, 'listening');
  return `http://127.0.0.1:${server.address().port}`;
}

test('GET /productos devuelve 200 y un arreglo', async (t) => {
  const url = await iniciarServidor(t);
  const respuesta = await fetch(`${url}/productos`);

  assert.equal(respuesta.status, 200);
  assert.ok(Array.isArray(await respuesta.json()));
});

test('POST /productos registra un Router y devuelve 201', async (t) => {
  const url = await iniciarServidor(t);
  const respuesta = await fetch(`${url}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre: '  Router  ', stock: 2 }),
  });

  assert.equal(respuesta.status, 201);

  const producto = await respuesta.json();
  assert.ok(producto.id);
  assert.equal(producto.nombre, 'Router');
  assert.equal(producto.stock, 2);
});