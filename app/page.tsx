import Backdrop from "../components/Backdrop";
import DotNav from "../components/DotNav";
import Nav from "../components/Nav";
import Hero from "../components/Hero";
import About from "../components/About";
import EducationScroll from "../components/EducationScroll";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";

export default function Page() {
  return (
    <main>
      <Backdrop />
      <Nav />
      <DotNav />
      <Hero />
      <About />
      <EducationScroll />
      <Skills />
      <Experience />
      <Projects />
    </main>
  );
}
