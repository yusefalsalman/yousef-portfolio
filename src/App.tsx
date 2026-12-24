import About from './components/About';
import Contact from './components/Contact';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';

export default function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to projects</a>
      <Hero />
      <main>
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
