import { useState } from "react";
import "./Card.scss";
import type { Movie } from "../types/Movie";

interface CardProps {
	element: Movie;
}

function Card({ element }: CardProps) {
	const [viewed, setViewed] = useState(element.viewed);

	return (
		<div
			className={`card${viewed ? " card--viewed" : ""}`}
			onClick={() => setViewed((movieViewed) => !movieViewed)}
		>
			<div className="imageWrapper">
				<img className="image" src={element.img} alt={element.title} />
			</div>
			<div className="content">
				<h1 className="title">{element.title}</h1>
				<h2 className="year">{element.year}</h2>
				<h3 className="director">{element.director}</h3>
			</div>
		</div>
	);
}

export default Card;
