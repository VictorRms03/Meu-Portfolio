interface TimelineCardProps {
    title: string;
    date: string;
    description?: string;
}

/**
 * Card de um item da linha do tempo. A entrada e o destaque no hover ficam no
 * `Timeline`, que anima o grupo todo e desliza um único realce entre os cards.
 * No celular tudo fica à esquerda e menor; de sm para cima, título e data lado a lado.
 */
export default function TimelineCard({ title, date, description }: TimelineCardProps) {
    return (
        <article className="rounded-xl border-l-4 border-violet-400/80 bg-white/[0.04] p-5 ring-1 ring-white/10 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-3 text-left sm:flex-row">
                <h4 className="text-base leading-snug font-medium sm:text-xl">{title}</h4>
                <span className="shrink-0 rounded-full border border-violet-400/40 bg-violet-400/10 px-3 py-1 text-xs whitespace-nowrap text-violet-300 sm:px-4 sm:text-sm">
                    {date}
                </span>
            </div>
            {description && (
                <p className="mt-3 text-left text-sm leading-relaxed font-extralight sm:mt-4 sm:text-base">
                    <span className="font-bold">Principais atividades: </span>
                    {description}
                </p>
            )}
        </article>
    );
}
