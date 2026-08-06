import styles from "./Boton.module.css";

// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 1 — este componente ya está resuelto como referencia de props +
// valores por defecto. Úsalo como ejemplo antes de escribir el tuyo propio
// (TarjetaPerfil) en el Ejercicio 1.
//
// MÓDULO 6 — TODO: una vez que tengas MUI instalado, comparalo con
// <Button variant="contained" color="primary"> y decidí cuál usar en el
// resto del mini-proyecto (no hace falta usar los dos a la vez).
// ─────────────────────────────────────────────────────────────────────────

function Boton({ variante = "primario", children, ...props }) {
  return (
    <button className={`${styles.boton} ${styles[variante] ?? ""}`} {...props}>
      {children}
    </button>
  );
}

export default Boton;
