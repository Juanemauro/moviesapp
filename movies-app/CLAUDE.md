# Convenciones del proyecto — movies-app

Stack: React 19 · TypeScript 7 (strict) · Vite 6 · SASS · Vitest · Zustand · TanStack Query · React Router v7 · MUI v9 · react-i18next

---

## Estructura de carpetas

```
src/
  features/          # lógica y páginas agrupadas por dominio
    auth/
    tasks/
    search/
  i18n/              # traducciones agrupadas por componente
    config.ts        # inicialización de i18next
    App/
      en-US.json
      es-AR.json
    Card/
      en-US.json
      es-AR.json
    [NombreComponente]/
      en-US.json
      es-AR.json
  mock-data/         # datos estáticos tipados
  shared/
    components/      # componentes con algo de contexto de dominio (Card)
      ui/            # primitivos atómicos y genéricos reutilizables (Modal, Button)
    hooks/           # custom hooks compartidos
    types/           # interfaces y tipos compartidos
    utils/           # funciones puras y genéricas
  styles/            # estilos globales (global.scss)
  App.tsx / App.scss
  main.tsx
  routes.tsx
```

Regla: un componente nuevo que no depende de ningún dominio va en `shared/components/ui/`.
Si tiene contexto de dominio (movies, tareas, auth), va en `features/<dominio>/` o en `shared/components/`.

---

## Idioma del código

Todo identificador debe estar en **inglés**: variables, funciones, parámetros, interfaces, tipos, clases CSS, nombres de archivos y carpetas, nombres de componentes y hooks.

**Excepción**: los comentarios pueden estar en español.  
**No es identificador**: el texto visible en la UI (labels, placeholders, mensajes al usuario) puede estar en el idioma que corresponda al producto.

```tsx
// bien
const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
function searchMovies(query: string) { ... }

// mal — spanglish
const [peliculasFiltradas, setPeliculasFiltradas] = useState<Movie[]>([]);
function buscarPeliculas(query: string) { ... }
```

---

## Archivos y componentes

| Artefacto | Convención | Ejemplo |
|---|---|---|
| Componente React | PascalCase | `Card.tsx`, `Modal.tsx` |
| Hook personalizado | camelCase con prefijo `use` | `useTareas.ts` |
| Contexto | PascalCase + sufijo `Context` | `ThemeContext.tsx` |
| Datos mock | PascalCase con prefijo `Mock` | `MockMovies.ts` |
| Tipos / interfaces | PascalCase | `Movie.ts` |
| Estilos de componente | mismo nombre que el componente | `Card.scss`, `Modal.scss` |
| Tests | co-ubicados con sufijo `.test` | `TareasPage.test.tsx` |

---

## TypeScript

- Siempre `strict: true`. No desactivar reglas del compilador.
- Usar `interface` para props, no `type`.
- Nombrar la interfaz de props como `[NombreComponente]Props`.
- Usar `import type` para imports que son solo tipos.
- Extender tipos nativos de HTML cuando corresponda: `extends ButtonHTMLAttributes<HTMLButtonElement>`.
- Preferir inferencia de tipos sobre anotaciones explícitas cuando el tipo es obvio.

```tsx
// bien
interface ModalProps {
  title: string;
  onClose: () => void;
  children?: ReactNode;
}

// mal
type ModalProps = { ... }
```

---

## Componentes React

- Siempre `function` declaration, nunca arrow function para el componente raíz.
- Un componente por archivo.
- `export default` al final del archivo.
- Props desestructuradas en la firma de la función.

```tsx
function Card({ element }: CardProps) { ... }
export default Card;
```

---

## Naming de variables y funciones

| Caso | Convención | Ejemplo |
|---|---|---|
| Variables de estado | camelCase descriptivo | `viewed`, `modalOpen`, `resetKey` |
| Setters de estado | `set` + nombre del estado | `setViewed`, `setModalOpen` |
| Handlers de eventos | prefijo `handle` | `handleCardClick`, `handleConfirm`, `handleClose` |
| Constantes de módulo | SCREAMING_SNAKE_CASE | `TAREAS_INICIALES` |
| Props de callback | prefijo `on` | `onConfirm`, `onClose` |

