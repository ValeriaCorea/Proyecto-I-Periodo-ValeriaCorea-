
// Creamos la función independiente para que ordene de forma directa
function ordenarContactosProceso(ordenAscendente) {
    const tbody = document.querySelector("table tbody");
    if (!tbody) return;

    // Extraemos las filas de la tabla como un Array
    const filas = Array.from(tbody.querySelectorAll("tr"));

    filas.sort((filaA, filaB) => {
        // Buscamos la celda del nombre que tiene la clase 
        const celdaA = filaA.querySelector(".user-cell");
        const celdaB = filaB.querySelector(".user-cell");

        if (!celdaA || !celdaB) return 0;

        // Capturamos los nombres limpios en minúsculas
        const nombreA = celdaA.textContent.trim().toLowerCase();
        const nombreB = celdaB.textContent.trim().toLowerCase();

        // Comparamos alfabéticamente
        if (ordenAscendente) {
            return nombreA.localeCompare(nombreB);
        } else {
            return nombreB.localeCompare(nombreA);
        }
    });

    // Reinsertamos las filas ordenadas dentro de la tabla
    filas.forEach(fila => tbody.appendChild(fila));
}

// 2. Controladores de eventos para la carga y el botón
document.addEventListener("DOMContentLoaded", function () {
    const btnOrdenar = document.getElementById("btn-ordenar-alfabetico");
    let ordenAscendente = true; // Alterna entre A-Z y Z-A


    setTimeout(() => {
        ordenarContactosProceso(true);
    }, 50);


    if (btnOrdenar) {
        btnOrdenar.addEventListener("click", function () {
    
            ordenAscendente = !ordenAscendente; 
            
            ordenarContactosProceso(ordenAscendente);

     
            const textoEtiqueta = btnOrdenar.querySelector(".txt-ordenar");
            if (textoEtiqueta) {
                textoEtiqueta.textContent = ordenAscendente ? "Ordenar: Z - A" : "Ordenar: A - Z";
            }
        });
    }
});


document.addEventListener("DOMContentLoaded", function () {
    const inputBuscar = document.getElementById("inputBuscar");
    const btnLimpiar = document.getElementById("btn-limpiar-busqueda");

    // Acción para restablecer todo al hacer clic en la X
    if (btnLimpiar && inputBuscar) {
        btnLimpiar.addEventListener("click", function () {
            inputBuscar.value = ""; 
            btnLimpiar.style.display = "none"; 
            
            const tbody = document.querySelector("table tbody");
            if (tbody) {
                const filas = tbody.querySelectorAll("tr");
                filas.forEach(fila => fila.style.display = ""); // Muestra todos los contactos de nuevo
            }
            inputBuscar.focus(); 
        });
    }
});


// ===== LÓGICA DE PAGINACIÓN DE 5 EN 5 =====
let paginaActual = 1;
const contactosPorPagina = 5;

function actualizarTablaPaginada() {
    const tbody = document.querySelector("table tbody");
    if (!tbody) return;

    // Obtenemos solo las filas visibles (por si hay filtros activos)
    const filas = Array.from(tbody.querySelectorAll("tr"));
    const totalContactos = filas.length;
    
    // Calcular páginas totales
    const totalPaginas = Math.ceil(totalContactos / contactosPorPagina) || 1;
    
    // Ajustar página actual si se sale de los límites
    if (paginaActual > totalPaginas) paginaActual = totalPaginas;
    if (paginaActual < 1) paginaActual = 1;

    // Calcular los índices de los contactos que se van a mostrar
    const inicio = (paginaActual - 1) * contactosPorPagina;
    const fin = Math.min(inicio + contactosPorPagina, totalContactos);

    // Ocultar o mostrar las filas según la página
    filas.forEach((fila, indice) => {
        if (indice >= inicio && indice < fin) {
            fila.style.display = ""; // Muestra la fila
        } else {
            fila.style.display = "none"; // Oculta la fila
        }
    });

    // Actualizar el texto informativo (Mostrando X a Y de Z)
    const textoPaginacion = document.getElementById("textoPaginacion");
    if (textoPaginacion) {
        if (totalContactos === 0) {
            textoPaginacion.textContent = "Mostrando 0 a 0 de 0 Contactos";
        } else {
            textoPaginacion.textContent = `Mostrando ${inicio + 1} a ${fin} de ${totalContactos} Contactos`;
        }
    }

    // Activar o desactivar botones/flechas si ya no hay más páginas
    const btnPrev = document.getElementById("btnPrevPage");
    const btnNext = document.getElementById("btnNextPage");
    if (btnPrev) btnPrev.disabled = (paginaActual === 1);
    if (btnNext) btnNext.disabled = (paginaActual === totalPaginas);
}

// Función que ejecutan las flechas al hacer clic
function cambiarPagina(direccion) {
    paginaActual += direccion;
    actualizarTablaPaginada();
}

// Arrancar la paginación apenas cargue la página
document.addEventListener("DOMContentLoaded", function () {
    actualizarTablaPaginada();
});



