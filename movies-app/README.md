# Mini-proyecto integrador — Gestor de Tareas

Este proyecto acompaña al curso de React para desarrolladores Angular (las 6
presentaciones .pptx). Es un esqueleto de una app de "Gestor de Tareas" con
TODOs marcados en el código, uno por módulo, para que lo vayas completando
vos mismo a medida que avanzás.

No hace falta terminar todos los módulos antes de correr el proyecto: el
esqueleto ya funciona desde el primer commit (con datos fijos) y se va
enriqueciendo módulo a módulo.

## Setup

```bash
npm install
npm run dev
```

Abrí la URL que te muestra la terminal (por defecto http://localhost:5173).

Para correr los tests (a partir del Módulo 4):

```bash
npm run test
```

## Mapa de módulos → archivos

| Módulo | Tema                                         | Dónde trabajar                                                                    |
| ------ | -------------------------------------------- | --------------------------------------------------------------------------------- |
| 1      | Fundamentos (JSX, props, estado)             | `src/features/tareas/TareasPage.jsx`, `src/shared/components/Boton.jsx`           |
| 2      | Hooks (useEffect, useContext, custom hooks)  | `src/shared/ThemeContext.jsx`                                                     |
| 3      | Estado global (Zustand)                      | `src/features/tareas/useTareasStore.js`                                           |
| 4      | Routing, formularios, testing y arquitectura | `src/routes.jsx`, `src/features/auth/`, `src/features/tareas/TareasPage.test.jsx` |
| 5      | Asincronismo (TanStack Query)                | `src/features/tareas/useTareas.js`                                                |
| 6      | Estilos y theming (CSS Modules, MUI)         | `src/shared/components/Boton.module.css`, theme de MUI en `App.jsx`               |

Cada uno de esos archivos tiene un bloque de comentarios `TODO` con los
pasos sugeridos — son una guía, no una receta rígida. Si preferís resolverlo
distinto a como está sugerido, adelante: lo importante es que termines con
algo funcionando y que entiendas el porqué de cada decisión.

## Checklist general

- [ ] **Módulo 1** — Tareas con estado local, checkbox para completar,
      contador de completadas, componente `TarjetaPerfil` propio.
- [ ] **Módulo 2** — Modo oscuro con `ThemeContext`, persistido con un
      custom hook `useLocalStorage`.
- [ ] **Módulo 3** — Estado de tareas migrado a un store de Zustand, con
      filtro todas/pendientes/completadas.
- [ ] **Módulo 4** — Ruta `/admin` protegida por loader, formulario de
      nueva tarea con `react-hook-form` + `zod`, y al menos 2 tests con
      Vitest + React Testing Library.
- [ ] **Módulo 5** — Tareas servidas por TanStack Query (podés simular el
      backend con `localStorage` + `setTimeout`), con mutación para crear
      tareas e invalidación de cache.
- [ ] **Módulo 6** — Migración de estilos a CSS Modules o MUI, con theme
      claro/oscuro conectado al `ThemeContext` del Módulo 2.

## Por qué está armado así

Cada módulo del curso termina con una nota "Siguiente paso" que apunta a
este proyecto. La idea es que no acumules 6 ejercicios sueltos y
desconectados, sino que veas cómo estas piezas (estado, hooks, estado
global, routing, forms, testing, data fetching, estilos) conviven en una
sola app real — que es, al final, el desafío real de un proyecto React en
producción.
