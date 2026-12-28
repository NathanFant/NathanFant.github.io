import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import Projects from "@/components/Projects";
import OSS from "@/components/OSS";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function LightHome() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <Projects />
        <OSS />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
