// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 2 — TODO
// Creá un ThemeContext con { tema: "claro" | "oscuro", toggleTema }.
// Envolvé <App /> con el Provider en main.jsx o App.jsx.
//
// import { createContext, useContext, useState } from "react";
//
// const ThemeContext = createContext(null);
//
// export function ThemeProvider({ children }) {
//   const [tema, setTema] = useState("claro");
//   const toggleTema = () =>
//     setTema((t) => (t === "claro" ? "oscuro" : "claro"));
//   return (
//     <ThemeContext.Provider value={{ tema, toggleTema }}>
//       {children}
//     </ThemeContext.Provider>
//   );
// }
//
// export function useTheme() {
//   const ctx = useContext(ThemeContext);
//   if (!ctx) throw new Error("useTheme debe usarse dentro de ThemeProvider");
//   return ctx;
// }
//
// MÓDULO 6 — TODO (después)
// Conectá este "tema" con un createTheme() de MUI (palette.mode) para que
// también cambien los componentes de Material UI, no solo tus estilos propios.
// ─────────────────────────────────────────────────────────────────────────

export {};
