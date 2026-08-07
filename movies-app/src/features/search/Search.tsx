import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./Search.scss";
import { useUser } from "../../shared/UserContext";
import { useDebounce } from "../../shared/hooks/useDebounce";
import { filterByText } from "../../shared/utils/array";
import { delayedValue } from "../../shared/utils/async";
import movies from "../../mock-data/MockMovies";
import type { Movie } from "../../shared/types/Movie";

function searchMovies(query: string): Promise<Movie[]> {
	return delayedValue(filterByText(movies, (m) => m.title, query), 800);
}

interface SearchProps {
	onResults: (results: Movie[]) => void;
}

function Search({ onResults }: SearchProps) {
	const [query, setQuery] = useState("");
	const debouncedQuery = useDebounce(query, 400);
	const { name } = useUser();
	const { t } = useTranslation("Search");

	useEffect(() => {
		if (!debouncedQuery) {
			onResults(movies);
			return;
		}

		let active = true;

		searchMovies(debouncedQuery).then((data) => {
			if (active) onResults(data);
		});

		return () => {
			active = false;
		};
	}, [debouncedQuery, onResults]);

	return (
		<div className="search-wrapper">
			<input
				className="search-input"
				value={query}
				onChange={(e) => setQuery(e.target.value)}
				placeholder={t("PLACEHOLDER")}
			/>
			{query && name && (
				<span className="search__message">
					{t("SEARCHING_FOR")} <strong>{name}</strong>
				</span>
			)}
		</div>
	);
}

export default Search;
