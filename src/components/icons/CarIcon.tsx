interface IconProps {
    className?: string;
}

/** Carro (sistema de estacionamento). */
export default function CarIcon({ className }: IconProps) {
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
            <path d="M5 17h14M5 17a2 2 0 0 1-2-2v-2.5a2 2 0 0 1 .6-1.4L5.5 9l1.6-3.2A1.5 1.5 0 0 1 8.4 5h7.2a1.5 1.5 0 0 1 1.3.8L18.5 9l1.9 2.1a2 2 0 0 1 .6 1.4V15a2 2 0 0 1-2 2" />
            <path d="M5.5 9h13" />
            <path d="M6 17v2M18 17v2" />
            <circle cx="7.5" cy="13" r="1" />
            <circle cx="16.5" cy="13" r="1" />
        </svg>
    );
}
