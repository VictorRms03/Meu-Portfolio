"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import GooeyNav from "@/components/ui/GooeyNav";
import PillNav, { type PillNavItem } from "@/components/ui/PillNav";
import { navLinks } from "@/data/navigation";

const CURRICULUM_HREF = "/archives/curriculum.pdf";

// Menu do mobile: as seções e, por último, o Currículo (abre o PDF em nova aba).
const mobileItems: PillNavItem[] = [
    ...navLinks,
    { label: "Currículo", href: CURRICULUM_HREF, external: true },
];

// "V" do favicon (contorno da fonte Sora), na cor do texto.
const logoMark = (
    <svg viewBox="7 7 18 18" fill="currentColor" aria-hidden="true">
        <path d="M19.66 24.50L12.67 24.50L7.73 7.50L12.20 7.50L15.91 21.45L15.09 21.05L17.33 21.05L16.49 21.45L19.94 7.50L24.27 7.50L19.66 24.50Z" />
    </svg>
);

function CurriculumButton() {
    return (
        <Link
            href={CURRICULUM_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-full border-2 border-black bg-black px-5 py-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20"
        >
            <span className="absolute inset-0 z-0 origin-left scale-x-0 bg-white transition-transform duration-300 ease-out group-hover:scale-x-100" />
            <span className="relative z-10 flex items-center gap-2">
                <span className="text-white transition-colors duration-300 group-hover:text-black">
                    Currículo
                </span>
                <Image
                    src="/icons/download.svg"
                    alt=""
                    aria-hidden="true"
                    width={15}
                    height={15}
                    className="transition-all duration-300 group-hover:invert"
                />
            </span>
        </Link>
    );
}

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    // Enquanto o scroll suave de um clique está em andamento, o observer não
    // atualiza a seção ativa (senão a pílula passaria por todos os itens do meio).
    const scrollLockRef = useRef(false);
    const releaseLockRef = useRef<(() => void) | null>(null);

    const sectionIds = useMemo(
        () => navLinks.map((navLink) => navLink.href.slice(1)),
        []
    );

    const activeIndex = sectionIds.indexOf(activeSection);

    const handleNavSelect = (index: number) => {
        setActiveSection(sectionIds[index]);

        releaseLockRef.current?.();
        scrollLockRef.current = true;

        const supportsScrollEnd = "onscrollend" in window;
        const release = () => {
            scrollLockRef.current = false;
            window.removeEventListener("scrollend", release);
            window.clearTimeout(timeout);
            releaseLockRef.current = null;
        };
        // Com `scrollend`, o timeout só cobre o caso de não haver scroll nenhum.
        const timeout = window.setTimeout(release, supportsScrollEnd ? 3000 : 1000);
        if (supportsScrollEnd) window.addEventListener("scrollend", release);
        releaseLockRef.current = release;
    };

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (scrollLockRef.current) return;

                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visible[0]) {
                    setActiveSection(visible[0].target.id);
                }
            },
            { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, [sectionIds]);

    return (
        // No mobile o header é transparente: as bolhas de vidro do Pill Nav flutuam
        // sobre a página. Do lg para cima ele volta a ser a barra branca de sempre.
        // Abaixo de lg o header não recebe toques (só as bolhas, via `.header-pill`
        // no globals.css), para não bloquear o que aparece por trás da faixa.
        <header
            className={`sticky top-0 z-50 w-full px-4 py-3 transition-shadow duration-300 max-lg:pointer-events-none lg:bg-white/90 lg:px-6 lg:py-4 lg:backdrop-blur-md ${
                scrolled ? "lg:shadow-lg" : "shadow-none"
            }`}
        >
            {/* Menu do mobile (Pill Nav) */}
            <div className="header-pill lg:hidden">
                <PillNav
                    logo={logoMark}
                    logoAlt="Victor Ramos: voltar ao início"
                    logoHref="#hero"
                    items={mobileItems}
                    activeHref={activeSection ? `#${activeSection}` : ""}
                    onItemClick={(_, index) => {
                        if (index < navLinks.length) handleNavSelect(index);
                    }}
                    collapse="always"
                    layout="split"
                    theme="light"
                    surface="glass"
                    highlightColor="#000000"
                    ariaLabel="Navegação principal"
                />
            </div>

            <Container className="max-w-11/12 xl:max-w-9/12 hidden items-center justify-between lg:flex">
                {/* Nome (sem símbolo) */}
                <Link href="#hero" scroll={true}>
                    <div className="text-xl font-bold text-black">
                        Victor Ramos
                    </div>
                </Link>

                {/* Botões (desktop) */}
                <div className="header-nav flex">
                    <GooeyNav
                        items={navLinks}
                        activeIndex={activeIndex}
                        onChange={handleNavSelect}
                        theme="light"
                        color="#000000"
                        size="md"
                        frame
                        ariaLabel="Navegação principal"
                    />
                </div>

                {/* Botão currículo (desktop) */}
                <div className="flex">
                    <CurriculumButton />
                </div>
            </Container>
        </header>
    );
}
