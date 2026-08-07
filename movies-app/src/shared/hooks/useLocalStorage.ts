import { useState, useEffect, type Dispatch, type SetStateAction } from "react";
import { getStorageItem, setStorageItem } from "../utils/storage";

// Sincroniza un estado de React con localStorage: lo inicializa desde storage y lo persiste
// automáticamente en cada cambio. La API es idéntica a useState: retorna [value, setValue].
export function useLocalStorage<T>(
	key: string,
	initialValue: T
): [T, Dispatch<SetStateAction<T>>] {
	const [state, setState] = useState<T>(() =>
		getStorageItem(key, initialValue)
	);

	useEffect(() => {
		setStorageItem(key, state);
	}, [key, state]);

	return [state, setState];
}
