"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import TimelineCard from "@/components/ui/TimelineCard";
import { TimelineEntry } from "@/data/experience";

interface TimelineProps {
    entries: TimelineEntry[];
    icon: ReactNode;
}

interface Highlight {
    top: number;
    left: number;
    width: number;
    height: number;
}

// Intervalo entre os itens na entrada em cascata.
const STAGGER_MS = 90;

/**
 * Linha do tempo com dois efeitos inspirados no Animated List do React Bits:
 * - os itens entram em cascata, com um leve quique, quando o grupo aparece;
 * - no hover, um único realce desliza até o card sob o cursor (e o ponto da
 *   linha acende), em vez de cada card acender sozinho.
 */
export default function Timeline({ entries, icon }: TimelineProps) {
    const listRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [visible, setVisible] = useState(false);
    const [active, setActive] = useState<number | null>(null);
    // A posição continua guardada depois que o mouse sai, para o realce sumir no
    // lugar em vez de encolher até o canto.
    const [highlight, setHighlight] = useState<Highlight | null>(null);
    const [shown, setShown] = useState(false);
    // Na primeira aparição o realce surge no lugar; depois disso ele desliza.
    const [glide, setGlide] = useState(false);

    useEffect(() => {
        const node = listRef.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const focusCard = (index: number) => {
        const list = listRef.current;
        const card = cardRefs.current[index];
        if (!list || !card) return;
        const listBox = list.getBoundingClientRect();
        const cardBox = card.getBoundingClientRect();
        setGlide(shown);
        setHighlight({
            top: cardBox.top - listBox.top,
            left: cardBox.left - listBox.left,
            width: cardBox.width,
            height: cardBox.height,
        });
        setShown(true);
        setActive(index);
    };

    const clear = () => {
        setActive(null);
        setShown(false);
        setGlide(false);
    };

    return (
        <div ref={listRef} className="relative" onPointerLeave={clear}>
            {/* Trilho (linha e pontos) só de sm para cima: no celular ele empurrava os
                cards para a direita. Ali a borda roxa do card marca a linha do tempo. */}
            <div className="absolute top-1 bottom-1 left-4 hidden w-px bg-gradient-to-b from-violet-400/60 via-white/15 to-white/15 sm:block" />

            {/* Realce que desliza entre os cards (fica atrás deles). */}
            <div
                aria-hidden="true"
                className={`pointer-events-none absolute top-0 left-0 rounded-xl bg-white/[0.05] shadow-lg ring-1 shadow-violet-400/10 ring-violet-400/40 motion-reduce:transition-none ${
                    glide
                        ? "transition-[transform,width,height,opacity] duration-300 ease-out"
                        : "transition-opacity duration-200"
                } ${shown ? "opacity-100" : "opacity-0"}`}
                style={
                    highlight
                        ? {
                              transform: `translate(${highlight.left}px, ${highlight.top}px)`,
                              width: highlight.width,
                              height: highlight.height,
                          }
                        : undefined
                }
            />

            <div className="flex flex-col gap-5 sm:gap-8">
                {entries.map((entry, index) => (
                    <div
                        key={entry.title}
                        // `backwards` (e não `both`): a animação não prende o transform no fim.
                        style={visible ? { animationDelay: `${index * STAGGER_MS}ms` } : undefined}
                        className={`relative flex items-start sm:gap-6 ${
                            visible
                                ? "animate-[spring-in_0.7s_ease-out_backwards] motion-reduce:animate-none"
                                : "opacity-0"
                        }`}
                    >
                        <div
                            className={`relative z-10 mt-1 hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-violet-400 transition-colors duration-300 sm:flex ${
                                active === index
                                    ? "bg-violet-400 text-black"
                                    : "bg-black text-violet-300"
                            }`}
                        >
                            {icon}
                        </div>
                        <div
                            ref={(node) => {
                                cardRefs.current[index] = node;
                            }}
                            className="relative z-[1] min-w-0 flex-1"
                            onPointerEnter={(event) => {
                                // Só com mouse: no toque não há hover para acompanhar.
                                if (event.pointerType === "mouse") focusCard(index);
                            }}
                        >
                            <TimelineCard
                                title={entry.title}
                                date={entry.date}
                                description={entry.description}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
