"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import ProfileCard from "@/components/ui/ProfileCard";
import SectionHeading from "@/components/ui/SectionHeading";

const quickFacts = [
    "22 anos",
    "Desenvolvedor Full-Stack",
    "Bacharel em Ciência da Computação",
];

export default function About() {
    const ref = useRef<HTMLDivElement>(null);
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
        <section id="sobre" className="py-20 md:py-36 scroll-mt-20">
            <Container className="max-w-11/12 md:max-w-9/12 px-6">
                <div
                    ref={ref}
                    className={`flex flex-col xl:flex-row items-center justify-between gap-12 transition-all duration-700 ${
                        visible
                            ? "translate-y-0 opacity-100"
                            : "translate-y-8 opacity-0"
                    }`}
                >
                    <div className="flex w-full shrink-0 justify-center xl:w-auto">
                        {/* Quadro na proporção da foto (518×796) e enquadrado pelo
                            topo, para a cabeça não ser cortada. */}
                        <ProfileCard
                            avatarUrl="/images/victorRamos3.webp"
                            name="Victor Ramos"
                            title="Desenvolvedor Full-Stack"
                            showUserInfo={false}
                            aspectRatio="518 / 796"
                            photoPosition="center top"
                            theme="dark"
                            holo={0.25}
                            glare={0.35}
                            enableTilt
                            tiltStrength={7}
                            parallax={6}
                            radius={16}
                            intro={visible}
                        />
                    </div>

                    {/* Tudo alinhado à esquerda, em todas as telas. */}
                    <div className="w-full text-left xl:w-1/2">
                        <SectionHeading prefix="Sobre" highlight="Mim!" />

                        <div className="mt-5 flex flex-wrap justify-start gap-2 xl:mt-8">
                            {quickFacts.map((fact) => (
                                <span
                                    key={fact}
                                    className="rounded-full border border-black/20 px-3 py-1 text-xs text-black/70 sm:px-4 sm:text-sm"
                                >
                                    {fact}
                                </span>
                            ))}
                        </div>

                        {/* Dividido em 2 parágrafos (mesmo texto) para ler melhor no celular. */}
                        <div className="mt-6 space-y-4 text-[15px] leading-relaxed sm:text-base">
                            <p>
                                Olá! Meu nome é Victor Ramos, tenho 22 anos e
                                programo desde os 14 quando entrei para o curso de
                                Técnico em Informática para Internet, desde então
                                venho me apaixonando cada vez mais pela área da
                                tecnologia.
                            </p>
                            <p>
                                Atualmente sou formado também como Bacharel em
                                Ciência da Computação, o que me deu uma base sólida
                                para ingressar no mercado de trabalho já
                                trabalhando com sistemas completos, participando de
                                todas as fases do desenvolvimento, desde o
                                levantamento de requisitos e documentação até o
                                desenvolvimento completo e funcional de sistemas.
                                Gosto de explorar novos desafios e de ambientes
                                colaborativos!
                            </p>
                        </div>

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
