const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let puntaje = 0;

console.log("QUIZ DE CULTURA GENERAL \n");

rl.question("1️ ¿Cuál es la capital de Colombia?\nA) Medellín\nB) Bogotá\nC) Cali\nD) Cartagena\nRespuesta: ", function(r1) {

  if (r1.toLowerCase() === "b") {
    console.log("Correcto \n");
    puntaje++;
  } else {
    console.log("Incorrecto \n");
  }

  rl.question("2️ ¿Cuál es el planeta más grande?\nA) Marte\nB) Tierra\nC) Júpiter\nD) Venus\nRespuesta: ", function(r2) {

    if (r2.toLowerCase() === "c") {
      console.log("Correcto \n");
      puntaje++;
    } else {
      console.log("Incorrecto \n");
    }

    rl.question("3️¿Cuántos continentes hay?\nA) 5\nB) 6\nC) 7\nD) 8\nRespuesta: ", function(r3) {

      if (r3.toLowerCase() === "a") {
        console.log("Correcto \n");
        puntaje++;
      } else {
        console.log("Incorrecto \n");
      }

      rl.question("4️ ¿Quién pintó la Mona Lisa?\nA) Picasso\nB) Van Gogh\nC) Miguel Ángel\nD) Leonardo da Vinci\nRespuesta: ", function(r4) {

        if (r4.toLowerCase() === "d") {
          console.log("Correcto \n");
          puntaje++;
        } else {
          console.log("Incorrecto \n");
        }

        rl.question("5️ ¿En qué año llegó el hombre a la Luna?\nA) 1965\nB) 1969\nC) 1972\nD) 1959\nRespuesta: ", function(r5) {

          if (r5.toLowerCase() === "b") {
            console.log("Correcto \n");
            puntaje++;
          } else {
            console.log("Incorrecto \n");
          }

          console.log(" Puntaje final: " + puntaje + " de 5");
          rl.close();
        });

      });

    });

  });

});