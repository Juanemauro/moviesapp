import { useTranslation } from "react-i18next";
import Search from "../../features/search/Search";
import { useUser } from "../UserContext";
import { useTheme } from "../ThemeContext";
import "./Header.scss";
import type { Movie } from "../types/Movie";

interface HeaderProps {
	onClearStorage: () => void;
	onResults: (results: Movie[]) => void;
}

function Header({ onClearStorage, onResults }: HeaderProps) {
	const { name } = useUser();
	const { tema, toggleTema } = useTheme();
	const { t, i18n } = useTranslation("App");

	const handleLanguageToggle = () => {
		i18n.changeLanguage(i18n.language === "es-AR" ? "en-US" : "es-AR");
	};

	return (
		<header className={`app-header${tema === "oscuro" ? " app-header--oscuro" : ""}`}>
			<Search onResults={onResults} />
			<div className="app-header__actions">
				<button className="theme-btn" onClick={toggleTema}>
					{tema === "claro" ? t("THEME_DARK") : t("THEME_LIGHT")}
				</button>
				<button className="lang-btn" onClick={handleLanguageToggle}>
					{t("LANGUAGE")}
				</button>
				<button className="clear-btn" onClick={onClearStorage}>
					{t("CLEAR_VIEWS")}
				</button>
				{name && <span className="user">{name}</span>}
			</div>
		</header>
	);
}

export default Header;
