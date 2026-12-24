import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROJECTS, type Project } from '../data/projects';
import StoreIsolation from './StoreIsolation';

function ProjectPanel({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const rotate = useTransform(scrollYProgress, [0, 1], [5, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [90, 0]);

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
      <motion.div className="panel-visual" style={{ rotate, y }}>
        {project.image
          ? <img src={project.image} alt={`${project.name} screen`} loading="lazy" width="1350" height="681" />
          : <StoreIsolation />}
      </motion.div>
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
