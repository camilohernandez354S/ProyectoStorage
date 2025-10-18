// Variables principales con nombres claros
let listaDeTareas = []; // Arreglo que contiene todas las tareas

// Referencias a los elementos del HTML
const campoTexto = document.getElementById("entradaTarea");
const botonAgregar = document.getElementById("botonAgregar");
const listaHTML = document.getElementById("listaTareas");
const filtroSeleccionado = document.getElementById("selectorFiltro");

// Esta función carga las tareas guardadas desde LocalStorage
function cargarTareasGuardadas() {
    const tareasGuardadas = localStorage.getItem("miListaTareas");
    if (tareasGuardadas) {
        listaDeTareas = JSON.parse(tareasGuardadas);
    } else {
        listaDeTareas = [];
    }
}

// Esta función guarda las tareas en LocalStorage
function guardarTareas() {
    localStorage.setItem("miListaTareas", JSON.stringify(listaDeTareas));
}

// Esta función muestra las tareas en pantalla según el filtro actual
function mostrarTareas() {
    // Limpiar la lista antes de mostrar las tareas
    listaHTML.innerHTML = "";
    
    // Obtener el filtro guardado en SessionStorage
    const filtroActual = sessionStorage.getItem("filtroTareas") || "todas";
    filtroSeleccionado.value = filtroActual;
    
    // Filtrar las tareas según el filtro seleccionado
    let tareasAMostrar = [];
    if (filtroActual === "completadas") {
        tareasAMostrar = listaDeTareas.filter(tarea => tarea.completada === true);
    } else if (filtroActual === "pendientes") {
        tareasAMostrar = listaDeTareas.filter(tarea => tarea.completada === false);
    } else {
        tareasAMostrar = listaDeTareas;
    }
    
    // Crear elementos HTML para cada tarea
    tareasAMostrar.forEach((tarea, indice) => {
        const elementoLista = document.createElement("li");
        
        // Agregar clase si está completada
        if (tarea.completada) {
            elementoLista.classList.add("tarea-completada-item");
        }
        
        // Crear el texto de la tarea
        const textoElemento = document.createElement("span");
        textoElemento.textContent = tarea.texto;
        textoElemento.classList.add("tarea-texto");
        if (tarea.completada) {
            textoElemento.classList.add("tarea-completada");
        }
        
        // Crear contenedor de botones
        const contenedorBotones = document.createElement("div");
        contenedorBotones.classList.add("contenedor-botones");
        
        // Crear botón para cambiar estado
        const botonCompletar = document.createElement("button");
        botonCompletar.textContent = tarea.completada ? "Desmarcar" : "Completar";
        botonCompletar.classList.add("boton-completar");
        botonCompletar.onclick = () => cambiarEstadoTarea(indice);
        
        // Crear botón para eliminar
        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.classList.add("boton-eliminar");
        botonEliminar.onclick = () => eliminarTarea(indice);
        
        // Agregar botones al contenedor
        contenedorBotones.appendChild(botonCompletar);
        contenedorBotones.appendChild(botonEliminar);
        
        // Agregar elementos al li
        elementoLista.appendChild(textoElemento);
        elementoLista.appendChild(contenedorBotones);
        
        // Agregar el li a la lista
        listaHTML.appendChild(elementoLista);
    });
}

// Esta función agrega una nueva tarea a la lista
function agregarTarea() {
    const textoTarea = campoTexto.value.trim();
    
    // Verificar que el campo no esté vacío
    if (textoTarea === "") {
        alert("Por favor escribe una tarea.");
        return;
    }
    
    // Crear nueva tarea
    const nuevaTarea = {
        texto: textoTarea,
        completada: false
    };
    
    // Agregar la tarea al arreglo
    listaDeTareas.push(nuevaTarea);
    
    // Guardar las tareas y limpiar el campo
    guardarTareas();
    campoTexto.value = "";
    
    // Actualizar la vista
    mostrarTareas();
}

// Esta función cambia el estado de una tarea (completada/no completada)
function cambiarEstadoTarea(indice) {
    // Encontrar la tarea real en el arreglo original
    const tareaReal = listaDeTareas.find(tarea => tarea.texto === listaDeTareas[indice].texto);
    if (tareaReal) {
        tareaReal.completada = !tareaReal.completada;
        guardarTareas();
        mostrarTareas();
    }
}

// Esta función elimina una tarea de la lista
function eliminarTarea(indice) {
    if (confirm("¿Estás seguro de que quieres eliminar esta tarea?")) {
        // Encontrar el elemento li correspondiente
        const elementosLi = listaHTML.querySelectorAll("li");
        const elementoAEliminar = elementosLi[indice];
        
        if (elementoAEliminar) {
            // Agregar clase de animación
            elementoAEliminar.classList.add("eliminando");
            
            // Esperar a que termine la animación antes de eliminar
            setTimeout(() => {
                listaDeTareas.splice(indice, 1);
                guardarTareas();
                mostrarTareas();
            }, 300); // 300ms coincide con la duración de la animación CSS
        }
    }
}

// Esta función cambia el filtro y lo guarda en SessionStorage
function cambiarFiltro() {
    const filtroNuevo = filtroSeleccionado.value;
    sessionStorage.setItem("filtroTareas", filtroNuevo);
    mostrarTareas();
}

// Esta función inicializa la aplicación cuando se carga la página
function inicializarAplicacion() {
    // Cargar tareas guardadas
    cargarTareasGuardadas();
    
    // Mostrar las tareas
    mostrarTareas();
    
    // Agregar eventos a los botones
    botonAgregar.addEventListener("click", agregarTarea);
    filtroSeleccionado.addEventListener("change", cambiarFiltro);
    
    // Permitir agregar tarea presionando Enter
    campoTexto.addEventListener("keypress", function(evento) {
        if (evento.key === "Enter") {
            agregarTarea();
        }
    });
}

// Inicializar la aplicación cuando se carga la página
document.addEventListener("DOMContentLoaded", inicializarAplicacion);
