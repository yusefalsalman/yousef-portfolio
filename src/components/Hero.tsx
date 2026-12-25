import avatar from '../assets/avatar.jpg';
import resume from '../assets/files/yousef-fullstack-resume.pdf';
import { LINKS } from '../data/links';

export default function Hero() {
  return (
    <header className="hero" id="top">
      <nav aria-label="Main">
        <a href="#about">About</a>
        <a href="#work">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="portrait">
        <img src={avatar} alt="Yousef Salman in a dark suit" width="450" height="450" />
      </div>
      <div className="hero-text">
        <div className="intro">
          <h1>Yousef Salman</h1>
          <p className="role">
            Full-Stack .NET Developer
            <span>ASP.NET Core, PostgreSQL &amp; React</span>
          </p>
          <p className="lead">
            I specialize in the back end: secure REST APIs with C# and ASP.NET Core, relational
            databases, and transactions that keep data correct. For the front end, I use React and
            TypeScript.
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
          <div><dt>Education</dt><dd>B.Sc. in Artificial Intelligence</dd></div>
        </dl>
      </div>
    </header>
  );
}
