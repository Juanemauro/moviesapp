import { useState } from "react";
import { createPortal } from "react-dom";
import "./Modal.scss";

interface ModalInputProps {
	title: string;
	confirmLabel: string;
	placeholder?: string;
	onConfirm: (value: string) => void;
	cancelLabel?: string;
	onClose?: () => void;
}

function ModalInput({
	title,
	confirmLabel,
	placeholder,
	onConfirm,
	cancelLabel,
	onClose,
}: ModalInputProps) {
	const [inputValue, setInputValue] = useState("");

	const handleConfirm = () => {
		if (inputValue.trim()) onConfirm(inputValue.trim());
	};

	return createPortal(
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal" onClick={(e) => e.stopPropagation()}>
				{onClose && (
					<button className="modal__close" onClick={onClose}>
						✕
					</button>
				)}
				<h2 className="modal__title">{title}</h2>
				<div className="modal__body">
					<input
						className="modal__input"
						value={inputValue}
						onChange={(e) => setInputValue(e.target.value)}
						onKeyDown={(e) => e.key === "Enter" && handleConfirm()}
						placeholder={placeholder}
						autoFocus
					/>
				</div>
				<div className="modal__actions">
					{cancelLabel && onClose && (
						<button
							className="modal__btn modal__btn--cancel"
							onClick={onClose}
						>
							{cancelLabel}
						</button>
					)}
					<button
						className="modal__btn modal__btn--confirm"
						onClick={handleConfirm}
						disabled={!inputValue.trim()}
					>
						{confirmLabel}
					</button>
				</div>
			</div>
		</div>,
		document.body
	);
}

export default ModalInput;
