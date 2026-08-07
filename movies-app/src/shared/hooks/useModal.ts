import { useState } from "react";

interface UseModalReturn {
	isOpen: boolean;
	open: () => void;
	close: () => void;
}

// Encapsula el estado booleano de apertura de un modal y sus handlers.
// Retorna { isOpen, open, close } para controlar la visibilidad sin exponer el setter.
export function useModal(): UseModalReturn {
	const [isOpen, setIsOpen] = useState(false);

	return {
		isOpen,
		open: () => setIsOpen(true),
		close: () => setIsOpen(false),
	};
}
