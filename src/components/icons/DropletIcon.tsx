interface IconProps {
    className?: string;
}

/** Gota (medidores de vazão de fluidos). */
export default function DropletIcon({ className }: IconProps) {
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
            <path d="M12 3s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11Z" />
            <path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" />
        </svg>
    );
}
