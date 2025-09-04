// PRO

// Cuando quiero agregar un listener a un elemento que no existe en el DOM al momento de cargar la página,
// debo asegurarme de que el código se ejecute después de que el DOM esté completamente cargado.
// Una forma común de hacerlo es envolver el código en un evento 'DOMContentLoaded'.
// Pero en este caso, como el script está al final del body, no es estrictamente necesario.

// Cuando se presiona Enter en el input "Peso", enfoca el input "Altura"
document.getElementById("weight").addEventListener("keydown", function(event) {
if (event.key === "Enter") {
  event.preventDefault();
  // Evita que envie el formulario o ejecute otras cosas
  document.getElementById("height").focus();
}
})

document.getElementById("height").addEventListener("keydown", function(event) {
if (event.key === "Enter") {
  event.preventDefault();
  // Evita que envie el formulario o ejecute otras cosas
  document.getElementById("calcBtn").click();
}
})


function calculateBMIPro() {
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value) / 100;
    const activity = document.querySelector('inpnut[name="activity"]:checked')?.value || 'sedentario';

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
      document.getElementById("result").style.color = "red";
      document.getElementById("result").textContent = "Por favor, introduce valores válidos.";
      return;
    }
    /* Explicación
    document.getElementById("weight")
    Busca el elemento en el HTML que tenga el atributo id="weight".
    Seguramente es un <input> donde el usuario escribe su peso.

    .value
    Obtiene el valor actual que escribió el usuario en ese input.
    Importante: lo que devuelve es siempre un string (texto), aunque el usuario haya puesto un número.

    parseFloat(...)
    Convierte ese texto en un número decimal (float).
    Ejemplo: "72.5" → 72.5.
    Si el valor no es numérico, devuelve NaN (Not a Number).

    .trim() es un método de los strings en JavaScript que elimina los espacios en blanco al principio y al final del texto.
    Ejemplo:
    " 72.5 ".trim() → "72.5"
    " ".trim() → "" (cadena vacía)

    Agregar .trim() después de .value es una buena práctica porque asegura que se use un valor limpio, sin espacios de más, antes de convertirlo en número.
    */


    const bmi = (weight / (height * height)).toFixed(2);
    let interpretation = "";

    if (activity === "sedentario"){
      if (bmi < 18.5) interpretation = "Bajo de peso";
      else if (bmi < 25) interpretation = "Normal";
      else if (bmi < 30) interpretation = "Sobrepeso";
      else if (bmi < 35) interpretation = "Obesidad grado 1";
      else if (bmi < 40) interpretatiobn = "Obesidad grado 2";
      else interpretation = "Obesidad grado 3";
    } else if (activity === "musculo"){
      if (bmi < 18.5) interpretation = "Bajo de peso";
      else if (bmi < 25) interpretation = "Normal";
      else interpretation = "Sobrepeso u obesidad aparente (puede ser musculo si eres culturista)";
    } else if (activity === "cardio"){
      if (bmi < 18.5) interpretation = "Bajo de peso";
      else if (bmi < 25) interpretation = "Normal";
      else if (bmi < 30) interpretation = "Sobrepeso";
      else interpretation = "Obesidad (puede ser musculo si eres atleta de alto rendimiento)";
    }
      document.getElementById("result").textContent = `Tu BMI es: ${bmi}`;
    }

//Ejecutar calculo al hacer click en el boton
  document.getElementById("calcBtn").addEventListener("click", calculateBMIPro);
