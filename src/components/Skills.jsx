import { skills } from '../data/content.js';
import Section from './Section.jsx';

export default function Skills() {
  return (
    <Section id="skills" index="04" label="Skills" title="What I work with">
      <div className="skill-grid">
        {skills.map((s) => (
          <div key={s.group} className="skill-group">
            <h3>{s.group}</h3>
            <ul className="tags">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
