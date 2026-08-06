import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import TareasPage from "./TareasPage.jsx";

// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 4 — TODO
// Completá estos tests a medida que implementás TareasPage:
//
// 1. Verificá que las tareas iniciales se muestran en pantalla.
// 2. Verificá que al hacer click en un checkbox, la tarea se marca como
//    completada (buscá el texto o el estado visual que uses).
// 3. Agregá un test para el formulario de "nueva tarea" del Ejercicio 2
//    del Módulo 4 (react-hook-form + zod).
//
// Corré los tests con: npm run test
// ─────────────────────────────────────────────────────────────────────────

describe("TareasPage", () => {
  it("muestra las tareas iniciales", () => {
    render(<TareasPage />);
    expect(screen.getByText(/Terminar Módulo 1/i)).toBeInTheDocument();
  });

  // TODO: it("marca una tarea como completada al hacer click", async () => { ... });
});
