"use client";

import {
    useEffect,
    useId,
    useLayoutEffect,
    useRef,
    useState,
    type ComponentType,
} from "react";
import { flushSync } from "react-dom";
import SpotlightCard from "@/components/ui/SpotlightCard";
import AcademicCapIcon from "@/components/icons/AcademicCapIcon";
import CarIcon from "@/components/icons/CarIcon";
import ClinicIcon from "@/components/icons/ClinicIcon";
import ClipboardIcon from "@/components/icons/ClipboardIcon";
import CoffeeIcon from "@/components/icons/CoffeeIcon";
import DropletIcon from "@/components/icons/DropletIcon";
import GitHubIcon from "@/components/icons/GitHubIcon";
import LockIcon from "@/components/icons/LockIcon";
import PaletteIcon from "@/components/icons/PaletteIcon";
import RadioIcon from "@/components/icons/RadioIcon";
import TicketIcon from "@/components/icons/TicketIcon";
import TicTacToeIcon from "@/components/icons/TicTacToeIcon";
import {
    FEATURED_COUNT,
    projects,
    type Project,
    type ProjectIcon,
} from "@/data/projects";

const ICONS: Record<ProjectIcon, ComponentType<{ className?: string }>> = {
    palette: PaletteIcon,
    car: CarIcon,
    ticket: TicketIcon,
    tictactoe: TicTacToeIcon,
    academic: AcademicCapIcon,
    clipboard: ClipboardIcon,
    clinic: ClinicIcon,
    coffee: CoffeeIcon,
    radio: RadioIcon,
    droplet: DropletIcon,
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
    ongoing = false,
    context,
    role,
    demoUrl,
    repoUrl,
    hidden = false,
    hiddenOnTwoColumns = false,
    cascadeDelay,
}: Project & {
    hidden?: boolean;
    hiddenOnTwoColumns?: boolean;
    /** Atraso (ms) da entrada em cascata ao expandir a grade. */
    cascadeDelay?: number;
}) {
    const ref = useRef<HTMLElement>(null);
    const [visible, setVisible] = useState(false);
    const Icon = ICONS[icon];
    // Sem deploy, o botão principal abre o código e o botão do GitHub some.
    // Sem nenhum link (código do cliente), entra o selo "Projeto privado".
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
        // Projetos em andamento mostram o período ("2025 – atual") em vez do ano.
        ongoing
            ? { label: "Período", value: `${year} – atual` }
            : { label: "Ano", value: year },
        { label: "Ambiente", value: context },
        { label: "Função", value: role },
    ];

    return (
        <article
            ref={ref}
            hidden={hidden}
            // `backwards` (e não `both`): a animação não prende o transform no fim,
            // então o hover continua levantando o card.
            style={cascadeDelay === undefined ? undefined : { animationDelay: `${cascadeDelay}ms` }}
            className={`${hiddenOnTwoColumns ? "md:max-xl:hidden " : ""}${
                cascadeDelay === undefined ? "" : "animate-[fade-in-up_0.5s_ease-out_backwards] "
            }h-full rounded-[28px] transition-all duration-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-violet-400/10 ${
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
                    <dl className="flex justify-around gap-2 sm:gap-3">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="flex flex-col-reverse items-center gap-1 text-center"
                            >
                                <dt className="text-xs text-[#aaa]">{stat.label}</dt>
                                <dd className="text-[13px] font-medium whitespace-nowrap sm:text-[15px]">
                                    {stat.value}
                                </dd>
                            </div>
                        ))}
                    </dl>

                    <div className="mt-6 flex gap-2.5">
                        {mainUrl ? (
                            <a
                                href={mainUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`${mainLabel}: ${title}`}
                                className={`flex h-12 flex-1 items-center justify-center rounded-full bg-white/[0.08] text-[15px] font-medium transition-colors duration-300 hover:bg-white/[0.14] ${BUTTON_SHADOW}`}
                            >
                                {mainLabel}
                            </a>
                        ) : (
                            // Mesma altura dos botões, para os cards ficarem alinhados.
                            <p className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white/[0.04] text-sm font-medium text-white/50">
                                <LockIcon className="size-4" />
                                Projeto privado
                            </p>
                        )}
                        {demoUrl && repoUrl && (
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

const EXPAND_MS = 650;
const COLLAPSE_MS = 550;
const FADE_OUT_MS = 250;
const CASCADE_STEP_MS = 70;
const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Grade em 2 colunas (md até xl): recolhida, mostra só 2 dos 3 cards em destaque.
const isTwoColumns = () =>
    window.matchMedia("(min-width: 48rem) and (max-width: 79.98rem)").matches;

// Desliga a ancoragem de rolagem do navegador enquanto a grade muda de altura.
// Sem isso, ao expandir o navegador "segura" o botão no lugar e rola a página até
// o fim da lista; ao recolher, ele briga com a rolagem até o título.
// Vai no <html> e no <body>: só no <html>, o Chrome ainda ancorava no botão em
// algumas larguras (ex.: 1024px).
const setScrollAnchoring = (enabled: boolean) => {
    const value = enabled ? "" : "none";
    document.documentElement.style.overflowAnchor = value;
    document.body.style.overflowAnchor = value;
};

export default function ProjectsList() {
    const [expanded, setExpanded] = useState(false);
    const [animating, setAnimating] = useState(false);
    // Liga a entrada em cascata só quando a grade é expandida pelo botão. Guarda o
    // índice do primeiro card que entra: com 2 colunas o 3º card também estava escondido.
    const [cascadeFrom, setCascadeFrom] = useState<number | null>(null);
    const gridId = useId();
    const wrapRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const expandFromRef = useRef<number | null>(null);
    const hasMore = projects.length > FEATURED_COUNT;

    // Expandir: depois que os cards extras entram no DOM, anima a altura da antiga
    // para a nova.
    useLayoutEffect(() => {
        const wrap = wrapRef.current;
        const from = expandFromRef.current;
        if (!wrap || from === null) return;
        expandFromRef.current = null;
        const to = wrap.offsetHeight;
        wrap.style.overflow = "hidden";
        const animation = wrap.animate(
            [{ height: `${from}px` }, { height: `${to}px` }],
            { duration: EXPAND_MS, easing: EASING }
        );
        const done = () => {
            wrap.style.overflow = "";
            setScrollAnchoring(true);
            setAnimating(false);
        };
        animation.onfinish = done;
        animation.oncancel = done;
    }, [expanded]);

    const expand = () => {
        const wrap = wrapRef.current;
        if (!wrap || prefersReducedMotion()) {
            setExpanded(true);
            return;
        }
        setScrollAnchoring(false);
        expandFromRef.current = wrap.offsetHeight;
        setAnimating(true);
        setCascadeFrom(isTwoColumns() ? FEATURED_COUNT - 1 : FEATURED_COUNT);
        setExpanded(true);
    };

    const collapse = () => {
        const wrap = wrapRef.current;
        const grid = gridRef.current;
        const section = document.getElementById("projetos");

        if (!wrap || !grid || prefersReducedMotion()) {
            setCascadeFrom(null);
            setExpanded(false);
            section?.scrollIntoView({ behavior: "auto" });
            return;
        }

        // Quantos cards ficam: a 1ª linha (2 com 2 colunas, 3 no resto).
        const keep = isTwoColumns() ? FEATURED_COUNT - 1 : FEATURED_COUNT;
        const cards = Array.from(grid.children) as HTMLElement[];
        const lastKept = cards[keep - 1];
        const from = wrap.offsetHeight;
        const to =
            lastKept.getBoundingClientRect().bottom - wrap.getBoundingClientRect().top;

        setScrollAnchoring(false);
        setAnimating(true);
        wrap.style.overflow = "hidden";

        const fades = cards
            .slice(keep)
            .map((card) =>
                card.animate([{ opacity: 1 }, { opacity: 0 }], {
                    duration: FADE_OUT_MS,
                    easing: "ease-out",
                    fill: "forwards",
                })
            );
        const shrink = wrap.animate(
            [{ height: `${from}px` }, { height: `${to}px` }],
            { duration: COLLAPSE_MS, easing: EASING, fill: "forwards" }
        );
        // A página sobe até o título enquanto a grade fecha (acima do que encolhe).
        section?.scrollIntoView({ behavior: "smooth" });

        shrink.onfinish = () => {
            // Esconde os extras antes de soltar a altura presa pela animação.
            flushSync(() => {
                setCascadeFrom(null);
                setExpanded(false);
            });
            shrink.cancel();
            fades.forEach((fade) => fade.cancel());
            wrap.style.overflow = "";
            setScrollAnchoring(true);
            setAnimating(false);
        };
    };

    return (
        <>
            <div ref={wrapRef} className="mt-16">
                <div
                    ref={gridRef}
                    id={gridId}
                    className="mx-auto grid w-full max-w-11/12 grid-cols-1 justify-center gap-8 px-6 md:max-w-9/12 md:grid-cols-[repeat(2,minmax(0,380px))] xl:max-w-11/12 xl:grid-cols-[repeat(3,minmax(0,380px))] xl:gap-10 xl:px-0"
                >
                    {projects.map((project, index) => (
                        // Os cards extras ficam no HTML (SEO), só escondidos até expandir.
                        // Recolhido, só a 1ª linha aparece: 3 cards com 3 colunas (xl),
                        // 2 com 2 colunas (md até xl). No mobile os 3 aparecem empilhados.
                        <ProjectCard
                            key={project.title}
                            {...project}
                            hidden={!expanded && index >= FEATURED_COUNT}
                            hiddenOnTwoColumns={!expanded && index === FEATURED_COUNT - 1}
                            cascadeDelay={
                                cascadeFrom !== null && index >= cascadeFrom
                                    ? (index - cascadeFrom) * CASCADE_STEP_MS
                                    : undefined
                            }
                        />
                    ))}
                </div>
            </div>

            {hasMore && (
                <div className="mt-12 flex justify-center px-6">
                    <button
                        type="button"
                        onClick={expanded ? collapse : expand}
                        disabled={animating}
                        aria-expanded={expanded}
                        aria-controls={gridId}
                        className={`flex h-12 items-center justify-center rounded-full bg-white/[0.08] px-7 text-[15px] font-medium transition-colors duration-300 hover:bg-white/[0.14] ${BUTTON_SHADOW}`}
                    >
                        {expanded
                            ? "Mostrar menos"
                            : `Ver todos os projetos (${projects.length})`}
                    </button>
                </div>
            )}
        </>
    );
}
