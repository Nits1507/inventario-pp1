const assert = require('node:assert/strict');
const test = require('node:test');
const { normalizarNombre, esStockValido, interpretarUmbral } = require('../src/dominio');

test('El nombre se recorta y mide en puntos de código Unicode', () => {
  assert.equal(normalizarNombre('  Router  '), 'Router');
  assert.equal(normalizarNombre('😀'.repeat(100)), '😀'.repeat(100));
  assert.equal(normalizarNombre('😀'.repeat(101)), null);
  assert.equal(normalizarNombre('   '), null);
  assert.equal(normalizarNombre(42), null);
});

test('El stock admite ambos extremos como enteros sin coerción', () => {
  for (const stock of [0, 2147483647]) assert.equal(esStockValido(stock), true);
  for (const stock of [-1, 0.5, 2147483648, '2', null, NaN]) {
    assert.equal(esStockValido(stock), false);
  }
});

test('El umbral acepta solo la representación decimal canónica', () => {
  assert.equal(interpretarUmbral(undefined), 5);
  assert.equal(interpretarUmbral('0'), 0);
  assert.equal(interpretarUmbral('2147483647'), 2147483647);
  for (const valor of ['01', '1\n', '1.0', '1e0', '+1', '-0', '2147483648', ['1', '2']]) {
    assert.equal(interpretarUmbral(valor), null);
  }
});
