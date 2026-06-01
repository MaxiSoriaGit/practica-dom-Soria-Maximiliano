// ============================================================
// FUNCIÓN FILTRAR PERSONAJES:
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

<<<<<<< HEAD
// ============================================================
// EVENTO — AGREGAR PERSONAJE
// Toma los valores del formulario, valida que no estén vacíos,
// crea un nuevo objeto y lo agrega al arreglo listaPersonajes.
// Luego re-renderiza la lista completa para mostrar el cambio.
// ============================================================
btnAgregar.addEventListener('click', () => {
    const nombre = inputNombre.value.trim();
    const imagen = inputImagen.value.trim();

    // Validamos que ambos campos tengan contenido antes de continuar
    if (!nombre || !imagen) {
        alertaForm.textContent = '⚠️ Completá ambos campos.';
        return;
    }

    // Validamos que la URL de imagen sea válida
    if (!imagen.startsWith('http')) {
        alertaForm.textContent = '⚠️ La URL debe comenzar con http/https.';
        return;
    }

    // Limpiamos el mensaje de error si la validación pasó
    alertaForm.textContent = '';

    // Creamos el nuevo objeto y lo agregamos al arreglo
    const nuevoPersonaje = { id: nextId++, nombre, imagen, descripcion: 'Sin descripción.' };
    listaPersonajes.push(nuevoPersonaje);

    // Limpiamos los campos del formulario
    inputNombre.value = "";
    inputImagen.value = "";

    // Re-renderizamos para que aparezca el nuevo personaje
    renderizarPersonajes(listaPersonajes);

    console.log("Personaje agregado:", nuevoPersonaje);
});

// ============================================================
// EVENTO — ELIMINAR Y VER MÁS (delegación de eventos)
// En lugar de agregar un listener a cada botón individualmente,
// usamos un solo listener en el contenedor padre.
// Cuando el usuario hace click, verificamos en qué botón
// hizo click usando classList.contains().
// closest() sube por el DOM hasta encontrar el elemento
// con la clase indicada, desde donde sacamos el data-id.
// ============================================================
rowContainer.addEventListener('click', (e) => {

    // Buscamos la card más cercana al elemento clickeado
    const card = e.target.closest('.card-personaje');

    // Si el click no fue dentro de una card, no hacemos nada
    if (!card) return;

    // Obtenemos el ID del personaje desde el atributo data-id
    const id = parseInt(card.dataset.id);

    // Lógica para ELIMINAR
    if (e.target.classList.contains('btn-eliminar')) {

        // filter devuelve un nuevo arreglo sin el personaje eliminado,
        // sin modificar el arreglo original "personajes".
        listaPersonajes = listaPersonajes.filter(p => p.id !== id);

        // Re-renderizamos para reflejar el cambio en el DOM
        renderizarPersonajes(listaPersonajes);

        console.log("Eliminado id:", id, "| Lista actual:", listaPersonajes);
    }

    // Lógica para VER MÁS
    if (e.target.classList.contains('btn-ver-mas')) {

        // find devuelve el primer objeto que cumpla la condición,
        // o undefined si no lo encuentra
        const encontrado = listaPersonajes.find(p => p.id === id);

        if (encontrado) {
            alert(`${encontrado.nombre}:\n\n${encontrado.descripcion}`);
        }
    }
});
=======
>>>>>>> feature/formulario
