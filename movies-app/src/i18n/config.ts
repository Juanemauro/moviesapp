import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import AppEN from "./App/en-US.json";
import AppES from "./App/es-AR.json";
import CardEN from "./Card/en-US.json";
import CardES from "./Card/es-AR.json";
import SearchEN from "./Search/en-US.json";
import SearchES from "./Search/es-AR.json";
import TasksPageEN from "./TasksPage/en-US.json";
import TasksPageES from "./TasksPage/es-AR.json";

i18n.use(initReactI18next).init({
	resources: {
		"en-US": {
			App: AppEN,
			Card: CardEN,
			Search: SearchEN,
			TasksPage: TasksPageEN,
		},
		"es-AR": {
			App: AppES,
			Card: CardES,
			Search: SearchES,
			TasksPage: TasksPageES,
		},
	},
	lng: "es-AR",
	fallbackLng: "en-US",
	interpolation: {
		escapeValue: false,
	},
});

export default i18n;
