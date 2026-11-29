interface IconProps {
    className?: string;
}

/** Xícara de café (COCAMPI). */
export default function CoffeeIcon({ className }: IconProps) {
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
            <path d="M4 10h12v4a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z" />
            <path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H15.5" />
            <path d="M3 21h14" />
            <path d="M8 3.5c-.6.8-.6 1.7 0 2.5s.6 1.7 0 2.5M12 3.5c-.6.8-.6 1.7 0 2.5s.6 1.7 0 2.5" />
        </svg>
    );
}
