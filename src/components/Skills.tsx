import { useEffect, useRef, useState } from 'react';
import { SKILL_GROUPS, type Skill } from '../data/skills';

function SkillIcon({ icon: Icon }: Pick<Skill, 'icon'>) {
  return typeof Icon === 'string'
    ? <img src={Icon} alt="" width="52" height="52" />
    : <Icon size={48} strokeWidth={1.6} aria-hidden="true" />;
}

export default function Skills() {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  // Start the entrance once, when the section scrolls into view.
  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSeen(true);
        observer.disconnect();
      }
    }, { rootMargin: '0px 0px -20% 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className={seen ? 'skills seen' : 'skills'} ref={ref}>
      <h2>What I work with</h2>
      <div className="skill-grid">
        {SKILL_GROUPS.map((group) => (
          <div key={group.name}>
            <h3>{group.name}</h3>
            <ul>
              {group.skills.map((skill, i) => (
                <li key={skill.name} style={{ animationDelay: `${i * 70}ms` }}>
                  <SkillIcon icon={skill.icon} />
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
