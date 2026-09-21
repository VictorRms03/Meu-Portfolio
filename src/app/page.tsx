import Hero from "@/components/Hero";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Projects from "@/components/Projects";
import GetInTouch from "@/components/GetInTouch";
import StructuredData from "@/components/StructuredData";

export default function Home() {
    return (
        <>
            <StructuredData />
            <Hero />
            <Skills />
            <Experience />
            <About />
            <Projects />
            <GetInTouch />
        </>
    );
}
