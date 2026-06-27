
// Variables globales y funciones de control de Modales

let correoSeleccionadoParaEliminar = "";

/**
 * Muestra el overlay y el formulario flotante de agregar contacto
 */
function abrirPopup() {
    const overlay = document.getElementById("overlay");
    if (overlay) {
        overlay.style.display = "flex";
    }
}

/**
 * Oculta el overlay y restablece todos los campos del formulario
 */
function cerrarPopup() {
    const overlay = document.getElementById("overlay");
    if (overlay) {
        overlay.style.display = "none";
    }
    const formulario = document.getElementById("formContacto");
    if (formulario) {
        formulario.reset();
    }
}

function abrirModalEliminar(correo) {
    correoSeleccionadoParaEliminar = correo;
    
    const inputOculto = document.getElementById("correoContactoAEliminar");
    if (inputOculto) {
        inputOculto.value = correo;
    }
    
    const modal = document.getElementById("modalEliminar");
    if (modal) modal.style.display = "flex";
}

function cerrarModalEliminar() {
    const modal = document.getElementById("modalEliminar");
    if (modal) modal.style.display = "none";
    
    correoSeleccionadoParaEliminar = "";
    const inputOculto = document.getElementById("correoContactoAEliminar");
    if (inputOculto) {
        inputOculto.value = "";
    }
}

// Funciones para controlar el formulario de Edición (Corregido y unificado)
function abrirModalEditar(nombre, apellido, cargo, telefono, correo, depto, sucursal, fav) {
    // Esto rellena las cajas de texto automáticamente con el contacto elegido
    document.getElementById('editNombre').value = nombre;
    document.getElementById('editApellido').value = apellido;
    document.getElementById('editTelefono').value = telefono;
    document.getElementById('editCorreo').value = correo;
    document.getElementById('editCorreoOriginal').value = correo;

    // Esto selecciona la opción correcta en los menús desplegables (Ventas, San José, etc.)
    document.getElementById('editCargo').value = cargo;
    document.getElementById('editDepartamento').value = depto;
    document.getElementById('editSucursal').value = sucursal;

    // Esto marca el cuadrito de favorito si el contacto tiene la estrella
    document.getElementById('editFavorito').checked = (fav === 'Sí');

    // Esto abre el modal de forma limpia
    document.getElementById('modalEditar').style.display = 'flex';
}
function cerrarModalEditar() {
    const modal = document.getElementById("modalEditar");
    if (modal) modal.style.display = "none";
    document.getElementById("formEditarContacto").reset();
}

function abrirConfirmarActualizar() {
    const modalConfirm = document.getElementById("modalConfirmarActualizar");
    if (modalConfirm) modalConfirm.style.display = "flex";
}

function cerrarConfirmarActualizar() {
    const modalConfirm = document.getElementById("modalConfirmarActualizar");
    if (modalConfirm) modalConfirm.style.display = "none";
}



// CAPTURA, VALIDACIÓN Y ENVÍO 

