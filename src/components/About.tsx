import avatar from '../assets/avatar.jpg';

export default function About() {
  return (
    <section id="about" className="about">
      <img src={avatar} alt="Yousef Salman in a dark suit" loading="lazy" width="519" height="587" />
      <div>
        <h2>Front end first, then everything behind it</h2>
        <p>
          I started with React and cared about how an interface feels. Then I wanted to know what
          happens after the button is pressed, so I moved into C#, ASP.NET Core and SQL.
        </p>
        <p>
          Now I work on both sides. The parts I enjoy most are transactions, permissions and
          two people changing the same record at once.
        </p>
        <p>
          I study Artificial Intelligence at Tafila Technical University and graduate in June 2027.
        </p>
      </div>
    </section>
  );
}
