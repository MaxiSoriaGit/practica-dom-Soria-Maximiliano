// ============================================================
// REFERENCIAS AL DOM
// Guardamos cada elemento en una variable para no tener que
// buscarlo en el DOM cada vez que lo necesitamos.
// ============================================================
const rowContainer  = document.getElementById('row-container');
const inputBuscar   = document.getElementById('input-buscar');
const btnBuscar     = document.getElementById('btn-buscar');
const btnLimpiar    = document.getElementById('btn-limpiar');
const btnCargar     = document.getElementById('btn-cargar');
const inputNombre   = document.getElementById('input-nombre');
const inputImagen   = document.getElementById('input-imagen');
const btnAgregar    = document.getElementById('btn-agregar');
const alertaForm    = document.getElementById('alerta-form');
const sinResultados = document.getElementById('sin-resultados');
const contador      = document.getElementById('contador');

// ============================================================
// FUNCIÓN DE RENDERIZADO
// Recibe un arreglo y genera las cards en el DOM.
// Siempre limpia el contenedor antes de volver a renderizar
// para evitar que se dupliquen las cards.
// Usa desestructuración: const { id, nombre, imagen } = personaje
// en lugar de personaje.id, personaje.nombre, personaje.imagen.
// ============================================================
const renderizarPersonajes = (arreglo) => {

    // Limpiamos el contenedor antes de cargar para evitar duplicados
    rowContainer.innerHTML = "";

    // Si no hay resultados, mostramos el mensaje y cortamos la función
    if (arreglo.length === 0) {
        sinResultados.classList.remove('oculto');
        contador.textContent = "";
        return;
    }

    // Si hay resultados, ocultamos el mensaje y mostramos el contador
    sinResultados.classList.add('oculto');
    contador.textContent = `Mostrando ${arreglo.length} personaje${arreglo.length !== 1 ? 's' : ''}.`;

    arreglo.forEach(personaje => {

        // Desestructuración: extraemos las propiedades del objeto
        // en variables separadas para usar más fácil en el template
        const { id, nombre, imagen } = personaje;

        // Template literal: construimos el HTML de cada card
        // como un string y lo insertamos en el contenedor.
        // data-id guarda el ID del personaje en el elemento HTML
        // para poder identificarlo cuando el usuario haga click.
        rowContainer.innerHTML += `
            <div class="card-col card-personaje" data-id="${id}">
                <img src="${imagen}" alt="${nombre}" onerror="this.src='https://via.placeholder.com/200x200?text=Sin+imagen'">
                <div class="card-body">
                    <h5>${nombre}</h5>
                    <button class="btn-ver-mas">Ver más</button>
                    <button class="btn-eliminar">Eliminar</button>
                </div>
            </div>
        `;
    });
};

// ============================================================
// EVENTO — BOTÓN VER TODOS
// Al hacer click carga todos los personajes de listaPersonajes.
// ============================================================
btnCargar.addEventListener('click', () => {
    renderizarPersonajes(listaPersonajes);
});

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

// feature/formulario: formulario de alta y eliminacion implementados