---

## Hooks

### Reglas fundamentales (Rules of Hooks)

- **Nunca llamar un hook dentro de `if`, `for`, o funciones anidadas.** El hook se llama siempre; la condición va en el cuerpo del hook (ej. adentro del callback de `useEffect`), nunca envolviendo la llamada al hook en sí.
- **Nunca llamar un hook desde una función común de JS.** Solo desde el cuerpo de un componente React o desde otro custom hook (prefijo `use`), y siempre de forma síncrona durante el render — nunca dentro de un event handler, `setTimeout` o `.then()`.
- **El orden de las llamadas a hooks debe ser idéntico en cada render.** React identifica cada hook por su posición de llamada, no por nombre de variable; un cambio de orden entre renders corrompe el estado interno del componente.
- Estas tres reglas las verifica `eslint-plugin-react-hooks` (`npm run lint`) automáticamente. Ninguna violación se silencia con `eslint-disable`: se corrige la estructura del componente.

- `useState` con inicializador lazy `() => ...` cuando se lee de localStorage u otra fuente costosa.
- `useEffect` siempre con array de dependencias explícito. Nunca omitirlo.
- `useEffect` se usa para sincronizar estado con sistemas externos (localStorage, APIs, DOM). No para lógica de evento.
- Custom hooks siempre en archivos `.ts` separados, prefijo `use`.

```tsx
// inicializador lazy
const [viewed, setViewed] = useState(() => {
  const saved = localStorage.getItem(`viewed-${element.title}`);
  return saved !== null ? JSON.parse(saved) : element.viewed;
});

// useEffect con deps explícitas
useEffect(() => {
  localStorage.setItem(`viewed-${element.title}`, JSON.stringify(viewed));
}, [viewed, element.title]);
```

---

## Orden de imports

1. React (`react`, `react-dom`)
2. Librerías externas
3. Componentes locales
4. Estilos del componente (`.scss`)
5. Tipos (`import type`)
6. Datos / constantes

```tsx
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Modal from "./ui/Modal";
import "./Card.scss";
import type { Movie } from "../types/Movie";
```

---

## SCSS

- **Sin estilos inline**: nunca usar `style={{ }}` en JSX. Toda regla visual va en la hoja de estilos del componente. Excepción: librerías de componentes externas (MUI, Chakra, Tailwind) que proveen su propio sistema de estilos.
- **Naming**: kebab-case en todas las clases. Sin camelCase ni PascalCase.
- **Metodología**: BEM — `bloque__elemento--modificador`.
- **Nesting**: usar `&__elemento` y `&--modificador` dentro del bloque raíz.
- **Scope**: un archivo `.scss` por componente, co-ubicado. Sin CSS Modules.
- **Sin valores mágicos repetidos**: si un color o medida se repite más de dos veces, candidato a variable SASS.

```scss
// bien
.card { ... }
.card--viewed { ... }
.card .image-wrapper { ... }   // o con nesting:

.modal {
  &__close { ... }
  &__title { ... }
  &__btn--confirm { ... }
}

// mal
.imageWrapper { ... }
.CardTitle { ... }
```

### Paleta de colores actual (sin variables SASS todavía)

| Token (informal) | Valor |
|---|---|
| Texto primario | `#111827` |
| Texto medio | `#374151` |
| Texto secundario | `#6b7280` |
| Fondo claro | `#f3f4f6` |
| Borde / separador | `#e5e7eb` |
| Blanco | `#ffffff` |

### Radios y tipografía

- `border-radius`: `8px` para botones, `12px` para cards y modales.
- `font-family`: `system-ui, sans-serif` en todos los componentes.

---

## Custom hooks

Carpeta: `src/shared/hooks/`. Un archivo por hook, nombrado igual que la función (`useDebounce.ts`).

