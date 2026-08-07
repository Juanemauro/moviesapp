// Lee un item de localStorage y lo parsea; retorna fallback si no existe
export function getStorageItem<T>(key: string, fallback: T): T {
	const saved = localStorage.getItem(key);
	return saved !== null ? (JSON.parse(saved) as T) : fallback;
}

// Serializa value a JSON y lo guarda en localStorage
export function setStorageItem<T>(key: string, value: T): void {
	localStorage.setItem(key, JSON.stringify(value));
}

// Elimina un item de localStorage por clave
export function removeStorageItem(key: string): void {
	localStorage.removeItem(key);
}

// Elimina múltiples items de localStorage en una sola llamada
export function removeStorageItems(keys: string[]): void {
	keys.forEach((key) => localStorage.removeItem(key));
}
