// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 3 — TODO
// Instalá zustand (ya está en package.json) y descomentá/completá:
//
// import { create } from "zustand";
//
// export const useTareasStore = create((set) => ({
//   tareas: [],
//   agregar: (texto) =>
//     set((s) => ({
//       tareas: [...s.tareas, { id: crypto.randomUUID(), texto, hecha: false }],
//     })),
//   toggle: (id) =>
//     set((s) => ({
//       tareas: s.tareas.map((t) =>
//         t.id === id ? { ...t, hecha: !t.hecha } : t
//       ),
//     })),
//   filtro: "todas", // "todas" | "pendientes" | "completadas"
//   setFiltro: (filtro) => set({ filtro }),
// }));
//
// Usalo en TareasPage.jsx con selectors:
//   const tareas = useTareasStore((s) => s.tareas);
//   const toggle = useTareasStore((s) => s.toggle);
// ─────────────────────────────────────────────────────────────────────────

export {};
