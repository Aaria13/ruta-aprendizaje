// 1. Referencias a elementos del DOM
const parrafo = document.getElementById("mensaje");
const boton = document.getElementById("btn-cambiar");

// 2. Evento 
boton.addEventListener("click", function() {
  parrafo.textContent ="El DOM respondío: mensaje actualizado 👌";
});

// Referencias del mini-ejercicio 
const input = document.getElementById("text-item");
const botonAgregar = document.getElementById("btn-agregar");
const lista = document.getElementById("lista");

// Evento para agregar un ítem
botonAgregar.addEventListener("click", function () {
  const texto = input.value.trim();
  
  if (texto === "") {
    console.log("Nada que agregar.");
    return;
  }

  // Crear <li>
  const nuevoItem = document.createElement("li");
  nuevoItem.textContent = texto;

  // Insertarlo a la lista
  lista.appendChild(nuevoItem);

  // Limpiar campo de texto
  input.value = "";
});