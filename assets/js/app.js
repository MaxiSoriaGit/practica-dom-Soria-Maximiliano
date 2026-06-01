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
