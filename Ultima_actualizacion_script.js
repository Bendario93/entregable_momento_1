// CREDENCIALES DEL SISTEMA
// Para un sistema real, las credenciales deben validarse en un servidor.
const USUARIO_BENDARIO = 'prestamos_bendario';
const CLAVE_BODEGA = 'taladro_2026';

// INVENTARIO
const inventario = {
  'soldador metal': { total: 5, disponibles: 5 },
  'tester electrico': { total: 8, disponibles: 8 },
  'plancha rebalinadora': { total: 4, disponibles: 4 }
};

const VALOR_MORA_POR_DIA = 2500;
let intentos = 0;
let siguienteIdPrestamo = 1;
const prestamos = [];

const $ = (id) => document.getElementById(id);

function mostrarMensaje(id, mensaje, tipo = '') {
  const elemento = $(id);
  elemento.textContent = mensaje;
  elemento.className = mensaje ? `message ${tipo}` : '';
}

function calcularHerramientasDisponiblesBendario(total, prestadas) {
  return total - prestadas;
}

const calcularMoraDevolucion = (dias) => dias * VALOR_MORA_POR_DIA;

function cargarHerramientas() {
  const selector = $('loanTool');
  selector.innerHTML = '';
  Object.keys(inventario).forEach((nombre) => {
    const opcion = document.createElement('option');
    opcion.value = nombre;
    opcion.textContent = nombre;
    selector.appendChild(opcion);
  });
}

function mostrarHerramientasBendario() {
  const contenedor = $('inventory');
  contenedor.innerHTML = '';

  Object.entries(inventario).forEach(([nombre, datos]) => {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'stat';
    const titulo = document.createElement('span');
    titulo.textContent = nombre;
    const cantidad = document.createElement('strong');
    cantidad.textContent = datos.disponibles;
    const detalle = document.createElement('span');
    detalle.className = 'muted';
    detalle.textContent = ` de ${datos.total} unidades`;
    tarjeta.append(titulo, cantidad, detalle);
    contenedor.appendChild(tarjeta);
  });
}

function mostrarPrestamosPendientes() {
  const selector = $('returnLoan');
  const tabla = $('loansTable');
  selector.innerHTML = '';
  tabla.innerHTML = '';

  const pendientes = prestamos.filter((p) => p.pendientes > 0);

  if (pendientes.length === 0) {
    const vacio = document.createElement('p');
    vacio.className = 'muted';
    vacio.textContent = 'No hay préstamos pendientes.';
    tabla.appendChild(vacio);
    const opcion = document.createElement('option');
    opcion.value = '';
    opcion.textContent = 'No hay préstamos pendientes';
    selector.appendChild(opcion);
    return;
  }

  pendientes.forEach((prestamo) => {
    const opcion = document.createElement('option');
    opcion.value = String(prestamo.id);
    opcion.textContent = `#${prestamo.id} · ${prestamo.herramienta} · ${prestamo.responsable} · ${prestamo.pendientes} pendiente(s)`;
    selector.appendChild(opcion);
  });

  const tablaHTML = document.createElement('table');
  const thead = document.createElement('thead');
  thead.innerHTML = '<tr><th>ID</th><th>Herramienta</th><th>Responsable</th><th>Pendientes</th></tr>';
  tablaHTML.appendChild(thead);
  const tbody = document.createElement('tbody');

  pendientes.forEach((prestamo) => {
    const fila = document.createElement('tr');
    [prestamo.id, prestamo.herramienta, prestamo.responsable, prestamo.pendientes]
      .forEach((valor) => {
        const celda = document.createElement('td');
        celda.textContent = String(valor);
        fila.appendChild(celda);
      });
    tbody.appendChild(fila);
  });

  tablaHTML.appendChild(tbody);
  tabla.appendChild(tablaHTML);
}

function actualizarPantalla() {
  mostrarHerramientasBendario();
  mostrarPrestamosPendientes();
}

