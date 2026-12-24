import { Component, lazy, Suspense, useEffect, useRef, type ReactNode } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import resume from '../assets/files/yousef-fullstack-resume.pdf';
import { LINKS } from '../data/links';
import { useTransferDemo, type Rack } from '../hooks/useTransferDemo';

const Warehouse = lazy(() => import('./Warehouse'));

/** If the browser has no WebGL, the counts and controls still work without the 3D view. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <p className="scene-off">The 3D view needs WebGL. The counts below still work.</p>
      : this.props.children;
  }
}

export default function Hero() {
  const demo = useTransferDemo();
  const { run } = demo;
  const still = useReducedMotion() ?? false;
  const scene = useRef<HTMLDivElement>(null);
  const visible = useInView(scene);

  useEffect(() => {
    const timer = setTimeout(() => void run(true), 1600);
    return () => clearTimeout(timer);
  }, [run]);

  const count = (rack: Rack) => {
    const wrong = !demo.running && demo.shelf[rack] !== demo.recorded[rack];
    return (
      <dl className={wrong ? 'count wrong' : 'count'}>
        <div className="count-name">Warehouse {rack}</div>
        <div><dt>On the shelf</dt><dd>{demo.shelf[rack]}</dd></div>
        <div><dt>In the database</dt><dd>{demo.recorded[rack]}</dd></div>
      </dl>
    );
  };

  return (
    <header className="hero" id="top">
      <nav aria-label="Main">
        <a href="#work">Projects</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>

      <div className="hero-grid">
        <div className="intro">
          <h1 aria-label="Yousef Salman">
            {['Yousef', 'Salman'].map((word, w) => (
              <span className="word" key={word} aria-hidden="true">
                {[...word].map((letter, i) => (
                  <span key={i} style={{ animationDelay: `${(w * 6 + i) * 45}ms` }}>{letter}</span>
                ))}
              </span>
            ))}
          </h1>
          <p className="lead">
            Full-stack developer. I build ASP.NET Core APIs that keep the data right, and the React
            interfaces people use on top of them.
          </p>
          <p>Based in Amman. Open to remote and on-site work.</p>
          <div className="actions">
            <a className="button" href={resume} target="_blank" rel="noopener noreferrer">View CV</a>
            <a className="button line" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </div>
        </div>

        <section className="demo" aria-label="Stock transfer demo">
          <div className="scene" ref={scene}>
            <SceneBoundary>
              <Suspense fallback={null}>
                <Warehouse crates={demo.crates} holder={demo.holder} still={still} visible={visible} />
              </Suspense>
            </SceneBoundary>
          </div>
          <div className="counts">{count('A')}{count('B')}</div>
          <div className="demo-bar">
            <p aria-live="polite">{demo.message}</p>
            <div className="demo-buttons">
              <button type="button" aria-pressed={demo.locked} onClick={() => void run(true)}>Run with row locks</button>
              <button type="button" aria-pressed={!demo.locked} onClick={() => void run(false)}>Run without</button>
            </div>
          </div>
        </section>
      </div>
    </header>
  );
}
