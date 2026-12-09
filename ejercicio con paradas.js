// LLAVES DEL TALLER: CREDENCIALES Y LÍMITE DE INTENTOS
const USUARIO_BENDARIO = "el_Bendario";
const CLAVE_BENDARIO = "el_Bendario_chachacha93";
const MAX_INTENTOS = 3;

// ESTANTE DE INVENTARIO: HERRAMIENTAS PARA MANTENIMIENTO DE COMPUTADORES
const inventarioMantenimiento = {
  destornilladorPrecision: {
    nombre: "Destornillador de precisión",
    total: 3,
    prestadas: 1
  },
  pulseraAntiestatica: {
    nombre: "Pulsera antiestática",
    total: 2,
    prestadas: 0
  },
  estacionAireCaliente: {
    nombre: "Estación de aire caliente para reballing",
    total: 1,
    prestadas: 0
  }
};

// CALCULADORA DE FUNCIONES: DISPONIBILIDAD Y RECARGO
const calcularDisponibilidadBendario = (herramienta) => {
  return herramienta.total - herramienta.prestadas;
};

const calcularRecargoBendario = (diasRetraso, valorDiario) => {
  return diasRetraso * valorDiario;
};

function validarAccesoBendario() {
  // CICLO DE ACCESO: REPITE LA SOLICITUD HASTA TRES VECES.
  let intentosUsados = 0;

  while (intentosUsados < MAX_INTENTOS) {
    const usuarioIngresado = prompt("Usuario:");
    const claveIngresada = prompt("Contraseña:");

    if (
      usuarioIngresado === USUARIO_BENDARIO &&
      claveIngresada === CLAVE_BENDARIO
    ) {
      console.log("Acceso concedido al inventario de mantenimiento Bendario.");
      return true;
    }

    intentosUsados++;
    const intentosRestantes = MAX_INTENTOS - intentosUsados;

    if (intentosRestantes > 0) {
      alert(`Datos incorrectos. Quedan ${intentosRestantes} intentos.`);
    } else {
      alert("Acceso bloqueado en el sistema de mantenimiento Bendario.");
    }
  }

  return false;
}

// MOSTRADOR DE ATENCIÓN: MENÚ PRINCIPAL DE OPERACIONES
function gestionarHerramientasBendario() {
  let opcionElegida = "";

  // CICLO DEL MENÚ: PERMITE VARIAS OPERACIONES HASTA ELEGIR SALIR.
  while (opcionElegida !== "4") {
    opcionElegida = prompt(
      "Mantenimiento de equipos de cómputo Bendario\n" +
      "1. Consultar disponibilidad\n" +
      "2. Registrar préstamo\n" +
      "3. Calcular recargo por retraso\n" +
      "4. Salir"
    );

    if (opcionElegida === null) {
      opcionElegida = "4";
    }

    switch (opcionElegida) {
      case "1": {
        const herramientaElegida = prompt(
          "Escribe: destornilladorPrecision, pulseraAntiestatica o estacionAireCaliente"
        );
        const herramienta = inventarioMantenimiento[herramientaElegida];

        if (herramienta === undefined) {
          console.log("Herramienta no registrada en el inventario Bendario.");
        } else {
          const disponibles = calcularDisponibilidadBendario(herramienta);
          console.log(`${herramienta.nombre}: ${disponibles} disponibles.`);
        }
        break;
      }

      // REGISTROS DE PRÉSTAMOS: COMPRUEBA DISPONIBILIDAD Y ACTUALIZA EL INVENTARIO.
      case "2": {
        const herramientaElegida = prompt(
          "¿Qué herramienta deseas prestar? (destornilladorPrecision, pulseraAntiestatica o estacionAireCaliente)"
        );
        const herramienta = inventarioMantenimiento[herramientaElegida];

        if (herramienta === undefined) {
          console.log("Herramienta no registrada en el inventario Bendario.");
        } else if (calcularDisponibilidadBendario(herramienta) > 0) {
          herramienta.prestadas++;
          console.log(`Préstamo registrado: ${herramienta.nombre}.`);
        } else {
          console.log(`No quedan unidades disponibles de ${herramienta.nombre}.`);
        }
        break;
      }

      // MULTAS POR RETRASOS: VALIDA LOS DATOS Y CALCULA EL RECARGO.
      case "3": {
        const diasRetraso = Number(prompt("¿Cuántos días de retraso?"));
        const valorDiario = Number(prompt("¿Cuál es el recargo por día?"));

        if (
          Number.isInteger(diasRetraso) &&
          diasRetraso >= 0 &&
          Number.isFinite(valorDiario) &&
          valorDiario >= 0
        ) {
          const recargo = calcularRecargoBendario(diasRetraso, valorDiario);
          console.log(`Recargo por retraso: ${recargo}.`);
        } else {
          console.log("Ingresa días y recargo válidos.");
        }
        break;
      }

      case "4":
        console.log("Sesión de mantenimiento Bendario finalizada.");
        break;

      default:
        console.log("Opción no válida en el menú de mantenimiento Bendario.");
    }
  }
}

function iniciarSistemaBendario() {
  const accesoConcedido = validarAccesoBendario();

  if (accesoConcedido === true) {
    gestionarHerramientasBendario();
  }
}

iniciarSistemaBendario();
