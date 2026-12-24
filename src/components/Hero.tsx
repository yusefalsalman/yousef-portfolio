import avatar from '../assets/avatar.jpg';
import resume from '../assets/files/yousef-fullstack-resume.pdf';
import { LINKS } from '../data/links';

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-text">
        <nav aria-label="Main">
          <a href="#work">Projects</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="intro">
          <h1>Yousef Salman</h1>
          <p className="role">Full-Stack .NET &amp; React Developer</p>
          <p className="lead">
            I build web applications with ASP.NET Core, C# and React. I specialize in creating
            polished, responsive front ends and connecting them to reliable APIs and relational
            databases.
          </p>
          <div className="actions">
            <a className="button" href={resume} target="_blank" rel="noopener noreferrer">View CV</a>
            <a className="button line" href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="button line" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        <dl className="facts">
          <div><dt>Based in</dt><dd>Amman, Jordan</dd></div>
          <div><dt>Open to</dt><dd>Remote and on-site work</dd></div>
          <div><dt>Studying</dt><dd>B.Sc. in Artificial Intelligence</dd></div>
        </dl>
      </div>
      <div className="hero-side">
        <img src={avatar} alt="Yousef Salman in a dark suit" width="600" height="505" />
        <a className="now" href="#work">
          <span>Building now</span>
          <strong>Multi-Tenant E-Commerce</strong>
          <span>Many stores share one database, and none of them can see the others.</span>
        </a>
      </div>
    </header>
  );
}
