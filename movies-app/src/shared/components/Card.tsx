import { useEffect } from "react";
import "./Card.scss";
import Modal from "./ui/Modal";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useModal } from "../hooks/useModal";
import type { Movie } from "../types/Movie";

interface CardProps {
	element: Movie;
}

function Card({ element }: CardProps) {
	const storageKey = `viewed-${element.title}`;
	const [viewed, setViewed] = useLocalStorage(storageKey, element.viewed);
	const modal = useModal();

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
				className={`card${viewed ? " card--viewed" : ""}`}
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
					title="¿Marcar como vista?"
					confirmLabel="Confirmar"
					cancelLabel="Cancelar"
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
