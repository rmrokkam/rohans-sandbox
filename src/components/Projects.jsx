import { projects } from '../data/content.js';
import Section from './Section.jsx';
import { AwardIcon, ExternalIcon } from './Icons.jsx';

export default function Projects() {
  return (
    <Section id="projects" index="03" label="Projects" title="Things I’ve built">
      <ul className="project-grid">
        {projects.map((p) => (
          <li key={p.title} className="project">
            <p className="project-kind">{p.kind}</p>
            <h3>{p.title}</h3>
            {p.award && (
              <p className="award">
                <AwardIcon size={15} /> {p.award}
              </p>
            )}
            <p className="project-desc">{p.description}</p>
            <ul className="project-highlights">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <div className="project-foot">
              <ul className="tags" aria-label="Technologies">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {p.links.length > 0 && (
                <div className="project-links">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener">
                      {l.label} <ExternalIcon size={14} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
