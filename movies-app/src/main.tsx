import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { UserProvider } from "./shared/UserContext";
import "./i18n/config";
import "./styles/global.scss";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<UserProvider>
			<App />
		</UserProvider>
	</StrictMode>,
);
