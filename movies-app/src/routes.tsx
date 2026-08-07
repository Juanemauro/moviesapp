// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 4 — TODO
// Este archivo no se usa todavía desde App.jsx. Cuando llegues al
// Módulo 4, seguí estos pasos:
//
// 1. import { createBrowserRouter, redirect } from "react-router-dom";
// 2. Definí un loader que redirija a "/login" si no hay sesión:
//
//    function requireAuth() {
//      const haySesion = /* leer tu store de auth */;
//      if (!haySesion) throw redirect("/login");
//      return null;
//    }
//
// 3. Armá el router:
//
//    export const router = createBrowserRouter([
//      { path: "/", element: <TareasPage /> },
//      { path: "/login", element: <LoginPage /> },
//      { path: "/admin", element: <AdminPage />, loader: requireAuth },
//    ]);
//
// 4. En App.jsx, reemplazá el render directo por:
//    <RouterProvider router={router} />
// ─────────────────────────────────────────────────────────────────────────

export {};
