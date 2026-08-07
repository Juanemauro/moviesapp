import { User } from "lucide-react";
import { useTranslation } from "react-i18next";
import Search from "../../features/search/Search";
import LangSelect from "./ui/LangSelect";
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

	return (
		<header
			className={`app-header${tema === "oscuro" ? " app-header--oscuro" : ""}`}
		>
			<span className="app-header__title">{t("APP_TITLE")}</span>
			<Search onResults={onResults} />
			<div className="app-header__actions">
				<LangSelect
					value={i18n.language}
					onChange={(lang) => i18n.changeLanguage(lang)}
				/>

				<button
					className="theme-toggle"
					onClick={toggleTema}
					aria-label={tema === "claro" ? t("THEME_DARK") : t("THEME_LIGHT")}
				>
					{tema === "claro" ? (
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
						</svg>
					) : (
						<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
							<circle cx="12" cy="12" r="5" />
							<path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
						</svg>
					)}
				</button>

				<button className="clear-btn" onClick={onClearStorage}>
					{t("CLEAR_VIEWS")}
				</button>

				{name && (
					<div className="user-badge">
						<div className="user-badge__icon" aria-hidden="true">
							<User size={16} />
						</div>
						<span className="user-badge__name">{name}</span>
					</div>
				)}
			</div>
		</header>
	);
}

export default Header;
