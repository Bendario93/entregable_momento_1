// LLAVES DEL TALLER: DATOS PARA ENTRAR
const llaveDelMostrador = "el_Bendario";
const secretoDelTaller = "el_Bendario_chachacha93";
const tresGolpes = 3;

// CAJÓN DE LOS TESOROS: INVENTARIO DEL TALLER
const cajonDeLosTesoros = {
  destornilladorPrecision: {
    comoSeLlama: "Destornillador de precisión",
    cuantasHay: 3,
    cuantasSalieron: 1
  },
  pulseraAntiestatica: {
    comoSeLlama: "Pulsera antiestática",
    cuantasHay: 2,
    cuantasSalieron: 0
  },
  estacionAireCaliente: {
    comoSeLlama: "Estación de aire caliente para reballing",
    cuantasHay: 1,
    cuantasSalieron: 0
  }
};

// CUENTAS DEL TALLER
const contarLoQueQueda = (fierro) => {
  return fierro.cuantasHay - fierro.cuantasSalieron;
};

const sacarLaCuenta = (diasDeDemora, cobroPorDia) => {
  return diasDeDemora * cobroPorDia;
};

// QUIEN TOCA LA PUERTA: CONTROL DE ENTRADA
function quienTocaLaPuerta() {
  let golpesDados = 0;

  while (golpesDados < tresGolpes) {
    const quienEntra = prompt("Usuario:");
    const claveDicha = prompt("Contraseña:");

    if (
      quienEntra === llaveDelMostrador &&
      claveDicha === secretoDelTaller
    ) {
      console.log("Acceso concedido al inventario de la fierretería digo ferreteria Bendario.");
      return true;
    }

    golpesDados++;
    const golpesQueQuedan = tresGolpes - golpesDados;

    if (golpesQueQuedan > 0) {
      alert(`Datos incorrectos. Quedan ${golpesQueQuedan} intentos.`);
    } else {
      alert("Acceso bloqueado en el sistema de mantenimiento Bendario.");
    }
  }

  return false;
}

// MANOS A LA OBRA: MOSTRADOR DE OPERACIONES
function manosALaObra() {
  let caminoEscogido = "";

  while (caminoEscogido !== "4") {
    caminoEscogido = prompt(
      "Mantenimiento de equipos de cómputo Bendario\n" +
      "1. Consultar disponibilidad\n" +
      "2. Registrar préstamo\n" +
      "3. Calcular recargo por retraso\n" +
      "4. Salir"
    );

    if (caminoEscogido === null) {
      caminoEscogido = "4";
    }

    switch (caminoEscogido) {
      case "1": {
        const fierroSolicitado = prompt(
          "Escribe: destornilladorPrecision, pulseraAntiestatica o estacionAireCaliente"
        );

        const fierroEncontrado = cajonDeLosTesoros[fierroSolicitado];

        if (fierroEncontrado === undefined) {
          console.log("Herramienta no registrada en el inventario Bendario.");
        } else {
          const piezasQueQuedan = contarLoQueQueda(fierroEncontrado);
          console.log(`${fierroEncontrado.comoSeLlama}: ${piezasQueQuedan} disponibles.`);
        }
        break;
      }

      // SALIDA DE HERRAMIENTAS DEL TALLER
      case "2": {
        const fierroSolicitado = prompt(
          "¿Qué herramienta deseas prestar? (destornilladorPrecision, pulseraAntiestatica o estacionAireCaliente)"
        );

        const fierroEncontrado = cajonDeLosTesoros[fierroSolicitado];

        if (fierroEncontrado === undefined) {
          console.log("Herramienta no registrada en el inventario Bendario.");
        } else if (contarLoQueQueda(fierroEncontrado) > 0) {
          fierroEncontrado.cuantasSalieron++;
          console.log(`Préstamo registrado: ${fierroEncontrado.comoSeLlama}.`);
        } else {
          console.log(`No quedan unidades disponibles de ${fierroEncontrado.comoSeLlama}.`);
        }
        break;
      }

      // CUENTAS POR DEMORAS
      case "3": {
        const diasDeDemora = Number(prompt("¿Cuántos días de retraso?"));
        const cobroPorDia = Number(prompt("¿Cuál es el recargo por día?"));

        if (
          Number.isInteger(diasDeDemora) &&
          diasDeDemora >= 0 &&
          Number.isFinite(cobroPorDia) &&
          cobroPorDia >= 0
        ) {
          const cuentaFinal = sacarLaCuenta(diasDeDemora, cobroPorDia);
          console.log(`Recargo por retraso: ${cuentaFinal}.`);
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

// ABRIR EL CHUZO: ARRANQUE DEL SISTEMA
function abrirElChuzo() {
  const entradaPermitida = quienTocaLaPuerta();

  if (entradaPermitida === true) {
    manosALaObra();
  }
}

abrirElChuzo();
