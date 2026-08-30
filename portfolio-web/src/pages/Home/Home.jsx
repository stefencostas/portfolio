import Navbar from "../../components/layout/Navbar";
import Hero from "./Hero";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";

export default function Home() {
  return (
    <div className="bg-slate-950 text-white min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* HERO + FOOTER WRAPPED TOGETHER */}
        <section id="home" className="scroll-mt-24">
          <Hero />

          {/* FOOTER ONLY FOR HERO */}
          <div className="w-full border-t border-white/5 bg-black/40 backdrop-blur-md">
            <div className="h-14 w-full" />
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="scroll-mt-24 border-t border-white/5">
          <About />
        </section>

        {/* PROJECTS */}
        <section id="projects" className="scroll-mt-24 border-t border-white/5">
          <Projects />
        </section>

        {/* CONTACT */}
        <section id="contact" className="scroll-mt-24 border-t border-white/5">
          <Contact />
        </section>
      </main>
    </div>
  );
}
