const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function cartaAleatoria() {
  return Math.floor(Math.random() * 10) + 1;
}

function turnoMaquina() {
  let total = 0;

  console.log("\nTurno de la máquina:");

  while (total < 17) {
    let carta = cartaAleatoria();
    total += carta;
    console.log("La máquina sacó:", carta);
  }

  console.log("Total máquina:", total);
  return total;
}

function determinarGanador(jugador, maquina) {
  console.log("\nRESULTADO FINAL");
  console.log("Tu total:", jugador);
  console.log("Total máquina:", maquina);

  if (jugador > 21) {
    console.log("Te pasaste. Gana la máquina.");
  } else if (maquina > 21) {
    console.log("La máquina se pasó. ¡Ganaste!");
  } else if (jugador > maquina) {
    console.log("¡Ganaste!");
  } else if (jugador < maquina) {
    console.log("Gana la máquina.");
  } else {
    console.log("Empate.");
  }
}

function jugar() {
  let ronda = 1;
  let totalJugador = 0;

  function turnoJugador() {

    if (ronda > 3) {
      let totalMaquina = turnoMaquina();
      determinarGanador(totalJugador, totalMaquina);
      rl.close();
      return;
    }

    console.log("\n--- Ronda " + ronda + " ---");
    console.log("Tu total actual:", totalJugador);

    rl.question("¿Quieres sacar carta? (si/no): ", function(respuesta) {

      if (respuesta.toLowerCase() === "si") {

        let carta = cartaAleatoria();
        totalJugador += carta;

        console.log("Sacaste:", carta);
        console.log("Nuevo total:", totalJugador);

        if (totalJugador > 21) {
          let totalMaquina = turnoMaquina();
          determinarGanador(totalJugador, totalMaquina);
          rl.close();
          return;
        }

        ronda++;
        turnoJugador();

      } else {

        let totalMaquina = turnoMaquina();
        determinarGanador(totalJugador, totalMaquina);
        rl.close();
      }

    });
  }

  turnoJugador();
}

jugar();