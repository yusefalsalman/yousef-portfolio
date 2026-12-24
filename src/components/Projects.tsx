import { useEffect, useRef } from 'react';
import { PROJECTS, type Project } from '../data/projects';
import StoreIsolation from './StoreIsolation';

function ProjectPanel({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);

  // A panel taller than the screen sticks only once its bottom is visible,
  // so the next project never covers text that has not been read yet.
  useEffect(() => {
    const panel = ref.current;
    if (!panel) return;
    const update = () => {
      panel.style.top = `${Math.min(0, window.innerHeight - panel.offsetHeight)}px`;
    };
    const observer = new ResizeObserver(update);
    observer.observe(panel);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <article className={`panel ${project.id}`} ref={ref}>
      <div className="panel-text">
        <h3>{project.name}</h3>
        <p className="summary">{project.summary}</p>
        <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <p className="stack">{project.stack}</p>
        <div className="actions">
          {project.live
            ? <a className="button" href={project.live} target="_blank" rel="noopener noreferrer">Open live demo</a>
            : <span className="status">In progress</span>}
          <a className="button line" href={project.github} target="_blank" rel="noopener noreferrer">View code</a>
        </div>
      </div>
      <div className="panel-visual">
        {project.image
          ? <img src={project.image} alt={`${project.name} screen`} loading="lazy" width="1350" height="681" />
          : <StoreIsolation />}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="work-title">Projects</h2>
      {PROJECTS.map((project) => <ProjectPanel key={project.id} project={project} />)}
    </section>
  );
}
