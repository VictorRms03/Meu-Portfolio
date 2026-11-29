export type ProjectIcon = "radio" | "tictactoe";
export type ProjectContext = "Acadêmico" | "Profissional" | "Pessoal";

export interface Project {
    title: string;
    subtitle: string;
    summary: string;
    icon: ProjectIcon;
    techStack: string[];
    year: string;
    /** Onde o projeto foi feito: na faculdade, no trabalho ou por conta própria. */
    context: ProjectContext;
    role: string;
    /** Projeto publicado. Sem ele, o botão principal abre o repositório. */
    demoUrl?: string;
    repoUrl: string;
}

export const projects: Project[] = [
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
];
