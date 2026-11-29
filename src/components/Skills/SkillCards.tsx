"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { skills } from "@/data/skills";

interface SkillCardProps {
    iconPath: string;
    hoverIconPath?: string;
    name: string;
    delay: number;
    animate: boolean;
}

function SkillCard({
    iconPath,
    hoverIconPath,
    name,
    delay,
    animate,
}: SkillCardProps) {
    const [active, setActive] = useState(false);

    const handleClick = () => {
        setActive(true);
        setTimeout(() => setActive(false), 500);
    };

    return (
        <div
            style={{ animationDelay: `${delay}s` }}
            onClick={handleClick}
            className={`w-26 h-26 sm:w-34 sm:h-34 xl:w-44 xl:h-44 flex flex-col items-center
            justify-center rounded-2xl shadow-lg shadow-black/10 border-2 border-black group hover:bg-black
            hover:text-white transition-all duration-300 hover:-translate-y-2 hover:scale-105
            hover:shadow-xl hover:shadow-black/20 ${
                active
                    ? "bg-black text-white -translate-y-2 scale-105 shadow-xl shadow-black/20"
                    : "bg-white"
            } ${
                animate
                    ? "animate-[fade-in-up_0.6s_ease-out_both]"
                    : "opacity-0"
            }`}
        >
            <div className="relative w-10 h-10 sm:w-14 sm:h-14 lg:w-15 lg:h-15">
                <Image
                    src={iconPath}
                    alt=""
                    aria-hidden="true"
                    width={60}
                    height={60}
                    className={`w-10 h-10 sm:w-14 sm:h-14 lg:w-15 lg:h-15 transition-opacity duration-300 ${
                        hoverIconPath
                            ? `group-hover:opacity-0 ${active ? "opacity-0" : ""}`
                            : `group-hover:invert ${active ? "invert" : ""}`
                    }`}
                />
                {hoverIconPath && (
                    <Image
                        src={hoverIconPath}
                        alt=""
                        aria-hidden="true"
                        width={60}
                        height={60}
                        className={`absolute inset-0 w-10 h-10 sm:w-14 sm:h-14 lg:w-15 lg:h-15 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
                            active ? "opacity-100" : ""
                        }`}
                    />
                )}
            </div>
            {/* 11px no card de 104px (celular), 14px no de 136px e 16px no de 176px (xl):
                nomes longos como "Documentação" não podem encostar nas bordas. */}
            <h3 className="mt-3 text-[11px] font-bold sm:mt-6 sm:text-sm xl:text-base"> {name} </h3>
        </div>
    );
}

export default function SkillCards() {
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
        <div ref={ref} className="flex justify-center items-center mt-10 sm:mt-16">
            {/* max-w-6xl: cabem 5 cards por linha no desktop (5 + 4), sem um card sozinho na última.
                No celular, cards de 104px com gap de 12px formam uma grade 3×3. */}
            <div className="flex flex-wrap justify-center gap-3 sm:gap-6 md:gap-10 xl:gap-12 max-w-6xl">
                {skills.map((skill, index) => (
                    <SkillCard
                        key={skill.name}
                        iconPath={skill.iconPath}
                        hoverIconPath={skill.hoverIconPath}
                        name={skill.name}
                        delay={index * 0.08}
                        animate={visible}
                    />
                ))}
            </div>
        </div>
    );
}
