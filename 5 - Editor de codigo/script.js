

// Obtenemos elementos del DOM
const codeEditor = document.getElementById("code-editor");
const outputDiv = document.getElementById("output");
const runButton = document.getElementById("run-button");


runButton.addEventListener("click", runCode);

//Definimos funcion que correda el codigo
function runCode () {
  const code = codeEditor.value;

  try {
    // con eval(), interpretamos el texto como codigo JS y
    // ejecutandolo en el mismo momento
    const result = eval(code);

    // El texto de contenido que pondremos dentro del outputDiv,
    // será lo del contenido de la constante result.
    outputDiv.textContent = result;

  } catch (error) {
    // Si todo saliera mal, definimos como texto de contenido
    // 'Error: menasje de error'
    outputDiv.textContent = `Error: ${error.message}`;
  }
}
