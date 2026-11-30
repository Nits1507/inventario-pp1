const assert = require('node:assert/strict');
const { once } = require('node:events');
const test = require('node:test');
const { crearApp } = require('../src/app');

const MAX = 2147483647;

async function iniciar(t) {
  const servidor = crearApp().listen(0, '127.0.0.1');
  t.after(() => new Promise((resolve) => servidor.close(resolve)));
  await once(servidor, 'listening');

  const url = `http://127.0.0.1:${servidor.address().port}`;

  return {
    get: (ruta = '/productos') => fetch(`${url}${ruta}`),
    post: (producto) => fetch(`${url}/productos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(producto),
    }),
  };
}

async function alta(api, nombre, stock) {
  const respuesta = await api.post({ nombre, stock });
  assert.equal(respuesta.status, 201);
  return respuesta.json();
}

async function leer(api, ruta) {
  const respuesta = await api.get(ruta);
  assert.equal(respuesta.status, 200);
  return respuesta.json();
}

async function comprobarRechazo(respuesta) {
  assert.equal(respuesta.status, 400);
  const cuerpo = await respuesta.json();
  assert.equal(cuerpo.error.codigo, 'VALIDACION');
}

const casosStock = [
  ['cero', 0, true],
  ['positivo', 2, true],
  ['máximo', MAX, true],
  ['negativo', -1, false],
  ['decimal', 1.5, false],
  ['excede el máximo', MAX + 1, false],
  ['cadena numérica', '2', false],
  ['nulo', null, false],
  ['booleano', true, false],
];

for (const [caso, stock, valido] of casosStock) {
  test(`Stock: ${caso}`, async (t) => {
    const api = await iniciar(t);
    if (valido) {
      const equipo = await alta(api, 'Router', stock);
      assert.equal(equipo.stock, stock);
    } else {
      await comprobarRechazo(await api.post({ nombre: 'Router', stock }));
      assert.deepEqual(await leer(api), []);
    }
  });
}

const casosNombre = [
  ['un carácter', 'A', 'A'],
  ['recorta espacios', '  Router  ', 'Router'],
  ['100 caracteres', 'a'.repeat(100), 'a'.repeat(100)],
  ['100 emojis', '😀'.repeat(100), '😀'.repeat(100)],
  ['vacío', '', null],
  ['solo espacios', '   ', null],
  ['101 caracteres', 'a'.repeat(101), null],
  ['101 emojis', '😀'.repeat(101), null],
  ['número', 42, null],
  ['nulo', null, null],
  ['arreglo', ['Router'], null],
];

for (const [caso, nombre, esperado] of casosNombre) {
  test(`Nombre: ${caso}`, async (t) => {
    const api = await iniciar(t);
    if (esperado !== null) {
      const equipo = await alta(api, nombre, 2);
      assert.equal(equipo.nombre, esperado);
    } else {
      await comprobarRechazo(await api.post({ nombre, stock: 2 }));
      assert.deepEqual(await leer(api), []);
    }
  });
}

const casosUmbral = [
  ['omitido', '', 5],
  ['cero', '?umbral=0', 0],
  ['positivo', '?umbral=3', 3],
  ['máximo', `?umbral=${MAX}`, MAX],
  ['vacío', '?umbral=', null],
  ['negativo', '?umbral=-1', null],
  ['decimal', '?umbral=1.5', null],
  ['ceros iniciales', '?umbral=01', null],
  ['signo positivo', '?umbral=%2B3', null],
  ['espacio', '?umbral=%203', null],
  ['notación científica', '?umbral=1e2', null],
  ['texto', '?umbral=abc', null],
  ['excede el máximo', `?umbral=${MAX + 1}`, null],
  ['repetido', '?umbral=3&umbral=4', null],
];

for (const [caso, consulta, esperado] of casosUmbral) {
  test(`Umbral: ${caso}`, async (t) => {
    const api = await iniciar(t);
    const ruta = `/productos/stock-bajo${consulta}`;

    if (esperado === null) {
      await comprobarRechazo(await api.get(ruta));
      return;
    }

    const equipo = await alta(api, 'En el límite', esperado);
    if (esperado < MAX) await alta(api, 'Fuera del límite', esperado + 1);
    assert.deepEqual(await leer(api, ruta), [equipo]);
  });
}

test('Integración: listado inicial vacío', async (t) => {
  assert.deepEqual(await leer(await iniciar(t)), []);
});

test('Integración: el listado contiene el alta completa', async (t) => {
  const api = await iniciar(t);
  const equipo = await alta(api, 'Router', 2);
  assert.deepEqual(await leer(api), [equipo]);
});

test('Integración: dos altas generan IDs distintos', async (t) => {
  const api = await iniciar(t);
  const primero = await alta(api, 'Router', 2);
  const segundo = await alta(api, 'Router', 2);
  assert.notEqual(primero.id, segundo.id);
});

test('Integración: el listado conserva el orden de alta', async (t) => {
  const api = await iniciar(t);
  const primero = await alta(api, 'Router', 2);
  const segundo = await alta(api, 'Switch', 1);
  assert.deepEqual(await leer(api), [primero, segundo]);
});

test('Integración: un rechazo conserva el inventario anterior', async (t) => {
  const api = await iniciar(t);
  const equipo = await alta(api, 'Router', 2);
  await comprobarRechazo(await api.post({ nombre: 'Switch', stock: -1 }));
  assert.deepEqual(await leer(api), [equipo]);
});

test('Integración: dos instancias tienen estados aislados', async (t) => {
  const primera = await iniciar(t);
  const segunda = await iniciar(t);
  const equipo = await alta(primera, 'Router', 2);
  assert.deepEqual(await leer(primera), [equipo]);
  assert.deepEqual(await leer(segunda), []);
});

test('Integración: el alta devuelve id, nombre y stock', async (t) => {
  const api = await iniciar(t);
  const equipo = await alta(api, 'Router', 2);
  assert.equal(typeof equipo.id, 'string');
  assert.deepEqual(Object.keys(equipo).sort(), ['id', 'nombre', 'stock']);
});

test('Integración: un cuerpo vacío se rechaza', async (t) => {
  const api = await iniciar(t);
  await comprobarRechazo(await api.post({}));
});

test('Integración: un alta sin stock se rechaza', async (t) => {
  const api = await iniciar(t);
  await comprobarRechazo(await api.post({ nombre: 'Router' }));
});

test('Integración: un alta sin nombre se rechaza', async (t) => {
  const api = await iniciar(t);
  await comprobarRechazo(await api.post({ stock: 2 }));
});

test('Integración: un rechazo no impide un alta posterior', async (t) => {
  const api = await iniciar(t);
  await comprobarRechazo(await api.post({ nombre: '', stock: 2 }));
  const equipo = await alta(api, 'Router', 2);
  assert.deepEqual(await leer(api), [equipo]);
});

const casosFiltro = [
  ['inventario vacío', [], 3, []],
  ['Router 2 con umbral 3', [2], 3, [0]],
  ['Router 2 con umbral 1', [2], 1, []],
  ['igualdad con el umbral', [2], 2, [0]],
  ['cero con umbral cero', [0], 0, [0]],
  ['positivo con umbral cero', [1], 0, []],
  ['máximo con umbral máximo', [MAX], MAX, [0]],
  ['máximo fuera del filtro', [MAX], MAX - 1, []],
  ['mezcla de stocks', [2, 8, 1], 3, [0, 2]],
  ['todos coinciden', [2, 0, 1], 2, [0, 1, 2]],
  ['ninguno coincide', [6, 7], 5, []],
  ['varios equipos en el límite', [2, 2, 3], 2, [0, 1]],
  ['umbral máximo incluye stocks distintos', [MAX, 0], MAX, [0, 1]],
  ['umbral cero excluye los demás', [1, 0, 2, 0], 0, [1, 3]],
  ['límite intermedio', [4, 3, 5], 4, [0, 1]],
];

for (const [caso, stocks, umbral, indices] of casosFiltro) {
  test(`Stock bajo: ${caso}`, async (t) => {
    const api = await iniciar(t);
    const equipos = [];

    for (const [i, stock] of stocks.entries()) {
      equipos.push(await alta(api, i === 0 ? 'Router' : `Equipo ${i + 1}`, stock));
    }

    const filtrados = await leer(api, `/productos/stock-bajo?umbral=${umbral}`);
    assert.deepEqual(filtrados, indices.map((i) => equipos[i]));
    assert.deepEqual(await leer(api), equipos);
  });
}