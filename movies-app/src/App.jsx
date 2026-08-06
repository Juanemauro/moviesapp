import TareasPage from "./features/tareas/TareasPage.jsx";

// ─────────────────────────────────────────────────────────────────────────
// Este archivo arranca lo más simple posible: solo renderiza TareasPage.
// A medida que avances por los módulos del curso, vas a ir envolviendo
// <App /> con más providers. Dejamos los imports comentados como guía,
// en el orden en que probablemente los vayas a necesitar:
//
// Módulo 2 (Hooks) -> ThemeProvider propio (Context)
//   import { ThemeProvider } from "./shared/ThemeContext.jsx";
//
// Módulo 3 (Estado global) -> no hace falta un Provider si usás Zustand,
//   los stores se importan directo donde los necesites.
//
// Módulo 4 (Routing) -> reemplazá el render directo de TareasPage
//   por <RouterProvider router={router} /> usando ./routes.jsx
//
// Módulo 5 (Asincronismo) -> QueryClientProvider de TanStack Query
//   import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
//
// Módulo 6 (Estilos) -> ThemeProvider de MUI (createTheme)
//   import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
// ─────────────────────────────────────────────────────────────────────────

function App() {
  return (
    <div className="app-shell">
      <h1>Gestor de Tareas</h1>
      <p>Mini-proyecto integrador — curso de React para devs Angular.</p>
      <TareasPage />
    </div>
  );
}

export default App;
