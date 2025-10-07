// Datos
let frutas = [];                
let editIndex = null;           

// Referencias al DOM 
const inputIndice = document.getElementById("indice");
const inputFruta  = document.getElementById("fruta");
const btnGuardar  = document.getElementById("agregar");
const tbody       = document.getElementById("lista");

// Utilidades de almacenamiento
function cargar() {
  const guardado = localStorage.getItem("frutas");
  if (guardado) {
    try {
      frutas = JSON.parse(guardado);
    } catch (e) {
      frutas = [];
    }
  }
}
function guardar() {
  localStorage.setItem("frutas", JSON.stringify(frutas));
}

// Tabla
function render() {
  tbody.innerHTML = "";
  
  frutas.forEach((valor, i) => {
    const tr = document.createElement("tr");

    const tdIdx   = document.createElement("td");
    const tdValor = document.createElement("td");
    const tdAct   = document.createElement("td");

    tdIdx.textContent   = i + 1;      
    tdValor.textContent = valor;

    // Botones por fila
    const divBtns = document.createElement("div");
    divBtns.className = "acciones";

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";
    btnEliminar.className = "btn-eliminar";

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.className = "btn-editar";

    // Eliminar (usando findIndex + splice como en tu primer código) 
    btnEliminar.addEventListener("click", () => {
      // findIndex por valor (elimina la primera coincidencia)
      const indiceAEliminar = frutas.findIndex(f => f === valor);
      if (indiceAEliminar !== -1) {
        frutas.splice(indiceAEliminar, 1); 
        guardar();
        
        editIndex = null;
        actualizarPlaceholderIndice();
        render();
      }
    });

    btnEditar.addEventListener("click", () => {
      // Coloco el índice visible (i+1) en el input de índice
      inputIndice.value = i + 1;
      inputFruta.value  = valor;
      editIndex = i; // estoy editando esta posición
    });

    divBtns.appendChild(btnEliminar);
    divBtns.appendChild(btnEditar);
    tdAct.appendChild(divBtns);

    tr.appendChild(tdIdx);
    tr.appendChild(tdValor);
    tr.appendChild(tdAct);
    tbody.appendChild(tr);
  });
}

// Ayuda: índice por defecto = length + 1 
function actualizarPlaceholderIndice() {
  // Si no estoy editando, el índice por defecto es length+1 (para agregar al final)
  if (editIndex === null) {
    inputIndice.placeholder = `Auto: ${frutas.length + 1}`;
    inputIndice.value = ""; // vacío indica "auto"
  }
}

// Guardar / Actualizar (Agregar o Editar)
btnGuardar.addEventListener("click", () => {
  const valor = inputFruta.value.trim();

  let idx = parseInt(inputIndice.value, 10);
  if (isNaN(idx) || idx < 1) {
    idx = frutas.length + 1;
  }

  if (!valor) {
    alert("Por favor escribe una fruta.");
    return;
  }

  // === MODO EDITAR (editIndex !== null): reemplazo en esa posición ===
  if (editIndex !== null) {
    // Reemplazo usando splice(posición, 1, nuevoValor)
    frutas.splice(editIndex, 1, valor);
    editIndex = null; // salgo de modo edición
  } else {
    // MODO AGREGAR
    
    if (idx === frutas.length + 1) {
      frutas.push(valor);
    } else if (idx >= 1 && idx <= frutas.length) {
      // Reemplazo en esa posición visible (1-based -> 0-based)
      frutas.splice(idx - 1, 1, valor);
    } else {
      // Si el índice es mayor a length+1, lo ignoro y agrego al final
      frutas.push(valor);
    }
  }

  guardar();
  render();
  actualizarPlaceholderIndice();

  // Limpio inputs
  inputFruta.value = "";
  inputIndice.value = "";
});

// Inicio
cargar();
render();
actualizarPlaceholderIndice();





let numeros = [1200, 1500, 2000, 3500, 4500];

numeros.splice(1, 2, 100, 200);

console.log(numeros);