| Hook | Qué encapsula |
|---|---|
| `useLocalStorage<T>` | `useState` con lazy init desde storage + `useEffect` de sincronización. Retorna `[value, setValue]` igual que `useState`. |
| `useModal` | `useState(false)` + handlers `open` / `close`. Retorna `{ isOpen, open, close }`. |
| `useDebounce<T>` | Retrasa la propagación de un valor hasta que deja de cambiar durante `delay` ms. Retorna el valor debounced. |
| `useUser` | Acceso tipado al `UserContext`. Lanza error si se usa fuera del provider. Vive en `UserContext.tsx`. |
| `useTheme` | Acceso tipado al `ThemeContext`. Retorna `{ tema, toggleTema }`. Lanza error si se usa fuera del provider. Vive en `ThemeContext.tsx`. |

Reglas:
- Todo custom hook empieza con `use` (requerido por las reglas de hooks de React).
- Si un hook requiere un tipo de retorno con múltiples campos, definir una interface `Use[Nombre]Return`.
- Los hooks de `shared/hooks/` no importan componentes ni features — solo otros hooks, utils o tipos.
- **Todo custom hook debe tener un comentario de máximo dos líneas inmediatamente antes de su firma**, explicando qué encapsula y cualquier comportamiento no obvio (qué retorna, qué garantiza, por qué existe).

---

## Utils

Carpeta: `src/shared/utils/`. Un archivo por dominio de utilidad. Solo funciones puras y genéricas — sin imports de componentes, sin lógica de dominio.

| Archivo | Responsabilidad |
|---|---|
| `storage.ts` | Leer/escribir/borrar en `localStorage` con tipado genérico |
| `string.ts` | Transformaciones de texto: `includesCaseInsensitive`, `capitalize`, `truncate`, `slugify` |
| `array.ts` | Operaciones sobre arrays: `filterByText`, `toggleItem`, `removeWhere`, `updateWhere` |
| `async.ts` | Helpers de timing: `delay`, `delayedValue` |

Reglas:
- Las utils de `array.ts` pueden importar de `string.ts`. No al revés. No hay otras dependencias cruzadas entre utils.
- Toda lógica que se repita dos veces o más entre componentes es candidata a util.
- Preferir generics (`<T>`) sobre tipos concretos para maximizar reutilización.

---

## Context

- Definir contexto en `shared/[NombreContext].tsx`: `createContext`, provider (`[Nombre]Provider`) y hook (`use[Nombre]`) en el mismo archivo.
- El hook lanza un error si se usa fuera del provider, nunca retorna `null` silenciosamente.
- Los providers se montan en `main.tsx`, no dentro de componentes de página o feature.
- Tipado explícito de la interface del valor del contexto (`[Nombre]ContextValue`).

```tsx
// patrón estándar
const UserContext = createContext<UserContextValue | null>(null);

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser debe usarse dentro de UserProvider");
  return ctx;
}
```

---

## Patrones establecidos

### Modal genérico con portal

El componente `Modal` (`shared/components/ui/Modal.tsx`) recibe título, textos de botones y callbacks por props. El contenido adicional del cuerpo va en `children`. El portal se monta en `document.body` desde dentro del componente.

```tsx
<Modal
  title="¿Confirmar acción?"
  confirmLabel="Confirmar"
  cancelLabel="Cancelar"
  onConfirm={handleConfirm}
  onClose={handleClose}
>
  Texto descriptivo opcional
</Modal>
```

### Persistencia en localStorage

Clave de formato `[entidad]-[identificador]` (ej: `viewed-Inception`).
Siempre inicializar el estado con lazy initializer que lee de localStorage, y sincronizar con `useEffect`.

### Forzar remontado para resetear estado

Cuando un componente tiene estado interno que debe resetearse desde un ancestro, el ancestro incrementa una clave numérica que se incluye en el `key` del componente.

```tsx
<Card key={movie.title + resetKey} element={movie} />
```

### Estado de gestión por capa

| Tipo de estado | Herramienta |
|---|---|
| Local al componente | `useState` |
| Global de cliente | Zustand |
| Estado del servidor | TanStack Query |
| UI context (tema, etc.) | React Context |

---

## Indentación y formato

