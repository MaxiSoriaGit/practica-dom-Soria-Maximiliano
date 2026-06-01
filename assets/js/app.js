// ============================================================
// BOOTSTRAP — se inyecta desde JS para no usar clases en el HTML
// ============================================================
const bootstrapLink = document.createElement('link');
bootstrapLink.rel = 'stylesheet';
bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css';
document.head.appendChild(bootstrapLink);

// ============================================================
// DATOS INICIALES
// Este arreglo es la fuente de verdad y NO se modifica nunca.
// Todos los cambios se hacen sobre la copia "listaPersonajes".
// ============================================================
const personajes = [
    { id: 1, nombre: "A-Bomb",      imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/1-a-bomb.jpg",      descripcion: "A-Bomb, cuyo nombre real es Richard Milhouse Jones, es un personaje de Marvel Comics. Es el mejor amigo de Bruce Banner (Hulk). Tras ser expuesto a la radiación gamma, adquirió una armadura natural similar a la de Abomination, volviéndose una criatura de gran poder y resistencia." },
    { id: 2, nombre: "Abe Sapien",  imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/2-abe-sapien.jpg",  descripcion: "Abe Sapien es un personaje de Dark Horse Comics perteneciente al universo de Hellboy. Es un ser ictianoide con habilidades telepáticas y anfibias. Trabaja para la BPRD (Bureau for Paranormal Research and Defense) y es uno de los aliados más cercanos de Hellboy." },
    { id: 3, nombre: "Abin Sur",    imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/3-abin-sur.jpg",    descripcion: "Abin Sur fue un miembro del Cuerpo de Linternas Verdes en los cómics de DC Comics. Es conocido principalmente por ser el alienígena que eligió a Hal Jordan como su sucesor al morir en la Tierra, entregándole su anillo de poder antes de fallecer a causa de sus heridas." },
    { id: 4, nombre: "Abomination", imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/4-abomination.jpg", descripcion: "Abomination, cuyo nombre real es Emil Blonsky, es uno de los principales villanos de Hulk en Marvel Comics. Obtuvo sus poderes al exponerse intencionalmente a una mayor dosis de radiación gamma que la recibida por Bruce Banner, lo que lo convirtió en una criatura más fuerte que el propio Hulk en su estado normal." },
    { id: 5, nombre: "Abraxas",     imagen: "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/5-abraxas.jpg",     descripcion: "Abraxas es un poderoso villano cósmico del universo Marvel. Representa la destrucción universal y es considerado el opuesto de Eternity. Fue liberado tras la muerte de Galactus en una realidad alternativa, desatando una amenaza de proporciones multiversales que requirió la intervención de los Cuatro Fantásticos." },
];

// ============================================================
// ESTADO DE LA APLICACIÓN
// Usamos spread [...personajes] para crear una copia del arreglo
// original. Así si modificamos listaPersonajes, el arreglo
// original "personajes" nunca se ve afectado.
// nextId asegura que cada personaje nuevo tenga un ID único.
// ============================================================
let listaPersonajes = [...personajes];
let nextId = personajes.length + 1;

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

