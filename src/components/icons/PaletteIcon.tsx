interface IconProps {
    className?: string;
}

/** Paleta de pintura (escola de artes). */
export default function PaletteIcon({ className }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z" />
            <circle cx="7.5" cy="11" r="1.2" />
            <circle cx="10" cy="7" r="1.2" />
            <circle cx="14.5" cy="7" r="1.2" />
        </svg>
    );
}
