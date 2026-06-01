// ============================================================
// FUNCIÓN FILTRAR PERSONAJES
// Toma el texto del input, lo convierte a minúsculas y filtra
// listaPersonajes buscando coincidencias en el nombre.
// Si el campo está vacío, muestra todos los personajes.
// Usamos desestructuración en el filter: ({ nombre })
// en lugar de escribir personaje.nombre cada vez.
// ============================================================
const filtrarPersonajes = () => {
    const termino = inputBuscar.value.trim().toLowerCase();

    // Si no hay texto buscado, mostramos todos
    if (!termino) {
        renderizarPersonajes(listaPersonajes);
        return;
    }

    // Filtramos los personajes cuyo nombre incluya el término buscado
    const filtrados = listaPersonajes.filter(({ nombre }) =>
        nombre.toLowerCase().includes(termino)
    );

    renderizarPersonajes(filtrados);
};

// Evento del botón Buscar
btnBuscar.addEventListener('click', filtrarPersonajes);

// Búsqueda en tiempo real mientras el usuario escribe
inputBuscar.addEventListener('input', filtrarPersonajes);

// También permite buscar presionando la tecla Enter
inputBuscar.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') filtrarPersonajes();
});

// Evento del botón Limpiar: vacía el input y muestra todos
btnLimpiar.addEventListener('click', () => {
    inputBuscar.value = "";
    renderizarPersonajes(listaPersonajes);
});

// feature/formulario: formulario de alta y eliminacion implementados