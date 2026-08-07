import { useTranslation } from "react-i18next";
import "./Card.scss";
import Modal from "./ui/Modal";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useModal } from "../hooks/useModal";
import { useTheme } from "../ThemeContext";
import type { Movie } from "../types/Movie";

interface CardProps {
	element: Movie;
}

function Card({ element }: CardProps) {
	const storageKey = `viewed-${element.title}`;
	const [viewed, setViewed] = useLocalStorage(storageKey, element.viewed);
	const modal = useModal();
	const { t } = useTranslation("Card");
	const { tema } = useTheme();

	const handleCardClick = () => {
		if (!viewed) {
			modal.open();
		} else {
			setViewed(false);
		}
	};

	const handleConfirm = () => {
		setViewed(true);
		modal.close();
	};

	return (
		<>
			<div
				className={`card${viewed ? " card--viewed" : ""}${tema === "oscuro" ? " card--oscuro" : ""}`}
				onClick={handleCardClick}
			>
				<div className="image-wrapper">
					<img className="image" src={element.img} alt={element.title} />
				</div>
				<div className="content">
					<h1 className="title">{element.title}</h1>
					<h2 className="year">{element.year}</h2>
					<h3 className="director">{element.director}</h3>
				</div>
			</div>

			{modal.isOpen && (
				<Modal
					title={t("MODAL_TITLE")}
					confirmLabel={t("MODAL_CONFIRM_LABEL")}
					cancelLabel={t("MODAL_CANCEL_LABEL")}
					onConfirm={handleConfirm}
					onClose={modal.close}
				>
					{element.title}
				</Modal>
			)}
		</>
	);
}

export default Card;
