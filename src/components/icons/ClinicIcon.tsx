interface IconProps {
    className?: string;
}

/** Cruz médica (clínica). */
export default function ClinicIcon({ className }: IconProps) {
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
            <rect x="3" y="3" width="18" height="18" rx="4" />
            <path d="M10 7.5h4v3h3v3h-3v3h-4v-3H7v-3h3Z" />
        </svg>
    );
}
