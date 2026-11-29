interface SectionHeadingProps {
    prefix: string;
    highlight: string;
    className?: string;
    highlightClassName?: string;
}

export default function SectionHeading({
    prefix,
    highlight,
    // 36px no celular: 48px quebrava "Meus Projetos" e "Entre em Contato!" em 2 linhas.
    className = "text-4xl md:text-5xl",
    highlightClassName = "font-extrabold",
}: SectionHeadingProps) {
    return (
        <h2 className={className}>
            {prefix} <span className={highlightClassName}>{highlight}</span>
        </h2>
    );
}