document.addEventListener("DOMContentLoaded", () => {
    const formulario = document.getElementById("formContacto");

    if (formulario) {
        formulario.addEventListener("submit", function (e) {
            e.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const apellido = document.getElementById("apellido").value.trim();
            const telefono = document.getElementById("telefono").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const departamento = document.getElementById("departamento").value;
            const cargo = document.getElementById("cargo").value;
            const sucursal = document.getElementById("sucursal").value;
            const favorito = document.getElementById("favorito").checked;

            if (nombre === "" || apellido === "" || telefono === "" || correo === "") {
                alert("🚨 Error: Todos los campos del formulario (Nombre, Apellido, Teléfono y Correo) son estrictamente obligatorios.");
                return;
            }

            const telefonoLimpio = telefono.replace(/\D/g, ""); 
            if (telefonoLimpio.length !== 8) {
                alert("🚨 Error: El número de teléfono debe contener exactamente 8 dígitos numéricos (ej: 79237823).");
                return;
            }

            const expresionCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!expresionCorreo.test(correo)) {
                alert("🚨 Error: La dirección de correo electrónico no es válida (debe incluir '@' y un dominio, ej: usuario@dominio.com).");
                return;
            }

            const formData = new FormData();
            formData.append("nombre", nombre);
            formData.append("apellido", apellido);
            formData.append("telefono", telefonoLimpio);
            formData.append("correo", correo);
            formData.append("departamento", departamento);
            formData.append("cargo", cargo);
            formData.append("sucursal", sucursal);
            if (favorito) {
                formData.append("favorito", "on");
            }

            fetch("/agregar_contacto", {
                method: "POST",
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.status === "success") {
                        const alertaGuardado = document.getElementById("alertaGuardado");

                        if (alertaGuardado) {
                            const modalForm = document.querySelector(".popup");
                            if (modalForm) modalForm.style.display = "none";

                            alertaGuardado.style.display = "flex";

                            setTimeout(() => {
                                alertaGuardado.style.display = "none";
                                cerrarPopup();
                                window.location.reload();
                            }, 1500);

                        } else {
                            alert("✨ " + data.message);
                            cerrarPopup();
                            window.location.reload();
                        }

                    } else {
                        alert("❌ Ocurrió un problema en el servidor: " + data.message);
                    }
                })
                .catch(error => {
                    console.error("Error crítico en Fetch:", error);
                    alert("❌ Fallo de red o error de comunicación con el servidor Flask.");
                });
        });
    }


    // ACCIÓN DE CONFIRMACIÓN REAL DENTRO DEL MODAL DE ELIMINAR
  
    const btnConfirmarEliminar = document.getElementById("btnConfirmarEliminar");
    if (btnConfirmarEliminar) {
        btnConfirmarEliminar.addEventListener("click", () => {
            const inputOculto = document.getElementById("correoContactoAEliminar");
            let correoLimpio = inputOculto ? inputOculto.value.trim() : "";

            if (correoLimpio === "") {
                correoLimpio = correoSeleccionadoParaEliminar.trim();
            }

            if (correoLimpio === "") {
                alert("🚨 Error: No se pudo capturar el correo electrónico del renglón seleccionado.");
                cerrarModalEliminar();
                return;
            }
            
            cerrarModalEliminar();
            
            const formData = new FormData();
            formData.append("correo", correoLimpio);

            fetch("/eliminar_contacto", {
                method: "POST",
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === "success") {
                    const alertaGuardado = document.getElementById("alertaGuardado");
                    if (alertaGuardado) {
                        alertaGuardado.style.display = "flex";
                        
                        setTimeout(() => {
                            alertaGuardado.style.display = "none";
                            window.location.reload(); 
                        }, 1500);
                    } else {
                        window.location.reload();
                    }
                } else {
                    alert("❌ Error al eliminar en el servidor: " + data.message);
                }
            })
            .catch(error => {
                console.error("Error crítico en petición Fetch:", error);
                alert("❌ Fallo de comunicación con el servidor.");
            });
        });
    }

    
    // ESCUCHADORES PARA EL MÓDULO DE EDICIÓN 
    
    const formEditarContacto = document.getElementById("formEditarContacto");
    if (formEditarContacto) {
        formEditarContacto.addEventListener("submit", function(e) {
            e.preventDefault();
            abrirConfirmarActualizar();
        });
    }

    const btnAceptarActualizar = document.getElementById("btnAceptarActualizar");
    if (btnAceptarActualizar) {
        btnAceptarActualizar.addEventListener("click", () => {
            cerrarConfirmarActualizar();

            const correoOriginal = document.getElementById("editCorreoOriginal").value;
            const nombre = document.getElementById("editNombre").value.trim();
            const apellido = document.getElementById("editApellido").value.trim();
            const cargo = document.getElementById("editCargo").value;
            const telefono = document.getElementById("editTelefono").value.trim();
            const correoNuevo = document.getElementById("editCorreo").value.trim();
            const departamento = document.getElementById("editDepartamento").value;
            const sucursal = document.getElementById("editSucursal").value;
            const favorito = document.getElementById("editFavorito").checked ? "Sí" : "No";

            if (nombre === "" || apellido === "" || telefono === "" || correoNuevo === "") {
                alert("🚨 Error: Todos los campos son obligatorios.");
                return;
            }

            const formData = new FormData();
            formData.append("correo_original", correoOriginal);
            formData.append("nombre", nombre);
            formData.append("apellido", apellido);
            formData.append("cargo", cargo);
            formData.append("telefono", telefono);
            formData.append("correo", correoNuevo);
            formData.append("departamento", departamento);
            formData.append("sucursal", sucursal);
            formData.append("favorito", favorito);

            fetch("/actualizar_contacto", {
                method: "POST",
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.status === "success") {
                    cerrarModalEditar();
                    const alertaGuardado = document.getElementById("alertaGuardado");
                    if (alertaGuardado) {
                        alertaGuardado.style.display = "flex";
                        setTimeout(() => {
                            alertaGuardado.style.display = "none";
                            window.location.reload();
                        }, 1500);
                    } else {
                        window.location.reload();
                    }
                } else {
                    alert("❌ Error al actualizar: " + data.message);
                }
            })
            .catch(error => {
                console.error("Error:", error);
                alert("❌ Fallo de comunicación con el servidor.");
            });
        });
    }
});


//ACCIONES DE FILAS (BOTONES DE CONTROL)

