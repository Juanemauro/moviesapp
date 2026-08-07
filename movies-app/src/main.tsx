import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { UserProvider } from "./shared/UserContext";
import { ThemeProvider } from "./shared/ThemeContext";
import "./i18n/config";
import "./styles/global.scss";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<UserProvider>
			<ThemeProvider>
				<App />
			</ThemeProvider>
		</UserProvider>
	</StrictMode>,
);
