import { includesCaseInsensitive } from "./string";

// Filtra items cuyo texto (obtenido con getText) contiene query; sin query retorna todo
export function filterByText<T>(
	items: T[],
	getText: (item: T) => string,
	query: string
): T[] {
	if (!query) return items;
	return items.filter((item) => includesCaseInsensitive(getText(item), query));
}

// Agrega item si no estaba en el array, lo quita si ya estaba
export function toggleItem<T>(items: T[], item: T): T[] {
	return items.includes(item)
		? items.filter((i) => i !== item)
		: [...items, item];
}

// Retorna un nuevo array sin los items que cumplan la condición
export function removeWhere<T>(
	items: T[],
	predicate: (item: T) => boolean
): T[] {
	return items.filter((item) => !predicate(item));
}

// Aplica changes a todos los items que cumplan la condición, sin mutar el array original
export function updateWhere<T>(
	items: T[],
	predicate: (item: T) => boolean,
	changes: Partial<T>
): T[] {
	return items.map((item) =>
		predicate(item) ? { ...item, ...changes } : item
	);
}
