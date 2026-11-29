export type ProjectIcon =
    | "palette"
    | "car"
    | "ticket"
    | "tictactoe"
    | "academic"
    | "clipboard"
    | "clinic"
    | "coffee"
    | "radio"
    | "droplet";

export type ProjectContext = "Acadêmico" | "Profissional" | "Pessoal";

export interface Project {
    title: string;
    subtitle: string;
    summary: string;
    icon: ProjectIcon;
    techStack: string[];
    /** Ano de início (ou o ano do projeto, se já terminou). */
    year: string;
    /** Ainda em andamento: o card mostra "ano – atual". */
    ongoing?: boolean;
    /** Onde o projeto foi feito: na faculdade, no trabalho ou por conta própria. */
    context: ProjectContext;
    role: string;
    /** Projeto publicado. */
    demoUrl?: string;
    /** Repositório público. Sem `demoUrl` nem `repoUrl`, o card mostra "Projeto privado". */
    repoUrl?: string;
}

/** Quantos projetos aparecem antes do botão "Ver todos os projetos" (a 1ª linha da grade). */
export const FEATURED_COUNT = 3;

export const projects: Project[] = [
    {
        title: "SaaS de Gestão",
        subtitle: "Escola de artes",
        summary:
            "Plataforma com eventos e concursos com leilão, RH completo, pagamentos recorrentes, painel administrativo e site público.",
        icon: "palette",
        techStack: ["Laravel", "React.js", "Asaas", "ActiveCampaign", "Google Sheets"],
        year: "2025",
        ongoing: true,
        context: "Profissional",
        role: "Full-Stack",
    },
    {
        title: "Sistema de Estacionamento",
        subtitle: "Escola de artes",
        summary:
            "Construído do zero: dos requisitos e da documentação à entrega, com terminais de pagamento, Android e APIs externas.",
        icon: "car",
        techStack: ["Laravel", "React.js", "Android", "Maquininhas"],
        year: "2026",
        ongoing: true,
        context: "Profissional",
        role: "Full-Stack",
    },
    {
        title: "Venda de Rifas",
        subtitle: "Portal e painel administrativo",
        summary:
            "Portal do cliente e painel administrativo com pagamentos via API, pensado para picos de acesso nos sorteios.",
        icon: "ticket",
        techStack: ["Next.js", "NestJS", "Pagamentos via API"],
        year: "2025",
        context: "Profissional",
        role: "Full-Stack",
    },
    {
        title: "Plataforma de Cursos",
        subtitle: "Portugal",
        summary:
            "Front-end do painel adaptado ao português de Portugal, com animações e código pensado para escalar.",
        icon: "academic",
        techStack: ["Next.js", "TypeScript"],
        year: "2025",
        context: "Profissional",
        role: "Front-end",
    },
    {
        title: "Clínica ROE",
        subtitle: "Landing page (freelance)",
        summary:
            "Landing page da clínica, com SEO, dados estruturados e CI de lint, tipos e build.",
        icon: "clinic",
        techStack: ["Next.js", "TypeScript", "TailwindCSS"],
        year: "2026",
        context: "Profissional",
        role: "Front-end",
        demoUrl: "https://clinicaroe.vercel.app/",
        repoUrl: "https://github.com/VictorRms03/roe-landing",
    },
    {
        title: "Gestão de Aulas",
        subtitle: "Escola de artes",
        summary:
            "Responsável pelo levantamento de requisitos e por toda a documentação técnica. Desenvolvimento em andamento.",
        icon: "clipboard",
        techStack: ["Levantamento de requisitos", "Documentação técnica"],
        year: "2026",
        ongoing: true,
        context: "Profissional",
        role: "Analista",
    },
    {
        title: "Tic Tac Toe: Online",
        subtitle: "Jogo da velha multiplayer",
        summary:
            "Jogo da velha em tempo real com WebSockets, Node.js no back-end e Next.js no front-end.",
        icon: "tictactoe",
        techStack: ["Node.js", "Next.js", "TailwindCSS", "WebSockets"],
        year: "2025",
        context: "Pessoal",
        role: "Full-Stack",
        demoUrl: "https://tic-tac-toe-online-victorrms.vercel.app/",
        repoUrl: "https://github.com/VictorRms03/Tic-Tac-Toe",
    },
    {
        title: "Medidores de Vazão",
        subtitle: "App Android (Iniciação Científica)",
        summary:
            "App para projetar e usar medidores de vazão de fluidos: requisitos, protótipo no Figma e desenvolvimento Android.",
        icon: "droplet",
        techStack: ["Android", "Java", "Figma"],
        year: "2025",
        context: "Acadêmico",
        role: "Mobile",
    },
    {
        title: "Contrack",
        subtitle: "Gestão de contratos de radiodifusão",
        summary:
            "Gestão de contratos da Rádio 92.1, criado na software house da faculdade com Scrum e Kanban.",
        icon: "radio",
        techStack: ["JavaScript", "PHP"],
        year: "2025",
        context: "Acadêmico",
        role: "Desenvolvedor",
        repoUrl: "https://github.com/ifsp-sbv-projetos-bcc/pidc-pde-2025",
    },
    {
        title: "Site do COCAMPI",
        subtitle: "Conselho do Café da Região de Pinhal",
        summary:
            "Site institucional feito na bolsa de extensão do IFSP, com requisitos levantados direto com o cliente.",
        icon: "coffee",
        techStack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        year: "2024",
        context: "Acadêmico",
        role: "Desenvolvedor",
        demoUrl: "https://cafesregiaodepinhal.com.br/",
        repoUrl: "https://github.com/VictorRms03/COCAMPI-WebSite",
    },
];
