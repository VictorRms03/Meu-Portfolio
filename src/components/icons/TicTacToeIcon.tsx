interface IconProps {
    className?: string;
}

/** Grade de jogo da velha com X e O (Tic Tac Toe). */
export default function TicTacToeIcon({ className }: IconProps) {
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
            {/* Grade */}
            <path strokeLinecap="round" d="M9 3v18M15 3v18M3 9h18M3 15h18" />
            {/* X no canto superior esquerdo e no centro */}
            <path strokeLinecap="round" d="M4.5 4.5l3 3M7.5 4.5l-3 3M10.5 10.5l3 3M13.5 10.5l-3 3" />
            {/* O no canto superior direito e no inferior esquerdo */}
            <circle cx="18" cy="6" r="1.6" />
            <circle cx="6" cy="18" r="1.6" />
        </svg>
    );
}
