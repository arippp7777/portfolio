import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Certification from "./components/Certification";
import Projects from "./components/Projects";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import TempScroll from "./components/effects/TempScroll";

export default function Home() {
  return (
    <TempScroll>
      <main className="relative min-h-screen bg-[#F7F6F2] text-[#141413]">
        <Navbar />
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Experience />
        <Certification />
        <Projects />
        <Gallery />
        <Contact />
        <Footer />
      </main>
    </TempScroll>
  );
}
