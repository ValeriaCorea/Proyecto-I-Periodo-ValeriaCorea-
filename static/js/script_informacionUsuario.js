document.addEventListener("DOMContentLoaded", function () {
    const formUsuario = document.getElementById("formUsuario");
    const modalConfirmar = document.getElementById("modalConfirmarActualizar");
    const btnAceptarActualizar = document.getElementById("btnAceptarActualizar");
    const alertaGuardado = document.getElementById("alertaGuardado");

    // Elementos del formulario que queremos que se actualicen
    const txtNombre = document.getElementById("editNombre");
    const selCargo = document.getElementById("editCargo");
    const txtCorreo = document.getElementById("correo");
    const txtTelefono = document.getElementById("telefono");
    const selDepartamento = document.getElementById("departamento");
    const selSucursal = document.getElementById("sucursal");

    // CARGAR LOS DATOS GUARDADOS APENAS ENTRAS A LA PÁGINA ===
    if (localStorage.getItem("usuario_nombre")) {
        txtNombre.value = localStorage.getItem("usuario_nombre");
        selCargo.value = localStorage.getItem("usuario_cargo");
        txtCorreo.value = localStorage.getItem("usuario_correo");
        txtTelefono.value = localStorage.getItem("usuario_telefono");
        selDepartamento.value = localStorage.getItem("usuario_departamento");
        selSucursal.value = localStorage.getItem("usuario_sucursal");
    }

    // Al presionar "Actualizar" 
    if (formUsuario) {
        formUsuario.addEventListener("submit", function (event) {
            event.preventDefault(); // Detiene la recarga para mostrar tu aviso visual
            if (modalConfirmar) {
                modalConfirmar.style.display = "flex";
            }
        });
    }

    // AL DAR CLIC EN ACEPTAR, GUARDAR TODO DE VERDAD ===
    if (btnAceptarActualizar) {
        btnAceptarActualizar.addEventListener("click", function () {
            cerrarConfirmarActualizar();

            // Guardamos los nuevos datos en la memoria del navegador
            localStorage.setItem("usuario_nombre", txtNombre.value);
            localStorage.setItem("usuario_cargo", selCargo.value);
            localStorage.setItem("usuario_correo", txtCorreo.value);
            localStorage.setItem("usuario_telefono", txtTelefono.value);
            localStorage.setItem("usuario_departamento", selDepartamento.value);
            localStorage.setItem("usuario_sucursal", selSucursal.value);

            // Mostramos tu animación de "Acción Completada"
            if (alertaGuardado) {
                alertaGuardado.style.display = "flex";

                setTimeout(function () {
                    alertaGuardado.style.display = "none";
                    // Recargamos la página para asegurar que todo se vea fresco y actualizado
                    window.location.reload(); 
                }, 2000);
            }
        });
    }
});

function cerrarConfirmarActualizar() {
    const modalConfirmar = document.getElementById("modalConfirmarActualizar");
    if (modalConfirmar) {
        modalConfirmar.style.display = "none";
    }
}

// COLOCAR LA FECHA DE HOY AUTOMÁTICAMENTE
document.addEventListener("DOMContentLoaded", function () {
    const inputFecha = document.getElementById("fechaIngreso");
    
    if (inputFecha) {
        const hoy = new Date();
        const year = hoy.getFullYear();
        const month = String(hoy.getMonth() + 1).padStart(2, '0');
        const day = String(hoy.getDate()).padStart(2, '0');
        
        // El formato resultante será "2026-06-21"
        const fechaActual = `${year}-${month}-${day}`;
        
        // Asignamos la fecha de hoy al input
        inputFecha.value = fechaActual;
    }
});