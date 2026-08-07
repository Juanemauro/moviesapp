import { useState, useEffect } from "react";

// Retrasa la propagación de un valor hasta que deje de cambiar durante `delay` ms.
// Cada cambio de value reinicia el timer; el valor retornado solo se actualiza cuando el timer llega a cero.
export function useDebounce<T>(value: T, delay: number): T {
	const [debouncedValue, setDebouncedValue] = useState<T>(value);

	useEffect(() => {
		const timeoutId = setTimeout(() => setDebouncedValue(value), delay);
		return () => clearTimeout(timeoutId);
	}, [value, delay]);

	return debouncedValue;
}
