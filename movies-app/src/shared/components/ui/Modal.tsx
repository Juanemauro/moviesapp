import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import "./Modal.scss";

interface ModalProps {
	title: string;
	confirmLabel: string;
	onConfirm: () => void;
	cancelLabel?: string;
	onClose?: () => void;
	children?: ReactNode;
}

function Modal({
	title,
	confirmLabel,
	cancelLabel,
	onConfirm,
	onClose,
	children,
}: ModalProps) {
	return createPortal(
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal" onClick={(e) => e.stopPropagation()}>
				{onClose && (
					<button className="modal__close" onClick={onClose}>
						✕
					</button>
				)}
				<h2 className="modal__title">{title}</h2>
				{children && <div className="modal__body">{children}</div>}
				<div className="modal__actions">
					{cancelLabel && onClose && (
						<button className="modal__btn modal__btn--cancel" onClick={onClose}>
							{cancelLabel}
						</button>
					)}
					<button className="modal__btn modal__btn--confirm" onClick={onConfirm}>
						{confirmLabel}
					</button>
				</div>
			</div>
		</div>,
		document.body
	);
}

export default Modal;
