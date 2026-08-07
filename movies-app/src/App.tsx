import { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import Card from "./shared/components/Card";
import Header from "./shared/components/Header";
import ModalInput from "./shared/components/ui/ModalInput";
import { useUser } from "./shared/UserContext";
import { useTheme } from "./shared/ThemeContext";
import { removeStorageItems } from "./shared/utils/storage";
import "./App.scss";
import movies from "./mock-data/MockMovies";
import type { Movie } from "./shared/types/Movie";

function App() {
	const { name, setName } = useUser();
	const { tema } = useTheme();
	const [resetKey, setResetKey] = useState(0);
	const [filteredMovies, setFilteredMovies] = useState<Movie[]>(movies);
	const { t } = useTranslation("App");

	const handleClearStorage = () => {
		removeStorageItems(movies.map((movie) => `viewed-${movie.title}`));
		setResetKey((k) => k + 1);
	};

	const handleResults = useCallback((results: Movie[]) => {
		setFilteredMovies(results);
	}, []);

	return (
		<div className={`app app--${tema}`}>
			{!name && (
				<ModalInput
					title={t("USERNAME_PROMPT")}
					confirmLabel={t("USERNAME_CONFIRM_LABEL")}
					placeholder={t("USERNAME_PLACEHOLDER")}
					onConfirm={setName}
				/>
			)}
			<Header onClearStorage={handleClearStorage} onResults={handleResults} />
			<div className="movie-grid">
				{filteredMovies.map((movie) => (
					<Card key={movie.title + resetKey} element={movie} />
				))}
			</div>
		</div>
	);
}

export default App;
