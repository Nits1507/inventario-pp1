const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');
const { crearApp } = require('../src/app');

async function iniciarServidor(t) {
  const server = crearApp().listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, 'listening');
  return `http://127.0.0.1:${server.address().port}`;
}

test('GET /productos devuelve 200 y un arreglo', async (t) => {
  const url = await iniciarServidor(t);
  const respuesta = await fetch(`${url}/productos`);

  assert.equal(respuesta.status, 200);
  assert.deepEqual(await respuesta.json(), []);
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

test('Errores JSON y de enrutamiento conservan el inventario', async (t) => {
  const url = await iniciarServidor(t);
  const post = (body) => fetch(`${url}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  const alta = await post(JSON.stringify({ nombre: 'Router', stock: 2 }));
  assert.equal(alta.status, 201);
  const router = await alta.json();

  const invalido = await post('{"nombre":');
  assert.equal(invalido.status, 400);
  assert.equal((await invalido.json()).error.codigo, 'JSON_INVALIDO');

  const excedido = await post(JSON.stringify({ nombre: 'A'.repeat(11000), stock: 2 }));
  assert.equal(excedido.status, 413);
  assert.equal((await excedido.json()).error.codigo, 'CUERPO_EXCEDIDO');

  const desconocido = await fetch(`${url}/ruta-inexistente`);
  assert.equal(desconocido.status, 404);
  assert.equal((await desconocido.json()).error.codigo, 'RUTA_NO_ENCONTRADA');

  const lista = await fetch(`${url}/productos`);
  assert.equal(lista.status, 200);
  assert.deepEqual(await lista.json(), [router]);
});

test('La API rechaza formas de umbral que no son un único valor decimal', async (t) => {
  const url = await iniciarServidor(t);
  for (const query of ['umbral=1&umbral=2', 'umbral%5B%5D=1', 'umbral=1%0A']) {
    const respuesta = await fetch(`${url}/productos/stock-bajo?${query}`);
    assert.equal(respuesta.status, 400, query);
    assert.equal((await respuesta.json()).error.codigo, 'VALIDACION');
  }
});
