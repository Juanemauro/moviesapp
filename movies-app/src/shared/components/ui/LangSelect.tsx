import { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useTheme } from "../../ThemeContext";
import "./LangSelect.scss";

interface LangOption {
	value: string;
	code: string;
	label: string;
}

const LANG_OPTIONS: LangOption[] = [
	{ value: "es-AR", code: "ES", label: "Español" },
	{ value: "en-US", code: "EN", label: "English" },
];

interface LangSelectProps {
	value: string;
	onChange: (value: string) => void;
}

function LangSelect({ value, onChange }: LangSelectProps) {
	const [isOpen, setIsOpen] = useState(false);
	const ref = useRef<HTMLDivElement>(null);
	const { tema } = useTheme();

	const current = LANG_OPTIONS.find((o) => o.value === value) ?? LANG_OPTIONS[0];

	useEffect(() => {
		if (!isOpen) return;
		const handleOutsideClick = (e: MouseEvent) => {
			if (!ref.current?.contains(e.target as Node)) setIsOpen(false);
		};
		document.addEventListener("mousedown", handleOutsideClick);
		return () => document.removeEventListener("mousedown", handleOutsideClick);
	}, [isOpen]);

	useEffect(() => {
		if (!isOpen) return;
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === "Escape") setIsOpen(false);
		};
		document.addEventListener("keydown", handleEscape);
		return () => document.removeEventListener("keydown", handleEscape);
	}, [isOpen]);

	return (
		<div
			className={`lang-select${isOpen ? " lang-select--open" : ""}${tema === "oscuro" ? " lang-select--oscuro" : ""}`}
			ref={ref}
		>
			<button
				className="lang-select__trigger"
				onClick={() => setIsOpen((prev) => !prev)}
				aria-haspopup="listbox"
				aria-expanded={isOpen}
			>
				<Globe size={14} aria-hidden />
				<span className="lang-select__current">{current.code}</span>
				<ChevronDown size={12} className="lang-select__chevron" aria-hidden />
			</button>

			{isOpen && (
				<ul
					className="lang-select__dropdown"
					role="listbox"
					aria-label="Language"
				>
					{LANG_OPTIONS.map((option) => (
						<li
							key={option.value}
							className={`lang-select__option${option.value === value ? " lang-select__option--active" : ""}`}
							role="option"
							aria-selected={option.value === value}
							onClick={() => {
								onChange(option.value);
								setIsOpen(false);
							}}
						>
							<span className="lang-select__code">{option.code}</span>
							<span className="lang-select__label">{option.label}</span>
							{option.value === value && (
								<Check size={13} className="lang-select__check" aria-hidden />
							)}
						</li>
					))}
				</ul>
			)}
		</div>
	);
}

export default LangSelect;
