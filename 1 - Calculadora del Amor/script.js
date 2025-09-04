function calculateLove () {
  const name1 = document.getElementById("name1").value.trim();
  const name2 = document.getElementById("name2").value.trim();
 /*  if (name1 === "Victorio" && name2 === "Romina") {
    message = "Acepta la propuesta de casamiento de la panaderia hdp!";
  } */
  if(name1 && name2) {
    if(
      (name1.toLowerCase() === "victorio" && name2.toLowerCase() === "romina") ||
      (name1.toLowerCase() === "romina" && name2.toLowerCase() === "victorio")
      ) {
        document.getElementById("result").style.color = 'green';
        document.getElementById("result").textContent = "Acepta la propuesta de casamiento de la panaderia hdp!";
        return;
      }
    const hash = (name1 + name2).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
    /* Explicacion de hash

    (name1 + name2)

    Junta dos strings (name1 y name2) en una sola cadena.

    Ejemplo: si name1 = "Ana" y name2 = "Luis", el resultado es "AnaLuis".

    .split('')

    Convierte la cadena en un array de caracteres individuales.

    "AnaLuis".split('') → ["A","n","a","L","u","i","s"].

    .reduce((acc, char) => acc + char.charCodeAt(0), 0)

    Recorre el array carácter por carácter.

    char.charCodeAt(0) devuelve el código ASCII/Unicode de ese carácter.

    "A".charCodeAt(0) → 65

    "n".charCodeAt(0) → 110

    acc (acumulador) empieza en 0 (por el segundo argumento del reduce).

    Va sumando los valores numéricos de cada carácter.
    */


    const lovePercentage = hash % 101;
    console.log(lovePercentage)

    /* La parte de los mensaje so consejos de acuerdo al resultado, fue gracias a ChatGpt */
    let message = "";

    if (lovePercentage <= 20) {
      message = "😬 Sigue buscando, no parece haber futuro...";
    } else if (lovePercentage <= 30) {
      message = "🙂 Tal vez hay una chispa, pero no te ilusiones demasiado.";
    } else if (lovePercentage <= 50) {
      message = "😉 Hay potencial, con esfuerzo puede funcionar.";
    } else if (lovePercentage <= 70) {
      message = "😍 Buena compatibilidad, ¡vale la pena intentarlo!";
    } else if (lovePercentage <= 90) {
      message = "💖 Gran conexión, podrían pensar en vivir juntos.";
    } else {
      message = "💍 ¡Amor verdadero! Están hechos el uno para el otro.";
    }

    document.getElementById("result").style.color = 'green'
    document.getElementById("result").textContent = `Tienes un ${lovePercentage} de compatibilidad! ${message}`
  } else {
    document.getElementById("result").style.color = 'red'
    document.getElementById("result").textContent = 'Se necesitan dos nombres'
  }

}


/*
Cambiar Imagen de fondo,
animacion en algunos elementos,
Elegir una fuente o letras mas elegantes
*/