// VALIDAR ACCESO
$('loginForm').addEventListener('submit', (evento) => {
  evento.preventDefault();
  const usuario = $('usuario').value.trim();
  const clave = $('clave').value;

  if (usuario === USUARIO_BENDARIO && clave === CLAVE_BODEGA) {
    $('loginPanel').classList.add('hidden');
    $('appPanel').classList.remove('hidden');
    mostrarMensaje('loginMessage', '');
    actualizarPantalla();
    return;
  }

  intentos += 1;
  const restantes = 3 - intentos;

  if (restantes <= 0) {
    $('loginForm').querySelector('button').disabled = true;
    mostrarMensaje('loginMessage', 'Acceso bloqueado. Se agotaron los 3 intentos.', 'error');
  } else {
    mostrarMensaje('loginMessage', `Datos incorrectos. Intentos restantes: ${restantes}.`, 'error');
  }
});

// REGISTRAR PRÉSTAMO
$('loanForm').addEventListener('submit', (evento) => {
  evento.preventDefault();

  const herramienta = $('loanTool').value;
  const unidades = Number($('loanUnits').value);
  const responsable = $('borrower').value.trim();

  if (!Number.isInteger(unidades) || unidades <= 0) {
    mostrarMensaje('loanMessage', 'Escribe una cantidad entera mayor que cero.', 'error');
    return;
  }

  if (!responsable) {
    mostrarMensaje('loanMessage', 'Indica quién será responsable del préstamo.', 'error');
    return;
  }

  if (unidades > inventario[herramienta].disponibles) {
    mostrarMensaje('loanMessage', `No hay suficientes unidades. Disponibles: ${inventario[herramienta].disponibles}.`, 'error');
    return;
  }

  inventario[herramienta].disponibles = calcularHerramientasDisponiblesBendario(
    inventario[herramienta].disponibles, unidades
  );

  prestamos.push({
    id: siguienteIdPrestamo++,
    herramienta,
    responsable,
    prestadas: unidades,
    pendientes: unidades
  });

  mostrarMensaje('loanMessage', `Préstamo registrado: ${unidades} ${herramienta}(s) para ${responsable}.`, 'success');
  $('loanForm').reset();
  actualizarPantalla();
});

// REGISTRAR DEVOLUCIÓN
$('returnForm').addEventListener('submit', (evento) => {
  evento.preventDefault();

  const idPrestamo = Number($('returnLoan').value);
  const unidades = Number($('returnUnits').value);
  const diasRetraso = Number($('lateDays').value);
  const prestamo = prestamos.find((p) => p.id === idPrestamo && p.pendientes > 0);

  if (!prestamo) {
    mostrarMensaje('returnMessage', 'Selecciona un préstamo pendiente válido.', 'error');
    return;
  }

  if (!Number.isInteger(unidades) || unidades <= 0 || unidades > prestamo.pendientes) {
    mostrarMensaje('returnMessage', `La devolución no es válida. Este préstamo tiene ${prestamo.pendientes} unidad(es) pendiente(s).`, 'error');
    return;
  }

  if (!Number.isInteger(diasRetraso) || diasRetraso < 0) {
    mostrarMensaje('returnMessage', 'Los días de retraso deben ser un entero igual o mayor que cero.', 'error');
    return;
  }

  // Solo se modifica el inventario después de validar todos los datos.
  prestamo.pendientes -= unidades;
  inventario[prestamo.herramienta].disponibles += unidades;

  const mora = calcularMoraDevolucion(diasRetraso);
  mostrarMensaje(
    'returnMessage',
    `Devolución registrada. Mora estimada: $${mora.toLocaleString('es-CO')} pesos.`,
    'success'
  );

  $('returnForm').reset();
  $('lateDays').value = '0';
  actualizarPantalla();
});

$('logoutButton').addEventListener('click', () => {
  $('appPanel').classList.add('hidden');
  $('loginPanel').classList.remove('hidden');
  $('loginForm').reset();
  $('loginForm').querySelector('button').disabled = false;
  intentos = 0;
  mostrarMensaje('loginMessage', 'Sesión cerrada.');
});

cargarHerramientas();
