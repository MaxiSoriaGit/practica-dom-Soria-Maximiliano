# Práctica DOM — Galería de Superhéroes

Proyecto desarrollado como práctica de **Manipulación del DOM con JavaScript** para el Instituto Politécnico Formosa.

## Estructura del proyecto

```
practica-dom-[apellido-nombre]/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

## Funcionalidades implementadas

| #   | Funcionalidad                                       | Estado |
| --- | --------------------------------------------------- | ------ |
| 1   | Renderizado dinámico de cards al presionar el botón | ✅     |
| 2   | Ver descripción de cada personaje                   | ✅     |
| 3   | Formulario para agregar personaje                   | ✅     |
| 4   | Eliminar personaje (actualiza arreglo y DOM)        | ✅     |
| 5   | Filtro / buscador por nombre en tiempo real         | ✅     |

## Requisitos técnicos cubiertos

### HTML y Bootstrap

- Estructura semántica (`header`, `main`, `section`, `footer`) sin clases de Bootstrap en el HTML
- Bootstrap inyectado dinámicamente desde `app.js` con `document.createElement`
- Diseño responsivo con CSS Grid propio

### CSS

- Estilos propios en `style.css` sin depender de Bootstrap
- Efectos hover en las cards (elevación y borde azul)
- Variables de color y diseño consistente

### JavaScript

- Bootstrap inyectado desde JS al inicio del script
- El arreglo `personajes` es la **única fuente de verdad** (no se modifica)
- `listaPersonajes` es la copia mutable sobre la que se trabaja
- Todo el contenido dinámico generado desde JS (sin cards en el HTML)
- `addEventListener` para todos los eventos
- Template literals para construir HTML dinámico
- **Desestructuración** en `renderizarPersonajes`: `const { id, nombre, imagen } = personaje`
- Delegación de eventos en el contenedor de cards

## Flujo de Git

```bash
# Rama main — base del proyecto
git init
git add .
git commit -m "feat: estructura HTML semántica sin Bootstrap"
git commit -m "style: estilos propios CSS y efectos hover"

# Rama feature/catalogo — renderizado y filtro
git checkout -b feature/catalogo
git commit -m "feat: renderizado dinámico de cards desde el arreglo"
git commit -m "feat: buscador y filtro por nombre en tiempo real"
git checkout main
git merge feature/catalogo

# Rama feature/formulario — alta y eliminación
git checkout -b feature/formulario
git commit -m "feat: formulario para agregar nuevo personaje"
git commit -m "feat: eliminar personaje con delegación de eventos"
git commit -m "feat: botón ver más con descripción del personaje"
git checkout main
git merge feature/formulario
```

> Total: 9 commits entre todas las ramas (mínimo requerido: 8)

## Tecnologías

- HTML5 semántico
- CSS3 propio (grid, variables, hover, transiciones)
- Bootstrap 5.3 inyectado desde JavaScript
- JavaScript ES6+ (arrow functions, destructuring, template literals, spread, filter, find)
