const MAX_ENTERO = 2147483647;
const UMBRAL_PREDETERMINADO = 5;

function normalizarNombre(nombre) {
  if (typeof nombre !== 'string') return null;
  const limpio = nombre.trim();
  return limpio && [...limpio].length <= 100 ? limpio : null;
}

function esStockValido(stock) {
  return Number.isInteger(stock) && stock >= 0 && stock <= MAX_ENTERO;
}

function interpretarUmbral(valor) {
  if (valor === undefined) return UMBRAL_PREDETERMINADO;
  if (typeof valor !== 'string') return null;
  const numero = Number(valor);
  return esStockValido(numero) && String(numero) === valor ? numero : null;
}

module.exports = { normalizarNombre, esStockValido, interpretarUmbral };
