/*
Voy a necesitar:
1 - Capturar la tarea que escriba el usuario en el input
2 - Que el boton para añadir la tarea, funcione. Entonces le voy a asignar una funcion al elemento del boton.
3 - Mostrar una lista de las tareas agregadas por el usuario.
4 - Agregar un boton para eliminar la tarea.
*/

const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

// se crea una variable del tipo let para almacenar de forma temporal,
// un elemento o tarea que se esta agregando.
let taskItem;

function addTask() {
/* obtenemos el texto que escribio el usuario y le quitamos los espacios en blanco
 al inicio y al final del texto. */
  const taskText = taskInput.value.trim();

  if(taskText !== "") { // si el texto no esta vacio
    // creamos un nuevo elemento de lista (li)
    taskItem = document.createElement("li");
    taskItem.innerHTML = `<span>${taskText}</span>
    <button class="delete-btn" >Eliminar</button>`;

    const deleteBtn = taskItem.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", deleteTask);
    taskList.appendChild(taskItem);
    taskInput.value = "";
  }
  /* el IF
   Si hay algo en taskText o taskText existe,
   entonces se creará el elemento de lista en el HTML y lo referenciaremos como taskItem.
   Dentro de ese elemento (taskItem) vamos a agregar dos cosas, un elemento span con texto
   de la tarea y un boton con la clase delete-btn para eliminarla.

   El elemento cuya clase sea delete-btn, lo vamos a definir como un boton de eliminacion (deleteBtn).
   le vamos a decir que este atento a los clicks y ejecute la funcion de borrar la tarea (deleteTask).
   A la seccion de la lista de tareas (taskList), le vamso a agregar (append) un nodo o hijo (child) que será un taskItem
   */
}

function toggleComplete () {
  this.classList.toggle("complete")
}

function deleteTask(){
  this.parentElement.remove();
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
})

taskList.addEventListener("click", function (e) {
  if (e.target.tagName === "SPAN") {
    e.target.classList.toggle("complete")
  }
})

taskList.addEventListener("click", function (e) {
  if (e.target.classList.contains()){
    e.target.parentElement.remove()
  }
})
