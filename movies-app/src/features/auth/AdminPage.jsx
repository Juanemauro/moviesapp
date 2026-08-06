// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 4 — TODO
// Esta es la pantalla que solo debería verse con sesión iniciada.
// La protección real va en el loader de la ruta (ver routes.jsx), no acá.
// ─────────────────────────────────────────────────────────────────────────

function AdminPage() {
  return (
    <div>
      <h2>Panel de administración</h2>
      <p>Si ves esto, es porque el loader te dejó pasar.</p>
    </div>
  );
}

export default AdminPage;
