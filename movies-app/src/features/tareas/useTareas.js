// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 5 — TODO
// Reemplazá el store local por datos "del servidor" usando TanStack Query.
// Podés simular un backend con una función que devuelve una Promise:
//
// function fetchTareas() {
//   return new Promise((resolve) =>
//     setTimeout(() => resolve(JSON.parse(localStorage.getItem("tareas") || "[]")), 300)
//   );
// }
//
// import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
//
// export function useTareas() {
//   return useQuery({ queryKey: ["tareas"], queryFn: fetchTareas });
// }
//
// export function useCrearTarea() {
//   const queryClient = useQueryClient();
//   return useMutation({
//     mutationFn: (nuevaTarea) => guardarTarea(nuevaTarea),
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tareas"] }),
//   });
// }
// ─────────────────────────────────────────────────────────────────────────

export {};
