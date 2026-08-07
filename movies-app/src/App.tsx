import { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import Card from "./shared/components/Card";
import Search from "./features/search/Search";
import ModalInput from "./shared/components/ui/ModalInput";
import { useUser } from "./shared/UserContext";
import { removeStorageItems } from "./shared/utils/storage";
import "./App.scss";
import movies from "./mock-data/MockMovies";
import type { Movie } from "./shared/types/Movie";

function App() {
	const { name, setName } = useUser();
	const [resetKey, setResetKey] = useState(0);
	const [filteredMovies, setFilteredMovies] = useState<Movie[]>(movies);
	const { t, i18n } = useTranslation("App");

	const handleClearStorage = () => {
		removeStorageItems(movies.map((movie) => `viewed-${movie.title}`));
		setResetKey((k) => k + 1);
	};

	const handleResults = useCallback((results: Movie[]) => {
		setFilteredMovies(results);
	}, []);

	const handleLanguageToggle = () => {
		i18n.changeLanguage(i18n.language === "es-AR" ? "en-US" : "es-AR");
	};

	return (
		<div>
			{!name && (
				<ModalInput
					title={t("USERNAME_PROMPT")}
					confirmLabel={t("USERNAME_CONFIRM_LABEL")}
					placeholder={t("USERNAME_PLACEHOLDER")}
					onConfirm={setName}
				/>
			)}
			<div className="app-header">
				<Search onResults={handleResults} />
				<div className="app-header__actions">
					<button className="lang-btn" onClick={handleLanguageToggle}>
						{t("LANGUAGE")}
					</button>
					<button className="clear-btn" onClick={handleClearStorage}>
						{t("CLEAR_VIEWS")}
					</button>
					{name && <span className="user">{name}</span>}
				</div>
			</div>
			<div className="movie-grid">
				{filteredMovies.map((movie) => (
					<Card key={movie.title + resetKey} element={movie} />
				))}
			</div>
		</div>
	);
}

export default App;
