const registro = document.querySelector('#registro');
const consulta = document.querySelector('#consulta');
const nombre = document.querySelector('#nombre');
const stock = document.querySelector('#stock');
const soloStockBajo = document.querySelector('#solo-stock-bajo');
const umbral = document.querySelector('#umbral');
const mensaje = document.querySelector('#mensaje');
const equipos = document.querySelector('#equipos');

async function pedir(ruta, opciones) {
  const respuesta = await fetch(ruta, opciones);
  const datos = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(datos.error?.mensaje || `Error HTTP ${respuesta.status}`);
  }

  return datos;
}

async function listar() {
  const ruta = soloStockBajo.checked
    ? `/productos/stock-bajo?umbral=${encodeURIComponent(umbral.value)}`
    : '/productos';

  const listado = await pedir(ruta);
  const filas = listado.map((equipo) => {
    const fila = document.createElement('tr');
    fila.insertCell().textContent = equipo.nombre;
    fila.insertCell().textContent = equipo.stock;
    return fila;
  });

  equipos.replaceChildren(...filas);
  mensaje.textContent = listado.length
    ? `Equipos encontrados: ${listado.length}`
    : 'No hay equipos para esta consulta.';
}

function mostrarError(error) {
  mensaje.textContent = error.message;
}

registro.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  const boton = registro.querySelector('button');
  boton.disabled = true;

  try {
    await pedir('/productos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: nombre.value, stock: stock.valueAsNumber }),
    });
    registro.reset();
    soloStockBajo.checked = false;
    await listar();
  } catch (error) {
    mostrarError(error);
  } finally {
    boton.disabled = false;
  }
});

consulta.addEventListener('submit', (evento) => {
  evento.preventDefault();
  listar().catch(mostrarError);
});

listar().catch(mostrarError);