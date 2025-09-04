/* Que necesito?
1 - Captar el movimiento de los sliders R G B
2 - Que los valores de cada slider se representen en el <p>RGB()
3 - Que se manifieste el color en el colorDisplay
4 - Que el boton 'Copiar', guarde en el portapapeles el codigo RGB
*/

const rRange = document.getElementById("rRange");
const gRange = document.getElementById("gRange");
const bRange = document.getElementById("bRange");

/* El color que se va a mostrar */
const colorDisplay = document.getElementById("colorDisplay");

/* Los valores del color resultante */
const rgbValue = document.getElementById("rgbValue");


/* Necesito funcion para actualizar los valores de casa slide
a medida que los voy moviendo */
function updateColor() {
  const r = rRange.value;
  const g = gRange.value;
  const b = bRange.value;

  /* Ahora una variable que será el texto de los valores que vaya eligiendo */
  const rgbString = `RGB(${r}, ${g}, ${b})`;

  /* Asignacion a una propiedad de un objeto.
  A la variable colorDisplay, le cambiaremos el color de fondo desde
  JS (con camelCase) accediendo asi a su objeto de estilos con el metodo '.style'*/
  colorDisplay.style.backgroundColor = rgbString;
  rgbValue.textContent = rgbString;
}

/* Cada vez que se modifique algun valor de algun input, se actualizará el resultado
de la funcion que traduce los valores a color */
rRange.addEventListener("input", updateColor);
gRange.addEventListener("input", updateColor);
bRange.addEventListener("input", updateColor);

/* si la funcion updateColor no se invocara aqui,
los valores de rgb serian 0, 0, 0 (blanco).
En caso se estar activada, los tres serian 128 (gris) */
updateColor();

const copyButton = document.getElementById("copyButton");

/* Como la funcion requiere material de la API,
utilizamos una promesa para gestionar el proceso */
copyButton.addEventListener(("click"), () => {
  navigator.clipboard.writeText(rgbValue.textContent)
  .then(() => {
    alert('Color copiado al portapapeles!')
  })

  .catch(err => {
    console.log('Error al copiar el texto', err)
    alert('No se pudo copiar el error')
  })
})