function ejecutarAccion(tipo, correo, nombre, apellido, cargo, telefono, departamento, sucursal, favorito) {
    if (tipo === 'eliminar') {
        abrirModalEliminar(correo);
    } else if (tipo === 'editar') {
        const infoParaCampos = {
            correoOriginal: correo,
            nombreTxt: nombre,
            apellidoTxt: apellido,
            cargoSel: cargo,
            telefonoTxt: telefono,
            correoTxt: correo,
            deptoSel: departamento,
            sucursalSel: sucursal,
            esFavorito: favorito
        };
        abrirModalEditar(infoParaCampos);
    } else if (tipo === 'ver') {
        alert(`Acción 'Ver detalles' llamada para el contacto: ${correo}.`);
    }
}


//MOTOR DE FILTRADO Y BÚSQUEDA EN TIEMPO REAL

function filtrarContactos() {
    const textoBuscar = document.getElementById("inputBuscar").value.toLowerCase();
    const deptoFiltro = document.getElementById("filtroDepartamento").value;
    const sucursalFiltro = document.getElementById("filtroSucursal").value;

    const filas = document.querySelectorAll("#tablaContactos tr");
    let contadorVisibles = 0;

    filas.forEach(fila => {
        if (fila.id === "filaVacia") return;

        const textoFila = fila.innerText.toLowerCase();

        const celdaDepto = fila.cells[5] ? fila.cells[5].innerText : "";
        const celdaSucursal = fila.cells[6] ? fila.cells[6].innerText : "";

        const coincideBusqueda = textoFila.includes(textoBuscar);
        const coincideDepto = (deptoFiltro === "Todos" || celdaDepto === deptoFiltro);
        const coincideSucursal = (sucursalFiltro === "Todos" || celdaSucursal === sucursalFiltro);

        if (coincideBusqueda && coincideDepto && coincideSucursal) {
            fila.style.display = "";
            contadorVisibles++;
        } else {
            fila.style.display = "none";
        }
    });

    const contadorTotalDOM = document.getElementById("contadorTotal");
    if (contadorTotalDOM) {
        contadorTotalDOM.textContent = contadorVisibles;
    }

    const textoPaginacionDOM = document.getElementById("textoPaginacion");
    if (textoPaginacionDOM) {
        textoPaginacionDOM.textContent = `Mostrando 1 a ${contadorVisibles} de ${contadorVisibles} Contactos`;
    }
}



// Capturador de órdenes automáticas desde la pantalla de detalle completo

// Capturador de órdenes automáticas desde la pantalla de detalle completo (CORREGIDO)
document.addEventListener("DOMContentLoaded", function () {
    const urlParams = new URLSearchParams(window.location.search);
    const correoEditar = urlParams.get('editar');
    const correoEliminar = urlParams.get('eliminar');

    let accionEjecutada = false;

    // Si venimos con la orden de EDITAR
    if (correoEditar) {
        const filas = document.querySelectorAll("#tablaContactos tr");
        let contactoEncontrado = null;

        filas.forEach(fila => {
            if (fila.innerHTML.includes(correoEditar)) {
                contactoEncontrado = fila;
            }
        });

        if (contactoEncontrado) {
            const iconoEditar = contactoEncontrado.querySelector("img[alt='Editar']");
            if (iconoEditar) {
                iconoEditar.click();
                accionEjecutada = true;
            }
        }
    }

    // Si venimos con la orden de ELIMINAR
    if (correoEliminar) {
        const filas = document.querySelectorAll("#tablaContactos tr");
        let contactoEncontrado = null;

        filas.forEach(fila => {
            if (fila.innerHTML.includes(correoEliminar)) {
                contactoEncontrado = fila;
            }
        });

        if (contactoEncontrado) {
            const iconoEliminar = contactoEncontrado.querySelector("img[alt='Eliminar']");
            if (iconoEliminar) {
                iconoEliminar.click();
                accionEjecutada = true;
            }
        }
    }

    // LIMPIEZA DE URL: Borra los residuos de la URL para que no se repita al recargar
    if (accionEjecutada || correoEditar || correoEliminar) {
        const nuevaUrl = window.location.pathname;
        window.history.replaceState({}, document.title, nuevaUrl);
    }
});

// Función para abrir y cerrar el menú desplegable
function toggleMenu(event) {
    event.stopPropagation(); // Evita que el evento cierre el menú inmediatamente
    const menu = document.getElementById("dropdownMenu");
    menu.classList.toggle("show");
}

// Cerrar el menú automáticamente si se hace clic fuera de él
window.addEventListener("click", function (event) {
    const menu = document.getElementById("dropdownMenu");
    if (menu && menu.classList.contains("show")) {
        // Si el clic no fue dentro del contenedor del menú, se oculta
        if (!event.target.closest('.menu-container')) {
            menu.classList.remove("show");
        }
    }
});