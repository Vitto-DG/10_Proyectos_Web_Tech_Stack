// Lite, como en el curso

// Variable global: por defecto, plan simple
let plan = "simple";

// Funcion que se llama desde botones o selectores del HTML
function serPlan(selectedPlan) {
  plan = selectedPlan;
  console.log("Plan seleccionado:", plan); // Debug para ver si cambia
}

function calculateBMI() {
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value) / 100;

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
  if ( weight && height) {
    /* Copilot recomienda:
    const bmi = weight / (height * height);
    document.getElementById("result").innerText = "Tu BMI es: " + bmi.toFixed(2); // Redondea a 2 decimales
  } */
    const bmi = (weight / (height * height)).toFixed(2);
    document.getElementById("result").textContent = `Tu BMI es: ${bmi}`;
  } else { // en caso de no haber ingresado peso o altura
    document.getElementById("result").style.color = "red"; // Mostrara el mensaje en color rojo
    document.getElementById("result").textContent = "Por favor, introduce valores válidos.";
  }
}


