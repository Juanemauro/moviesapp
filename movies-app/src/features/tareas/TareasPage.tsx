import { useState } from "react";

interface Tarea {
	id: number;
	texto: string;
	hecha: boolean;
}

// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 1 — TODO
// 1. Reemplazá el array fijo de abajo por estado con useState.
// 2. Renderizá la lista con .map(), agregando un checkbox por tarea que
//    togglee "hecha" (sin mutar el array original).
// 3. Mostrá un contador "X de Y completadas" arriba de la lista.
// 4. Extraé una <TareaItem tarea={t} onToggle={...} /> como componente
//    aparte, recibiendo props — no dejes toda la lógica en un solo archivo.
//
// MÓDULO 3 — TODO (después de terminar Módulo 1)
//   Migrá este useState a un store de Zustand (ver ./useTareasStore.js).
//
// MÓDULO 5 — TODO (después de terminar Módulo 3)
//   Reemplazá el array fijo por datos que vengan de una API simulada,
//   usando TanStack Query (ver ./useTareas.js).
// ─────────────────────────────────────────────────────────────────────────

const TAREAS_INICIALES: Tarea[] = [
	{ id: 1, texto: "Terminar Módulo 1 del curso de React", hecha: false },
	{ id: 2, texto: "Practicar props y JSX", hecha: false },
	{ id: 3, texto: "Repasar la analogía con Angular", hecha: false },
];

function TareasPage() {
	const [tareas] = useState(TAREAS_INICIALES);

	return (
		<section>
			<h2>Tareas</h2>
			{/* TODO: contador de completadas acá */}
			<ul>
				{tareas.map((t) => (
					<li key={t.id}>{t.texto}</li>
				))}
			</ul>
		</section>
	);
}

export default TareasPage;
