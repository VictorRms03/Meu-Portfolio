"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

// three.js é pesado: carrega só no cliente e só quando a seção aparece.
const Lanyard = dynamic(() => import("@/components/ui/Lanyard"), {
    ssr: false,
});

const quickFacts = [
    "22 anos",
    "Desenvolvedor Full-Stack",
    "Bacharel em Ciência da Computação",
];

export default function About() {
    const ref = useRef<HTMLDivElement>(null);
    const slotRef = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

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

    return (
        <section id="sobre" className="relative py-28 md:py-36 scroll-mt-20">
            {/* Palco do crachá: cobre a seção inteira e fica acima do conteúdo,
                para ele poder ser arrastado por cima do texto e até as bordas. */}
            <div className="pointer-events-none absolute inset-0 z-10">
                {visible && (
                    <Lanyard
                        slotRef={slotRef}
                        frontImage="/images/victorRamos3.webp"
                        backImage={null}
                        cardColor="#111111"
                        strapColor="#111111"
                        finish="glossy"
                        metal="silver"
                        size={0.6}
                        strapLength={0.45}
                        breeze={0.35}
                    />
                )}
            </div>

            <Container className="max-w-11/12 md:max-w-9/12 px-6">
                <div
                    ref={ref}
                    className={`flex flex-col xl:flex-row items-center justify-between gap-12 transition-all duration-700 ${
                        visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-8 opacity-0"
                    }`}
                >
                    {/* Lugar do crachá: define onde o cordão fica preso e o tamanho
                        do cartão. Começa colado no topo da seção, então o cordão
                        parece sair da borda da seção anterior. */}
                    <div
                        role="img"
                        aria-label="Foto de Victor Ramos em um crachá interativo"
                        className="relative -mx-6 h-100 shrink-0 self-stretch -mt-28 md:-mt-36 md:h-120 xl:mx-0 xl:h-160 xl:w-105 xl:self-start"
                        ref={slotRef}
                    />

                    <div className="xl:w-1/2 xl:self-center">
                        <SectionHeading prefix="Sobre" highlight="Mim!" />

                        <div className="mt-6 flex flex-wrap justify-center gap-2 xl:justify-start xl:mt-8">
                            {quickFacts.map((fact) => (
                                <span
                                    key={fact}
                                    className="rounded-full border border-black/20 px-4 py-1 text-sm text-black/70"
                                >
                                    {fact}
                                </span>
                            ))}
                        </div>

                        <p className="mt-6">
                            Olá! Tenho 22 anos e programo desde os 14 quando
                            entrei para o curso técnico em informática, desde
                            então venho estudo e me apaixonando cada vez mais
                            pela área da tecnologia. Sou formado como Bacharel
                            em Ciência da Computação e também sou formado em
                            Técnico em Informática para Internet, o que me deu
                            uma base sólida quanto ao desenvolvimento tanto
                            Back-end quanto Front-end. Gosto de explorar novas
                            linguagens e ferramentas e tenho facilidade em
                            aprender coisas novas e estou sempre em busca de
                            novos desafios.
                        </p>
                        <p className="mt-6">
                            Além da programação, sou uma pessoa comunicativa
                            que gosta de conversas sobre basicamente qualquer
                            assunto! Entre meus principais hobbies estão ouvir
                            música e jogos, o que ajuda a recarregar as
                            energias e manter a criatividade em dia.
                        </p>

                        <Link
                            href="#contato"
                            scroll={true}
                            className="group relative mt-8 inline-flex items-center justify-center overflow-hidden rounded-full border-2 border-black px-6 py-2.5 font-medium text-black transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20"
                        >
                            <span className="absolute inset-0 z-0 origin-left scale-x-0 bg-black transition-transform duration-300 ease-out group-hover:scale-x-100" />
                            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
                                Fale comigo
                            </span>
                        </Link>
                    </div>
                </div>
            </Container>
        </section>
    );
}
