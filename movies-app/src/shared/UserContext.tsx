import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface UserContextValue {
	name: string;
	setName: (name: string) => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
	const [name, setName] = useState("");
	return (
		<UserContext.Provider value={{ name, setName }}>
			{children}
		</UserContext.Provider>
	);
}

// Accede al contexto de usuario tipado. Lanza un error si se usa fuera de UserProvider,
// garantizando que el valor nunca sea null en los consumidores.
export function useUser() {
	const ctx = useContext(UserContext);
	if (!ctx) throw new Error("useUser debe usarse dentro de UserProvider");
	return ctx;
}