- **Indentación**: tabs (no espacios).
- **Comillas**: dobles en JSX (`className="..."`), template literals cuando hay interpolación.
- **Formatter**: Prettier (`npm run format`).
- **Linter**: ESLint con `eslint-plugin-react-hooks` (`npm run lint`).
- **Typecheck**: `npm run typecheck` (tsc sin emit).

---

## Tests

- Framework: Vitest con jsdom.
- Librería: `@testing-library/react` + `@testing-library/user-event`.
- Archivo co-ubicado con el componente: `ComponenteName.test.tsx`.
- Correr con: `npm run test`.

---

## Internacionalización (i18n)

Librería: `react-i18next` + `i18next`.
Idiomas soportados: `es-AR` (default) y `en-US`.
Configuración: `src/i18n/config.ts` — importado una sola vez en `main.tsx`.

### Estructura de archivos

Un directorio por componente dentro de `src/i18n/`, con un JSON por idioma:

```
src/i18n/
  config.ts
  App/
    en-US.json
    es-AR.json
  Card/
    en-US.json
    es-AR.json
```

Cada directorio corresponde al **namespace** del componente (nombre en PascalCase).

### Uso en componentes

```tsx
import { useTranslation } from "react-i18next";

function Card() {
  const { t } = useTranslation("Card");
  return <button>{t("modal.confirmLabel")}</button>;
}
```

Para cambiar de idioma (ej: botón de toggle):

```tsx
const { t, i18n } = useTranslation("App");
i18n.changeLanguage("en-US");
```

### Convenciones de claves

- SCREAMING_SNAKE_CASE: mayúsculas, palabras separadas por guiones bajos.
- Planas (sin nesting): el contexto se expresa con prefijo en la misma clave (`MODAL_TITLE`, `USERNAME_PROMPT`).
- Nunca hardcodear texto de UI visible en JSX — siempre a través de `t()`.
- Texto que es contenido/dato (ej: tareas de ejercicios) no necesita traducción.

```json
// bien
{ "MODAL_TITLE": "...", "MODAL_CONFIRM_LABEL": "...", "USERNAME_PROMPT": "..." }

// mal
{ "modalTitle": "...", "modal": { "title": "..." } }
```

---

## Responsividad

### Breakpoints

| Token | Valor | Usos principales |
|---|---|---|
| Mobile | `640px` | Navbar compacto, grid 2 columnas, búsqueda debajo del navbar |
| Tablet | `768px` | Ajustes intermedios opcionales |

### Enfoque: desktop-first

Los estilos base corresponden a desktop. Las reglas para pantallas pequeñas usan `@media (max-width: 640px)`. Si el valor del breakpoint se repite más de dos veces, extraerlo a una variable SASS.

### Navbar responsive

- **Desktop** (`> 640px`): Navbar completo — búsqueda, selector de idioma, toggle de tema, botón limpiar, badge de usuario.
- **Mobile** (`≤ 640px`): Navbar compacto — título de la app (izquierda), toggle de tema + badge de usuario (derecha). El `lang-select` y `clear-btn` se ocultan. La búsqueda se mueve al área de contenido inmediatamente debajo del navbar (componente `.mobile-search` en `App.tsx`).

Un componente que está en el Navbar en desktop y debe ser funcional en mobile **se mueve al área de contenido**, no se oculta sin alternativa.

### Grid responsive

```scss
.movie-grid {
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    column-gap: 16px;
    row-gap: 24px;
    justify-items: stretch;
  }
}
```

### Reglas SCSS para responsive

- Declarar `@media` al nivel del selector raíz o como bloque separado al final del archivo — nunca dentro de bloques BEM anidados con `&` que ya estén a más de un nivel de profundidad, para evitar errores de SASS.
- `box-sizing: border-box` ya está aplicado globalmente en `global.scss`; los inputs con `width: 100%` lo respetan automáticamente.
- Las cards eliminan `max-width` en mobile para adaptarse al grid de 2 columnas (`max-width: 100%`).
- Nunca usar `style={{ }}` para responsividad — siempre SCSS.
