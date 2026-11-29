interface TimelineCardProps {
    title: string;
    date: string;
    description?: string;
}

/**
 * Card de um item da linha do tempo. A entrada e o destaque no hover ficam no
 * `Timeline`, que anima o grupo todo e desliza um único realce entre os cards.
 */
export default function TimelineCard({ title, date, description }: TimelineCardProps) {
    return (
        <article className="rounded-xl border-l-4 border-violet-400/80 bg-white/[0.04] p-7 ring-1 ring-white/10">
            <div className="flex flex-col justify-between gap-3 text-center sm:flex-row sm:items-start sm:text-left">
                <h4 className="text-xl font-medium">{title}</h4>
                <span className="mx-auto shrink-0 rounded-full border border-violet-400/40 bg-violet-400/10 px-4 py-1 text-sm whitespace-nowrap text-violet-300 sm:mx-0">
                    {date}
                </span>
            </div>
            {description && (
                <div className="mt-4 text-center sm:text-left">
                    <p className="font-extralight">
                        <span className="font-bold">Principais atividades: </span>
                        {description}
                    </p>
                </div>
            )}
        </article>
    );
}
