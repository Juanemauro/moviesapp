import { useState } from "react";
import { useTranslation } from "react-i18next";

interface Task {
	id: number;
	text: string;
	done: boolean;
}

// ─────────────────────────────────────────────────────────────────────────
// MÓDULO 1 — TODO
// 1. Reemplazá el array fijo de abajo por estado con useState.
// 2. Renderizá la lista con .map(), agregando un checkbox por tarea que
//    togglee "done" (sin mutar el array original).
// 3. Mostrá un contador "X de Y completadas" arriba de la lista.
// 4. Extraé una <TaskItem task={t} onToggle={...} /> como componente
//    aparte, recibiendo props — no dejes toda la lógica en un solo archivo.
//
// MÓDULO 3 — TODO (después de terminar Módulo 1)
//   Migrá este useState a un store de Zustand (ver ./useTasksStore.ts).
//
// MÓDULO 5 — TODO (después de terminar Módulo 3)
//   Reemplazá el array fijo por datos que vengan de una API simulada,
//   usando TanStack Query (ver ./useTasks.ts).
// ─────────────────────────────────────────────────────────────────────────

const INITIAL_TASKS: Task[] = [
	{ id: 1, text: "Terminar Módulo 1 del curso de React", done: false },
	{ id: 2, text: "Practicar props y JSX", done: false },
	{ id: 3, text: "Repasar la analogía con Angular", done: false },
];

function TasksPage() {
	const [tasks] = useState(INITIAL_TASKS);
	const { t } = useTranslation("TasksPage");

	return (
		<section>
			<h2>{t("heading")}</h2>
			{/* TODO: contador de completadas acá */}
			<ul>
				{tasks.map((t) => (
					<li key={t.id}>{t.text}</li>
				))}
			</ul>
		</section>
	);
}

export default TasksPage;
