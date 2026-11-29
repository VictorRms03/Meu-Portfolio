"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import GitHubIcon from "@/components/icons/GitHubIcon";
import RadioIcon from "@/components/icons/RadioIcon";
import TicTacToeIcon from "@/components/icons/TicTacToeIcon";
import { projects, type Project, type ProjectIcon } from "@/data/projects";

const ICONS: Record<ProjectIcon, ComponentType<{ className?: string }>> = {
    radio: RadioIcon,
    tictactoe: TicTacToeIcon,
};

// Sombra dos botões do demo do Spotlight Card: brilho fino no topo + sombra embaixo.
const BUTTON_SHADOW =
    "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12),0_10px_24px_-12px_rgba(0,0,0,0.7)]";

function ProjectCard({
    title,
    subtitle,
    summary,
    icon,
    techStack,
    year,
    context,
    role,
    demoUrl,
    repoUrl,
}: Project) {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);
    const Icon = ICONS[icon];
    // Sem deploy, o botão principal abre o código e o botão do GitHub some.
    const mainUrl = demoUrl ?? repoUrl;
    const mainLabel = demoUrl ? "Ver projeto" : "Ver código";

    useEffect(() => {
        const node = ref.current;
        if (!node) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(node);
        return () => observer.disconnect();
    }, []);

    const stats = [
        { label: "Ano", value: year },
        { label: "Ambiente", value: context },
        { label: "Função", value: role },
    ];

    return (
        <article
            ref={ref}
            className={`h-full rounded-[28px] transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-400/10 ${
                visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
            }`}
        >
            {/* O CSS do SpotlightCard fica fora de @layer e ganha das classes do
                Tailwind, então padding e raio vão por `style`. */}
            <SpotlightCard
                theme="dark"
                spotlightColor="#a78bfa"
                intensity={0.18}
                spotlightSize={260}
                softness={0.7}
                borderGlow={0.8}
                proximity={80}
                smoothing={0.3}
                flare
                className="flex h-full flex-col"
                style={{ padding: "24px", borderRadius: "28px" }}
            >
                <div className="flex size-15 items-center justify-center rounded-full bg-white/[0.07] text-white/90 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                    <Icon className="size-8" />
                </div>

                <h3 className="mt-4 text-[23px] leading-tight font-medium">
                    {title}
                </h3>
                <p className="mt-1 text-[15px] text-[#aaa]">{subtitle}</p>

                <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {summary}
                </p>

                <ul className="mt-3.5 flex flex-wrap gap-2" aria-label="Tecnologias">
                    {techStack.map((tech) => (
                        <li
                            key={tech}
                            className="rounded-lg bg-white/[0.07] px-2.5 py-[5px] text-xs font-medium"
                        >
                            {tech}
                        </li>
                    ))}
                </ul>

                {/* Estatísticas e botões ficam no pé do card, alinhados entre os cards. */}
                <div className="mt-auto pt-6">
                    {/* Colunas no tamanho do conteúdo: em telas estreitas, colunas
                        iguais deixavam "Desenvolvedor" encostar no vizinho. */}
                    <dl className="flex justify-around gap-3">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="flex flex-col-reverse items-center gap-1 text-center"
                            >
                                <dt className="text-xs text-[#aaa]">{stat.label}</dt>
                                <dd className="text-sm font-medium sm:text-[15px]">{stat.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-6 flex gap-2.5">
                        <a
                            href={mainUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${mainLabel}: ${title}`}
                            className={`flex h-12 flex-1 items-center justify-center rounded-full bg-white/[0.08] text-[15px] font-medium transition-colors duration-300 hover:bg-white/[0.14] ${BUTTON_SHADOW}`}
                        >
                            {mainLabel}
                        </a>
                        {demoUrl && (
                            <a
                                href={repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Repositório no GitHub: ${title}`}
                                className={`flex size-12 shrink-0 items-center justify-center rounded-full bg-white/[0.08] transition-colors duration-300 hover:bg-white/[0.14] ${BUTTON_SHADOW}`}
                            >
                                <GitHubIcon className="size-5" />
                            </a>
                        )}
                    </div>
                </div>
            </SpotlightCard>
        </article>
    );
}

export default function ProjectsList() {
    return (
        <div className="mx-auto mt-16 grid w-full max-w-11/12 grid-cols-1 justify-center gap-8 px-6 md:max-w-9/12 md:grid-cols-[repeat(2,minmax(0,380px))] xl:gap-10 xl:px-0">
            {projects.map((project) => (
                <ProjectCard key={project.title} {...project} />
            ))}
        </div>
    );
}
