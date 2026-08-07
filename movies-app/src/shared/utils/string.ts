// Comprueba si text contiene query ignorando mayúsculas y minúsculas
export function includesCaseInsensitive(text: string, query: string): boolean {
	return text.toLowerCase().includes(query.toLowerCase());
}

// Pone en mayúscula solo la primera letra y el resto en minúscula
export function capitalize(text: string): string {
	if (!text) return "";
	return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

// Corta el texto en maxLength caracteres y agrega suffix si fue recortado
export function truncate(text: string, maxLength: number, suffix = "..."): string {
	if (text.length <= maxLength) return text;
	return text.slice(0, maxLength - suffix.length) + suffix;
}

// Convierte un texto en slug válido para URLs o claves (ej: "El Padrino" → "el-padrino")
export function slugify(text: string): string {
	return text
		.toLowerCase()
		.trim()
		.replace(/\s+/g, "-")
		.replace(/[^\w-]/g, "");
}
