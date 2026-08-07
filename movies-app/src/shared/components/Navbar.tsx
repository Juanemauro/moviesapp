import { useState, useEffect } from "react";
import { useTheme } from "../ThemeContext";
import Header from "./Header";
import "./Navbar.scss";
import type { Movie } from "../types/Movie";

interface NavbarProps {
	onClearStorage: () => void;
	onResults: (results: Movie[]) => void;
}

function Navbar({ onClearStorage, onResults }: NavbarProps) {
	const { tema } = useTheme();
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => setScrolled(window.scrollY > 8);
		window.addEventListener("scroll", handleScroll, { passive: true });
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<nav
			className={`navbar${scrolled ? " navbar--scrolled" : ""}${tema === "oscuro" ? " navbar--oscuro" : ""}`}
		>
			<Header onClearStorage={onClearStorage} onResults={onResults} />
		</nav>
	);
}

export default Navbar;
