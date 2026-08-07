import "./Button.scss";
import type { ButtonHTMLAttributes } from "react";

// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 1 — este componente ya está resuelto como referencia de props +
// valores por defecto. Úsalo como ejemplo antes de escribir el tuyo propio
// (TarjetaPerfil) en el Ejercicio 1.
//
// MÓDULO 6 — TODO: una vez que tengas MUI instalado, comparalo con
// <Button variant="contained" color="primary"> y decidí cuál usar en el
// resto del mini-proyecto (no hace falta usar los dos a la vez).
// ─────────────────────────────────────────────────────────────────────────

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variant?: "primary" | "secondary";
}

function Button({ variant = "primary", children, ...props }: ButtonProps) {
	return (
		<button className={`btn btn--${variant}`} {...props}>
			{children}
		</button>
	);
}

export default Button;
