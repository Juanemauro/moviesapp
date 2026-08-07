// Pausa la ejecución durante ms milisegundos
export function delay(ms: number): Promise<void> {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

// Retorna value luego de esperar ms milisegundos; útil para simular respuestas de servidor
export async function delayedValue<T>(value: T, ms: number): Promise<T> {
	await delay(ms);
	return value;
}
