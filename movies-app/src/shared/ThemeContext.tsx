import { createContext, useContext } from "react";
import type { ReactNode } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";

interface ThemeContextValue {
	tema: "claro" | "oscuro";
	toggleTema: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [tema, setTema] = useLocalStorage<"claro" | "oscuro">(
		"app-theme",
		"claro"
	);

	const toggleTema = () => {
		setTema((prev) => (prev === "claro" ? "oscuro" : "claro"));
	};

	return (
		<ThemeContext.Provider value={{ tema, toggleTema }}>
			{children}
		</ThemeContext.Provider>
	);
}

// Accede al contexto de tema tipado. Lanza un error si se usa fuera de ThemeProvider,
// garantizando que el valor nunca sea null en los consumidores.
export function useTheme(): ThemeContextValue {
	const ctx = useContext(ThemeContext);
	if (!ctx) throw new Error("useTheme debe usarse dentro de ThemeProvider");
	return ctx;
}
