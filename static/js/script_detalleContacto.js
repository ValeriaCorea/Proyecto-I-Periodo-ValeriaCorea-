/**
 * Redirige a la agenda indicando que se debe abrir el popup de confirmación de eliminación
 * @param {string} correo - Correo del contacto a eliminar
 */
function invocarEliminar(correo) {
    // Redirige a la agenda y le avisa que prepare el modal de eliminación para este correo
    window.location.href = '/agenda?eliminar=' + encodeURIComponent(correo);
}

/**
 * Redirige a la agenda indicando que se debe abrir el popup de edición con los datos cargados
 * @param {string} correo - Correo del contacto a editar
 */
function invocarEditar(correo) {
    // Redirige a la agenda y le avisa que prepare el modal de edición para este correo
    window.location.href = '/agenda?editar=' + encodeURIComponent(correo);
}