import "./Boton.scss";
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

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	variante?: "primario" | "secundario";
}

function Boton({ variante = "primario", children, ...props }: BotonProps) {
	return (
		<button className={`boton ${variante}`} {...props}>
			{children}
		</button>
	);
}

export default Boton;

// https://instagram.fmdq7-1.fna.fbcdn.net/v/t51.82787-15/670635075_18323115877267571_2645562477436453693_n.webp?_nc_cat=101&ig_cache_key=Mzg3NDg2NzUxMDc1MTY4MDg1MQ%3D%3D.3-ccb7-5&ccb=7-5&_nc_sid=58cdad&efg=eyJ2ZW5jb2RlX3RhZyI6IkZFRUQueHBpZHMuMTQ0MC5zZHIucmVndWxhcl9waG90by5DMyJ9&_nc_ohc=RnowoTCJ-vwQ7kNvwFgUZiH&_nc_oc=Adq6R1sPYl1oAk7ciZakBNyJ600GtA2dxTLW4qTQ71AhReLt_7jttYA3AvvHneW9axU&_nc_ad=z-m&_nc_cid=0&_nc_zt=23&_nc_ht=instagram.fmdq7-1.fna&_nc_gid=Eit5C_miZymVNb4SJ0-dSw&_nc_ss=7a22e&oh=00_AQH2ovZ_FeIOyXrZBt6RNd_VIu5MMJtVqkV1kTaPcVq1wQ&oe=6A7AFA6E
