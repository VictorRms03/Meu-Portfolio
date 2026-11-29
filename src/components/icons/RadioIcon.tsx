interface IconProps {
    className?: string;
}

/** Rádio com ondas de transmissão (Contrack). */
export default function RadioIcon({ className }: IconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className={className}
            aria-hidden="true"
        >
            {/* Antena */}
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 9.5 17 4.5" />
            {/* Corpo */}
            <rect x="3" y="9.5" width="18" height="11" rx="2.5" strokeLinejoin="round" />
            {/* Alto-falante */}
            <circle cx="15.5" cy="15" r="2.75" />
            {/* Mostrador */}
            <path strokeLinecap="round" d="M6.5 13h4M6.5 15.5h4M6.5 18h2.5" />
        </svg>
    );
}
