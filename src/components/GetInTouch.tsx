"use client";

import Image from "next/image";
import { ReactElement, useEffect, useRef, useState } from "react";
import GetInTouchSocials from "./GetInTouch/GetInTouchSocials";
import SectionHeading from "@/components/ui/SectionHeading";
import EnvelopeIcon from "@/components/icons/EnvelopeIcon";
import PhoneIcon from "@/components/icons/PhoneIcon";
import ClipboardIcon from "@/components/icons/ClipboardIcon";
import CheckIcon from "@/components/icons/CheckIcon";
import { siteConfig } from "@/data/site";

const { email: EMAIL, phoneDisplay: PHONE_DISPLAY, phoneTel: PHONE_TEL } =
    siteConfig;

interface ContactLineProps {
    icon: ReactElement<{ className?: string }>;
    href: string;
    label: string;
    copyValue: string;
    onCopied?: () => void;
}

function ContactLine({
    icon,
    href,
    label,
    copyValue,
    onCopied,
}: ContactLineProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        // Sem HTTPS (ex.: pelo IP da rede local) `navigator.clipboard` não existe, e
        // a escrita também pode ser negada: aí o link continua lá para copiar à mão.
        try {
            await navigator.clipboard.writeText(copyValue);
        } catch {
            return;
        }
        setCopied(true);
        onCopied?.();
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        // Mesmo layout em todas as telas: o email/telefone escrito (toque abre
        // mailto:/tel:) e o botão de copiar. O ícone redondo só aparece de sm para cima.
        <div className="flex min-w-0 items-center justify-center gap-2 sm:gap-3">
            <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/15 text-black/60 sm:flex">
                {icon}
            </span>
            <a
                href={href}
                className="min-w-0 break-words text-sm font-bold transition-colors hover:text-violet-600 sm:text-base lg:text-2xl"
            >
                {label}
            </a>
            <button
                type="button"
                onClick={handleCopy}
                aria-label={`Copiar ${label}`}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-black/40 transition-colors hover:bg-black/5 hover:text-black sm:h-8 sm:w-8"
            >
                {copied ? (
                    <CheckIcon className="h-4 w-4 text-violet-600" />
                ) : (
                    <ClipboardIcon className="h-4 w-4" />
                )}
            </button>
        </div>
    );
}

export default function GetInTouch() {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [toastMsg, setToastMsg] = useState<string | null>(null);
    const [toastLeaving, setToastLeaving] = useState(false);
    const toastTimers = useRef<{
        hide?: ReturnType<typeof setTimeout>;
        remove?: ReturnType<typeof setTimeout>;
    }>({});

    const showToast = (message: string) => {
        if (toastTimers.current.hide) clearTimeout(toastTimers.current.hide);
        if (toastTimers.current.remove)
            clearTimeout(toastTimers.current.remove);

        setToastLeaving(false);
        setToastMsg(message);
        toastTimers.current.hide = setTimeout(() => setToastLeaving(true), 2000);
        toastTimers.current.remove = setTimeout(
            () => setToastMsg(null),
            2300
        );
    };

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

    useEffect(() => {
        return () => {
            if (toastTimers.current.hide) clearTimeout(toastTimers.current.hide);
            if (toastTimers.current.remove)
                clearTimeout(toastTimers.current.remove);
        };
    }, []);

    return (
        <section
            id="contato"
            className="flex md:py-16 lg:max-w-11/12 xl:max-w-9/12 mx-auto py-12 lg:py-36"
        >
            <div
                ref={ref}
                className={`mx-auto flex w-full min-w-0 flex-col lg:flex-row items-center justify-between gap-8 lg:gap-24 transition-all duration-700 ${
                    visible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0"
                }`}
            >
                <div className="hidden lg:flex w-1/2">
                    <Image
                        src="/images/helloPicture.svg"
                        alt=""
                        aria-hidden="true"
                        width={900}
                        height={900}
                        className="animate-[float_4s_ease-in-out_infinite]"
                    />
                </div>
                {/* px-4 no celular: com px-6 faltavam 3px para "Entre em Contato!" caber numa linha. */}
                <div className="lg:w-1/2 min-w-0 max-w-11/12 px-4 sm:px-6 lg:px-0 lg:max-w-12/12 text-center">
                    <SectionHeading
                        prefix="Entre em"
                        highlight="Contato!"
                        className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl mb-3"
                    />
                    <p className="font-light">
                        Estou sempre aberto a novas oportunidades e desafios
                        como desenvolvedor!
                    </p>
                    <GetInTouchSocials />

                    <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-black/10 p-4 shadow-sm sm:gap-4 sm:p-6">
                        <ContactLine
                            icon={<EnvelopeIcon className="h-4 w-4" />}
                            href={`mailto:${EMAIL}`}
                            label={EMAIL}
                            copyValue={EMAIL}
                            onCopied={() => showToast("Email copiado!")}
                        />
                        <ContactLine
                            icon={<PhoneIcon className="h-4 w-4" />}
                            href={`tel:${PHONE_TEL}`}
                            label={PHONE_DISPLAY}
                            copyValue={PHONE_DISPLAY}
                            onCopied={() => showToast("Telefone copiado!")}
                        />
                    </div>
                </div>
            </div>

            {toastMsg && (
                <div
                    className={`pointer-events-none fixed bottom-6 left-1/2 z-50 flex items-center gap-2 rounded-full border-2 border-black bg-black px-5 py-3 text-sm font-medium text-white shadow-lg shadow-black/20 lg:hidden ${
                        toastLeaving
                            ? "animate-[toast-out_0.3s_ease-in_forwards]"
                            : "animate-[toast-in_0.3s_ease-out_both]"
                    }`}
                >
                    <CheckIcon className="h-4 w-4 text-violet-400" />
                    {toastMsg}
                </div>
            )}
        </section>
    );
}
